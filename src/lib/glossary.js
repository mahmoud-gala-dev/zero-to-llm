import { allLessons } from '../content/index.js'

// فهرس المصطلحات: كل مصطلح من كل درس مع رابطه بالدرس اللي يشرحه.
let cache = null

export function allTerms() {
  if (cache) return cache
  const out = []
  for (const l of allLessons) {
    for (const t of l.terms || []) {
      out.push({
        ar: t.ar,
        en: t.en,
        def: t.def,
        num: l.num,
        lessonTitle: l.title,
        phaseNum: l.phaseNum,
        phaseTitle: l.phaseTitle,
        hay: `${t.ar} ${t.en} ${t.def}`.toLowerCase(),
      })
    }
  }
  cache = out
  return out
}

export function searchTerms(q) {
  const query = q.trim().toLowerCase()
  if (!query) return allTerms()
  const words = query.split(/\s+/).filter(Boolean)
  return allTerms().filter((t) => words.every((w) => t.hay.includes(w)))
}

// بحث في ملاحظات المستخدم والتظليلات، مش في محتوى الدروس.
export function searchPersonal(query, notes = {}, highlights = []) {
  const q = query.trim().toLowerCase()
  if (!q) return { notes: [], highlights: [] }
  const words = q.split(/\s+/).filter(Boolean)
  const hit = (text) => {
    const low = String(text || '').toLowerCase()
    return words.every((w) => low.includes(w))
  }
  const noteHits = Object.entries(notes)
    .filter(([, text]) => hit(text))
    .map(([lesson, text]) => ({ lesson: Number(lesson), text: String(text) }))
  const hlHits = highlights
    .filter((h) => hit(h.text) || hit(h.note))
    .map((h) => ({ lesson: Number(h.lesson), text: h.text || '', note: h.note || '' }))
  return { notes: noteHits.slice(0, 6), highlights: hlHits.slice(0, 6) }
}
