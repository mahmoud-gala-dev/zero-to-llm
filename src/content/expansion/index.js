import p01 from './p01.js'
import p02 from './p02.js'
import p03 from './p03.js'
import p04 from './p04.js'
import p05 from './p05.js'
import p06 from './p06.js'
import p07 from './p07.js'
import p08 from './p08.js'
import p09 from './p09.js'
import p10 from './p10.js'
import deepen1 from './deepen1.js'
import deepen1b from './deepen1b.js'
import deepen1c from './deepen1c.js'
import deepen2 from './deepen2.js'
import deepen3 from './deepen3.js'
import deepenP2 from './deepen-p2.js'
import deepenP2b from './deepen-p2b.js'
import deepenP2c from './deepen-p2c.js'
import deepenP2d from './deepen-p2d.js'
import deepenP3a from './deepen-p3a.js'
import deepenP3b from './deepen-p3b.js'
import deepenP3c from './deepen-p3c.js'
import deepenP3d from './deepen-p3d.js'
import deepenP3e from './deepen-p3e.js'
import deepenP4 from './deepen-p4.js'
import deepenP4b from './deepen-p4b.js'
import deepenP4c from './deepen-p4c.js'
import deepenP5 from './deepen-p5.js'
import deepenP5b from './deepen-p5b.js'
import deepenP5c from './deepen-p5c.js'
import deepenP5d from './deepen-p5d.js'
import deepenP5e from './deepen-p5e.js'
import deepenP6 from './deepen-p6.js'
import deepenP6b from './deepen-p6b.js'
import deepenP6c from './deepen-p6c.js'
import deepenP6d from './deepen-p6d.js'
import deepenP10 from './deepen-p10.js'
import deepenP10b from './deepen-p10b.js'
import deepenP9 from './deepen-p9.js'
import deepenP9b from './deepen-p9b.js'
import deepenP7a from './deepen-p7a.js'
import deepenP7b from './deepen-p7b.js'
import deepenP7c from './deepen-p7c.js'
import deepenP7d from './deepen-p7d.js'
import deepenP7e from './deepen-p7e.js'
import deepenP7f from './deepen-p7f.js'
import deepenP7g from './deepen-p7g.js'
import deepenP8a from './deepen-p8a.js'
import deepenP8b from './deepen-p8b.js'
import deepenP8c from './deepen-p8c.js'

const p1deep = {}
for (const book of [deepen1, deepen1b, deepen1c, deepen2, deepen3]) {
  for (const k of Object.keys(book)) p1deep[k] = [...(p1deep[k] || []), ...book[k]]
}

const p2deep = {}
for (const book of [deepenP2, deepenP2b, deepenP2c, deepenP2d]) {
  for (const k of Object.keys(book)) p2deep[k] = [...(p2deep[k] || []), ...book[k]]
}

const p3deep = {}
for (const book of [deepenP3a, deepenP3b, deepenP3c, deepenP3d, deepenP3e]) {
  for (const k of Object.keys(book)) p3deep[k] = [...(p3deep[k] || []), ...book[k]]
}

const deep = { p1: p1deep, p2: p2deep, p3: p3deep, p10: (() => {
  const out = {}
  for (const book of [deepenP10, deepenP10b]) for (const k of Object.keys(book)) out[k] = [...(out[k] || []), ...book[k]]
  return out
})(),
  p9: (() => {
  const out = {}
  for (const book of [deepenP9, deepenP9b]) for (const k of Object.keys(book)) out[k] = [...(out[k] || []), ...book[k]]
  return out
})(), p8: (() => {
  const out = {}
  for (const book of [deepenP8a, deepenP8b, deepenP8c]) for (const k of Object.keys(book)) out[k] = [...(out[k] || []), ...book[k]]
  return out
})(),
  p7: (() => {
  const out = {}
  for (const book of [deepenP7a, deepenP7b, deepenP7c, deepenP7d, deepenP7e, deepenP7f, deepenP7g]) for (const k of Object.keys(book)) out[k] = [...(out[k] || []), ...book[k]]
  return out
})(),
  p6: (() => {
  const out = {}
  for (const book of [deepenP6, deepenP6b, deepenP6c, deepenP6d]) for (const k of Object.keys(book)) out[k] = [...(out[k] || []), ...book[k]]
  return out
})(),
  p5: (() => {
  const out = {}
  for (const book of [deepenP5, deepenP5b, deepenP5c, deepenP5d, deepenP5e]) for (const k of Object.keys(book)) out[k] = [...(out[k] || []), ...book[k]]
  return out
})(),
  p4: (() => {
  const out = {}
  for (const book of [deepenP4, deepenP4b, deepenP4c]) for (const k of Object.keys(book)) out[k] = [...(out[k] || []), ...book[k]]
  return out
})() }

const books = { p1: p01, p2: p02, p3: p03, p4: p04, p5: p05, p6: p06, p7: p07, p8: p08, p9: p09, p10: p10 }

// رقم ثابت لكل درس جديد، يبدأ بعد آخر درس أصلي (35)
const FIRST_NEW_NUM = 36

function buildPhase(phaseId, chapters, startNum) {
  const lessons = []
  let num = startNum
  for (const ch of chapters || []) {
    ;(ch.items || []).forEach((item, i) => {
      const extra = (deep[phaseId] || {})[`${ch.chapterNum}.${i + 1}`] || []
      lessons.push({
        ...item,
        explain: [...(item.explain || []), ...extra],
        num: num++,
        label: `${ch.chapterNum}.${i + 1}`,
        chapterNum: ch.chapterNum,
        chapterTitle: ch.chapterTitle,
        phaseId,
        isExpansion: true,
        minutes: item.minutes || 18,
      })
    })
  }
  return lessons
}

export const expansionByPhase = (() => {
  const out = {}
  let num = FIRST_NEW_NUM
  for (const phaseId of Object.keys(books)) {
    const built = buildPhase(phaseId, books[phaseId], num)
    out[phaseId] = built
    num += built.length
  }
  return out
})()

export const expansionCount = Object.values(expansionByPhase).reduce((n, l) => n + l.length, 0)

// ترتيب القراءة: الدرس الأصلي (نظرة عامة الفصل) ثم دروس الفصل الجديدة تحته
export function interleaveWithChapters(originalLessons, extraLessons) {
  const byChapter = new Map()
  for (const l of extraLessons) {
    if (!byChapter.has(l.chapterNum)) byChapter.set(l.chapterNum, [])
    byChapter.get(l.chapterNum).push(l)
  }
  const out = []
  for (const l of originalLessons) {
    out.push(l)
    const items = byChapter.get(l.num)
    if (items) out.push(...items)
  }
  return out
}
