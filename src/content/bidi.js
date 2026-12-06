// تنضيف ثنائي الاتجاه: ممنوع حرف عطف عربي بين كلمتين لاتينيتين.
// في العناوين والأهداف بنستخدم " / "، وفي النص العربي بنستخدم الفاصلة "، ".
const PAIR = /([A-Za-z][A-Za-z0-9_./()+#-]*)\s+and\s+([A-Za-z][A-Za-z0-9_./()+#-]*)/g

function clean(text, sep) {
  let s = String(text)
  for (let i = 0; i < 6; i++) {
    const next = s.replace(PAIR, `$1${sep}$2`)
    if (next === s) break
    s = next
  }
  return s
}

export const cleanTitle = (t) => (typeof t === 'string' ? clean(t, ' / ') : t)
export const cleanProse = (t) => (typeof t === 'string' ? clean(t, '، ') : t)

function cleanList(list, fn) {
  return Array.isArray(list) ? list.map((x) => (typeof x === 'string' ? fn(x) : x)) : list
}

export function bidiCleanLesson(lesson) {
  const next = { ...lesson }
  for (const f of ['title', 'tagline', 'goal', 'label', 'chapterTitle', 'phaseTitle']) {
    if (typeof next[f] === 'string') next[f] = cleanTitle(next[f])
  }
  for (const f of ['explain', 'summary', 'mistakes']) {
    if (Array.isArray(next[f])) next[f] = cleanList(next[f], cleanProse)
  }
  if (typeof next.intro === 'string') next.intro = cleanProse(next.intro)
  if (Array.isArray(next.terms)) {
    next.terms = next.terms.map((t) => ({ ...t, def: cleanProse(t.def), ar: cleanProse(t.ar) }))
  }
  if (Array.isArray(next.analogies)) {
    next.analogies = next.analogies.map((a) => ({ ...a, title: cleanTitle(a.title), text: cleanProse(a.text) }))
  }
  if (Array.isArray(next.quiz)) {
    next.quiz = next.quiz.map((q) => ({
      ...q,
      q: cleanProse(q.q),
      why: cleanProse(q.why),
      options: Array.isArray(q.options) ? q.options.map(cleanProse) : q.options,
    }))
  }
  if (next.exercise) {
    next.exercise = {
      ...next.exercise,
      task: cleanProse(next.exercise.task),
      hint: cleanProse(next.exercise.hint),
    }
  }
  if (next.simple && typeof next.simple === 'object') {
    const s = {}
    for (const k of Object.keys(next.simple)) {
      s[k] = typeof next.simple[k] === 'string' ? cleanProse(next.simple[k]) : next.simple[k]
    }
    next.simple = s
  }
  return next
}
