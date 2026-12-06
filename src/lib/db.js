// A small IndexedDB layer. Everything the learner produces lives here, not in
// localStorage: notes, highlights, quiz scores, progress and reading position.
const DB_NAME = 'zero-to-llm'
const DB_VERSION = 1
const STORES = { kv: 'kv', notes: 'notes', highlights: 'highlights' }

let dbPromise = null

function openDB() {
  if (dbPromise) return dbPromise
  dbPromise = new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB is not available'))
      return
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION)
    req.onupgradeneeded = () => {
      const db = req.result
      if (!db.objectStoreNames.contains(STORES.kv)) db.createObjectStore(STORES.kv, { keyPath: 'k' })
      if (!db.objectStoreNames.contains(STORES.notes)) db.createObjectStore(STORES.notes, { keyPath: 'lesson' })
      if (!db.objectStoreNames.contains(STORES.highlights)) {
        const hs = db.createObjectStore(STORES.highlights, { keyPath: 'id' })
        hs.createIndex('lesson', 'lesson', { unique: false })
      }
    }
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
  return dbPromise
}

function tx(store, mode, run) {
  return openDB().then(
    (db) =>
      new Promise((resolve, reject) => {
        const t = db.transaction(store, mode)
        const s = t.objectStore(store)
        let out
        try {
          out = run(s)
        } catch (e) {
          reject(e)
          return
        }
        t.oncomplete = () => resolve(out && out.result !== undefined ? out.result : out)
        t.onerror = () => reject(t.error)
        t.onabort = () => reject(t.error)
      })
  )
}

// Write-through cache in localStorage: IndexedDB writes are async and a fast
// navigation can abort the pending transaction. Every write lands here
// synchronously first, and hydration merges by timestamp, so a click is never lost.
const MIRROR_KV = 'ztl-mirror:kv'
const MIRROR_NOTES = 'ztl-mirror:notes'
const MIRROR_HL = 'ztl-mirror:highlights'

function readMirror(key) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}
function writeMirror(key, map) {
  try {
    localStorage.setItem(key, JSON.stringify(map))
  } catch {}
}
function mirrorPut(key, id, entry) {
  const map = readMirror(key)
  map[id] = entry
  writeMirror(key, map)
}

export const db = {
  async getKV(key, def) {
    const mirror = readMirror(MIRROR_KV)[key]
    let row = null
    try {
      row = await tx(STORES.kv, 'readonly', (s) => s.get(key))
    } catch {}
    const dbT = row ? row.t || 0 : 0
    if (mirror && (mirror.t || 0) >= dbT) return mirror.v === undefined ? def : mirror.v
    if (row) return row.v
    return def
  },
  async setKV(key, value) {
    const entry = { v: value, t: Date.now() }
    mirrorPut(MIRROR_KV, key, entry)
    try {
      await tx(STORES.kv, 'readwrite', (s) => s.put({ k: key, v: value, t: entry.t }))
    } catch {}
  },
  async allNotes() {
    const mirror = readMirror(MIRROR_NOTES)
    let rows = []
    try {
      rows = (await tx(STORES.notes, 'readonly', (s) => s.getAll())) || []
    } catch {}
    const map = {}
    rows.forEach((r) => { map[r.lesson] = r })
    Object.entries(mirror).forEach(([lesson, m]) => {
      const cur = map[lesson]
      const curT = cur ? cur.updatedAt || 0 : 0
      if (m && (m.t || 0) >= curT) {
        if (m.deleted) delete map[lesson]
        else map[lesson] = { lesson, text: m.text, updatedAt: m.t }
      }
    })
    return Object.values(map)
  },
  async putNote(lesson, text) {
    if (!text || !text.trim()) {
      mirrorPut(MIRROR_NOTES, lesson, { deleted: true, t: Date.now() })
      try {
        await tx(STORES.notes, 'readwrite', (s) => s.delete(lesson))
      } catch {}
      return null
    }
    const row = { lesson, text, updatedAt: Date.now() }
    mirrorPut(MIRROR_NOTES, lesson, { text, t: row.updatedAt })
    try {
      await tx(STORES.notes, 'readwrite', (s) => s.put(row))
    } catch {}
    return row
  },
  async allHighlights() {
    const mirror = readMirror(MIRROR_HL)
    let rows = []
    try {
      rows = (await tx(STORES.highlights, 'readonly', (s) => s.getAll())) || []
    } catch {}
    const map = {}
    rows.forEach((r) => { map[r.id] = r })
    Object.entries(mirror).forEach(([id, m]) => {
      const cur = map[id]
      const curT = cur ? cur.updatedAt || cur.createdAt || 0 : 0
      if (m && (m.t || 0) >= curT) {
        if (m.deleted) delete map[id]
        else map[id] = m.row
      }
    })
    return Object.values(map)
  },
  async putHighlight(h) {
    const row = { ...h, updatedAt: Date.now() }
    mirrorPut(MIRROR_HL, row.id, { row, t: row.updatedAt })
    try {
      await tx(STORES.highlights, 'readwrite', (s) => s.put(row))
    } catch {}
    return row
  },
  async deleteHighlight(id) {
    mirrorPut(MIRROR_HL, id, { deleted: true, t: Date.now() })
    try {
      await tx(STORES.highlights, 'readwrite', (s) => s.delete(id))
    } catch {}
  },
  async replaceAll(data) {
    try {
      localStorage.removeItem(MIRROR_KV)
      localStorage.removeItem(MIRROR_NOTES)
      localStorage.removeItem(MIRROR_HL)
    } catch {}
    const dbh = await openDB()
    await new Promise((resolve, reject) => {
      const t = dbh.transaction([STORES.kv, STORES.notes, STORES.highlights], 'readwrite')
      t.objectStore(STORES.kv).clear()
      t.objectStore(STORES.notes).clear()
      t.objectStore(STORES.highlights).clear()
      Object.entries(data.kv || {}).forEach(([k, v]) => t.objectStore(STORES.kv).put({ k, v }))
      ;(data.notes || []).forEach((n) => t.objectStore(STORES.notes).put(n))
      ;(data.highlights || []).forEach((h) => t.objectStore(STORES.highlights).put(h))
      t.oncomplete = resolve
      t.onerror = () => reject(t.error)
    })
  },
  async dump() {
    const keys = ['prefs', 'progress', 'quiz', 'last', 'meta', 'comments']
    const kv = {}
    for (const k of keys) {
      const v = await db.getKV(k, null)
      if (v !== null && v !== undefined) kv[k] = v
    }
    return { app: 'zero-to-llm', version: 1, exportedAt: new Date().toISOString(), kv, notes: await db.allNotes(), highlights: await db.allHighlights() }
  },
}
