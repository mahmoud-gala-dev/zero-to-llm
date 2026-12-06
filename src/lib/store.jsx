import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { db } from './db.js'

const StoreCtx = createContext(null)

export const DEFAULT_PREFS = {
  theme: 'dark',
  scale: 1,
  codeScale: 1,
  font: 'tajawal',
  motion: true,
}

export const FONTS = {
  tajawal: { head: "'Cairo', system-ui, sans-serif", body: "'Tajawal', system-ui, sans-serif", label: 'Tajawal' },
  cairo: { head: "'Cairo', system-ui, sans-serif", body: "'Cairo', system-ui, sans-serif", label: 'Cairo' },
  readex: { head: "'Readex Pro', system-ui, sans-serif", body: "'Readex Pro', system-ui, sans-serif", label: 'Readex Pro' },
  alexandria: { head: "'Alexandria', system-ui, sans-serif", body: "'Alexandria', system-ui, sans-serif", label: 'Alexandria' },
}

const SCALE_MIN = 0.85
const SCALE_MAX = 1.45

export function StoreProvider({ children }) {
  const [ready, setReady] = useState(false)
  const [prefs, setPrefs] = useState(DEFAULT_PREFS)
  const [progress, setProgress] = useState({})
  const [quiz, setQuiz] = useState({})
  const [last, setLast] = useState(null)
  const [notes, setNotes] = useState({})
  const [highlights, setHighlights] = useState([])
  const [comments, setComments] = useState([])
  const [toast, setToast] = useState(null)
  const toastTimer = useRef(null)

  useEffect(() => {
    let alive = true
    ;(async () => {
      const [p, pr, q, l, ns, hs, cm] = await Promise.all([
        db.getKV('prefs', DEFAULT_PREFS),
        db.getKV('progress', {}),
        db.getKV('quiz', {}),
        db.getKV('last', null),
        db.allNotes(),
        db.allHighlights(),
        db.getKV('comments', []),
      ])
      if (!alive) return
      setPrefs({ ...DEFAULT_PREFS, ...(p || {}) })
      setProgress(pr || {})
      setQuiz(q || {})
      setLast(l || null)
      const noteMap = {}
      ;(ns || []).forEach((n) => { noteMap[n.lesson] = n.text })
      setNotes(noteMap)
      setHighlights(hs || [])
      setComments(cm || [])
      setReady(true)
    })()
    return () => { alive = false }
  }, [])

  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = prefs.theme
    root.style.setProperty('--scale', String(prefs.scale))
    root.style.setProperty('--code-scale', String(prefs.codeScale || 1))
    const f = FONTS[prefs.font] || FONTS.tajawal
    root.style.setProperty('--font-head', f.head)
    root.style.setProperty('--font-body', f.body)
    root.dataset.motion = prefs.motion ? 'on' : 'off'
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', prefs.theme === 'light' ? '#f7f4ec' : '#080d1c')
  }, [prefs])

  const notify = useCallback((msg) => {
    setToast(msg)
    if (toastTimer.current) clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(null), 2400)
  }, [])

  const setPref = useCallback((patch) => {
    setPrefs((prev) => {
      const next = { ...prev, ...patch }
      db.setKV('prefs', next)
      return next
    })
  }, [])

  const zoom = useCallback((dir) => {
    setPrefs((prev) => {
      const next = Math.min(SCALE_MAX, Math.max(SCALE_MIN, Math.round((prev.scale + dir * 0.08) * 100) / 100))
      const out = { ...prev, scale: next }
      db.setKV('prefs', out)
      return out
    })
  }, [])

  // تكبير/تصغير كود بطاقة واحدة (محفوظ مع التفضيلات).
  const codeZoom = useCallback((dir) => {
    setPrefs((prev) => {
      const cur = prev.codeScale || 1
      const next = Math.min(1.8, Math.max(0.75, Math.round((cur + dir * 0.1) * 100) / 100))
      const out = { ...prev, codeScale: next }
      db.setKV('prefs', out)
      return out
    })
  }, [])

  const markVisited = useCallback((num, phaseId) => {
    setProgress((prev) => {
      const key = String(num)
      const cur = prev[key] || {}
      if (cur.visitedAt && (cur.status === 'done' || cur.status === 'started')) {
        if (cur.status === 'started') return prev
      }
      const next = { ...prev, [key]: { ...cur, status: cur.status || 'started', visitedAt: Date.now() } }
      db.setKV('progress', next)
      return next
    })
    const rec = { num: String(num), phaseId, at: Date.now() }
    setLast(rec)
    db.setKV('last', rec)
  }, [])

  const markDone = useCallback((num) => {
    setProgress((prev) => {
      const key = String(num)
      const next = { ...prev, [key]: { ...(prev[key] || {}), status: 'done', doneAt: Date.now() } }
      db.setKV('progress', next)
      return next
    })
  }, [])

  const markStarted = useCallback((num) => {
    setProgress((prev) => {
      const key = String(num)
      if (prev[key] && prev[key].status) return prev
      const next = { ...prev, [key]: { status: 'started', visitedAt: Date.now() } }
      db.setKV('progress', next)
      return next
    })
  }, [])

  const saveQuiz = useCallback((num, score, total, answers) => {
    setQuiz((prev) => {
      const next = { ...prev, [String(num)]: { score, total, answers, at: Date.now() } }
      db.setKV('quiz', next)
      return next
    })
  }, [])

  const saveNote = useCallback((num, text) => {
    setNotes((prev) => ({ ...prev, [String(num)]: text }))
    db.putNote(String(num), text)
  }, [])

  const addHighlight = useCallback((h) => {
    const row = { ...h, id: h.id || `h-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, createdAt: Date.now() }
    setHighlights((prev) => [...prev, row])
    db.putHighlight(row)
    return row
  }, [])

  const updateHighlight = useCallback((id, patch) => {
    setHighlights((prev) => {
      const next = prev.map((h) => (h.id === id ? { ...h, ...patch } : h))
      const row = next.find((h) => h.id === id)
      if (row) db.putHighlight(row)
      return next
    })
  }, [])

  const removeHighlight = useCallback((id) => {
    setHighlights((prev) => prev.filter((h) => h.id !== id))
    db.deleteHighlight(id)
  }, [])

  // تعليقات على بلوك معيّن (فقرة أو مثال كود) — منفصلة عن الملاحظات والتظليلات.
  const addComment = useCallback((c) => {
    const row = {
      id: c.id || `cm-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      lesson: String(c.lesson),
      block: c.block,
      anchor: (c.anchor || '').slice(0, 160),
      text: c.text,
      createdAt: c.createdAt || Date.now(),
    }
    setComments((prev) => {
      const next = [...prev, row]
      db.setKV('comments', next)
      return next
    })
    return row
  }, [])

  const updateComment = useCallback((id, text) => {
    setComments((prev) => {
      const next = prev.map((c) => (c.id === id ? { ...c, text, editedAt: Date.now() } : c))
      db.setKV('comments', next)
      return next
    })
  }, [])

  const removeComment = useCallback((id) => {
    setComments((prev) => {
      const next = prev.filter((c) => c.id !== id)
      db.setKV('comments', next)
      return next
    })
  }, [])

  const exportComments = useCallback(() => {
    const rows = comments.map((c) => ({
      lesson: c.lesson,
      block: c.block,
      anchor: c.anchor,
      comment: c.text,
      created: new Date(c.createdAt).toISOString(),
    }))
    const blob = new Blob([JSON.stringify(rows, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `zero-to-llm-comments-${new Date().toISOString().slice(0, 10)}.json`
    document.body.appendChild(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(url), 4000)
    notify(`تم تصدير ${rows.length} تعليقًا`)
  }, [comments, notify])

  const exportData = useCallback(async () => {
    const data = await db.dump()
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `zero-to-llm-backup-${new Date().toISOString().slice(0, 10)}.json`
    document.body.appendChild(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(url), 4000)
    notify('تم تصدير نسخة من بياناتك')
  }, [notify])

  const importData = useCallback(async (file) => {
    const text = await file.text()
    const data = JSON.parse(text)
    if (!data || data.app !== 'zero-to-llm') throw new Error('الملف ليس نسخة احتياطية من هذا الكورس')
    await db.replaceAll(data)
    setPrefs({ ...DEFAULT_PREFS, ...(data.kv?.prefs || {}) })
    setProgress(data.kv?.progress || {})
    setQuiz(data.kv?.quiz || {})
    setLast(data.kv?.last || null)
    const noteMap = {}
    ;(data.notes || []).forEach((n) => { noteMap[n.lesson] = n.text })
    setNotes(noteMap)
    setHighlights(data.highlights || [])
    setComments(data.kv?.comments || [])
    notify('تم استيراد البيانات')
  }, [notify])

  const resetAll = useCallback(async () => {
    await db.replaceAll({ kv: {}, notes: [], highlights: [] })
    setPrefs(DEFAULT_PREFS)
    setProgress({})
    setQuiz({})
    setLast(null)
    setNotes({})
    setHighlights([])
    setComments([])
    notify('تم حذف كل البيانات المحلية')
  }, [notify])

  const value = useMemo(
    () => ({
      ready, prefs, setPref, zoom, codeZoom, progress, quiz, last, notes, highlights,
      markVisited, markDone, markStarted, saveQuiz, saveNote,
      addHighlight, updateHighlight, removeHighlight,
      comments, addComment, updateComment, removeComment, exportComments,
      exportData, importData, resetAll, notify, toast,
    }),
    [ready, prefs, setPref, zoom, codeZoom, progress, quiz, last, notes, highlights, comments, addComment, updateComment, removeComment, exportComments, markVisited, markDone, markStarted, saveQuiz, saveNote, addHighlight, updateHighlight, removeHighlight, exportData, importData, resetAll, notify, toast]
  )

  if (!ready) {
    return (
      <div className="boot" role="status" aria-live="polite">
        <div className="boot-mark">ZERO TO LLM</div>
        <div className="boot-bar"><span /></div>
        <p>بنفتح مكتبتك المحفوظة…</p>
      </div>
    )
  }

  return (
    <StoreCtx.Provider value={value}>
      {children}
      {toast ? <div className="toast" role="status">{toast}</div> : null}
    </StoreCtx.Provider>
  )
}

export function useStore() {
  const ctx = useContext(StoreCtx)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}
