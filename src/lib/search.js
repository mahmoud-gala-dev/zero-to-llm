import { allLessons } from '../content/index.js'

let index = null

function plain(lesson) {
  const parts = [
    lesson.title,
    lesson.tagline || '',
    lesson.goal || '',
    ...(lesson.explain || []),
    ...(lesson.terms || []).map((t) => `${t.ar} ${t.en} ${t.def}`),
    ...(lesson.analogies || []).map((a) => `${a.title} ${a.text}`),
    ...(lesson.summary || []),
    ...(lesson.code || []).map((c) => `${c.title} ${c.output || ''}`),
    ...(lesson.mistakes || []).map((m) => `${m.title} ${m.text}`),
  ]
  return parts.join(' \n ')
}

export function buildIndex() {
  if (index) return index
  index = allLessons.map((l) => ({
    num: l.num,
    title: l.title,
    phaseId: l.phaseId,
    phaseTitle: l.phaseTitle,
    text: plain(l),
    hay: plain(l).toLowerCase(),
  }))
  return index
}

function snippet(text, at, len = 110) {
  const start = Math.max(0, at - 40)
  const slice = text.slice(start, start + len).replace(/\s+/g, ' ').trim()
  return (start > 0 ? '…' : '') + slice + '…'
}

export function searchLessons(query, limit = 12) {
  const q = query.trim().toLowerCase()
  if (!q) return []
  const idx = buildIndex()
  const words = q.split(/\s+/).filter(Boolean)
  const hits = []
  for (const item of idx) {
    let score = 0
    for (const w of words) {
      const inTitle = item.title.toLowerCase().includes(w)
      const inText = item.hay.includes(w)
      if (inTitle) score += 12
      if (inText) score += 3
      if (!inTitle && !inText) score = -999
    }
    if (score > 0) {
      const at = item.hay.indexOf(words[0])
      hits.push({ ...item, score, snippet: snippet(item.text, at < 0 ? 0 : at) })
    }
  }
  return hits.sort((a, b) => b.score - a.score || a.num - b.num).slice(0, limit)
}
