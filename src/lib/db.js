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

const fallbackKey = (store) => `ztl-fallback:${store}`

export const db = {
  async getKV(key, def) {
    try {
      const row = await tx(STORES.kv, 'readonly', (s) => s.get(key))
      return row ? row.v : def
    } catch {
      try {
        const raw = localStorage.getItem(fallbackKey('kv'))
        const all = raw ? JSON.parse(raw) : {}
        return key in all ? all[key] : def
      } catch {
        return def
      }
    }
  },
  async setKV(key, value) {
    try {
      await tx(STORES.kv, 'readwrite', (s) => s.put({ k: key, v: value }))
    } catch {
      const raw = localStorage.getItem(fallbackKey('kv'))
      const all = raw ? JSON.parse(raw) : {}
      all[key] = value
      localStorage.setItem(fallbackKey('kv'), JSON.stringify(all))
    }
  },
  async allNotes() {
    try {
      return (await tx(STORES.notes, 'readonly', (s) => s.getAll())) || []
    } catch {
      return []
    }
  },
  async putNote(lesson, text) {
    if (!text || !text.trim()) {
      try {
        await tx(STORES.notes, 'readwrite', (s) => s.delete(lesson))
      } catch {}
      return null
    }
    const row = { lesson, text, updatedAt: Date.now() }
    try {
      await tx(STORES.notes, 'readwrite', (s) => s.put(row))
    } catch {}
    return row
  },
  async allHighlights() {
    try {
      return (await tx(STORES.highlights, 'readonly', (s) => s.getAll())) || []
    } catch {
      return []
    }
  },
  async putHighlight(h) {
    try {
      await tx(STORES.highlights, 'readwrite', (s) => s.put(h))
    } catch {}
    return h
  },
  async deleteHighlight(id) {
    try {
      await tx(STORES.highlights, 'readwrite', (s) => s.delete(id))
    } catch {}
  },
  async replaceAll(data) {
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
    const keys = ['prefs', 'progress', 'quiz', 'last', 'meta']
    const kv = {}
    for (const k of keys) {
      const v = await db.getKV(k, null)
      if (v !== null && v !== undefined) kv[k] = v
    }
    return { app: 'zero-to-llm', version: 1, exportedAt: new Date().toISOString(), kv, notes: await db.allNotes(), highlights: await db.allHighlights() }
  },
}
