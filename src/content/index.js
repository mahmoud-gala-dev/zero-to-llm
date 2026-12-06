import p1 from './phases/p01.js'
import p2 from './phases/p02.js'
import p3 from './phases/p03.js'
import p4 from './phases/p04.js'
import p5 from './phases/p05.js'
import p6 from './phases/p06.js'
import p7 from './phases/p07.js'
import p8 from './phases/p08.js'
import p9 from './phases/p09.js'
import p10 from './phases/p10.js'
import { deepen } from './deepen.js'
import { realOutputs } from './outputs.js'
import { simpleExplain } from './simple.js'
import { expansionByPhase, interleaveWithChapters } from './expansion/index.js'
import { contentFixes } from './fixes.js'
import { lessonIntros } from './intros.js'
import { bidiCleanLesson } from './bidi.js'
import { guideLesson } from './guide.js'
import { lessonWalks } from './walk.js'

const rawPhases = [p1, p2, p3, p4, p5, p6, p7, p8, p9, p10]

// إزالة التكرار: بعض الفقرات الإضافية في deepen.js كانت تعيد نفس فقرة الدرس الأصلية.
function uniqText(list) {
  const seen = new Set()
  const out = []
  for (const item of list || []) {
    const key = String(item).replace(/\s+/g, ' ').trim()
    if (!key || seen.has(key)) continue
    seen.add(key)
    out.push(item)
  }
  return out
}

function uniqByTitle(list, key = 'title') {
  const seen = new Set()
  const out = []
  for (const item of list || []) {
    const k = String(item?.[key] ?? item).replace(/\s+/g, ' ').trim()
    if (!k || seen.has(k)) continue
    seen.add(k)
    out.push(item)
  }
  return out
}

// كل درس يحصل على فقراته الإضافية من deepen.js (شرح أعمق، أمثلة، أخطاء، ملخص)
function withDepth(l) {
  const d = deepen[l.num]
  if (!d) return l
  return {
    ...l,
    explain: uniqText([...(l.explain || []), ...(d.explain || [])]),
    analogies: uniqByTitle([...(l.analogies || []), ...(d.analogies || [])]),
    mistakes: uniqByTitle([...(l.mistakes || []), ...(d.mistakes || [])]),
    summary: uniqText([...(l.summary || []), ...(d.summary || [])]),
  }
}

// كل مثال كود يأخذ مخرجاته من تشغيل حقيقي (outputs.js)، لا من نص مكتوب يدويًا.
function withRealOutput(lesson, phaseId) {
  if (!lesson.code) return lesson
  return {
    ...lesson,
    code: lesson.code.map((c, i) => {
      const r = realOutputs[`${phaseId}-L${lesson.num}-${i}`]
      if (!r) return c
      return {
        ...c,
        output: r.kind === 'stdout' ? r.out : null,
        outputKind: r.kind,
        outputFiles: r.files || [],
        outputReason: r.reason || '',
      }
    }),
  }
}

// إصلاحات مؤكدة على أمثلة الكود (تشغيل حقيقي + سبب مكتوب في fixes.js)
function withFixes(lesson) {
  const f = contentFixes[lesson.num]
  if (!f) return lesson
  const next = { ...lesson }
  if (f.code) {
    next.code = (lesson.code || []).map((c, i) => {
      const patch = f.code[i]
      if (!patch) return c
      const merged = { ...c }
      if (patch.code) merged.code = patch.code
      if (patch.output) merged.output = patch.output
      if (patch.notes) merged.notes = [...(c.notes || []), ...patch.notes]
      return merged
    })
  }
  if (f.inlineCode) next.inlineCode = f.inlineCode
  return next
}

// مثال كامل + شرح سطر بسطر (المثال والناتج متشغّلين فعليًا في walk.js)
function withWalk(lesson) {
  const w = lessonWalks[lesson.num]
  return w ? { ...lesson, walk: w } : lesson
}

// مدخل قصير في أول كل درس
function withIntro(lesson) {
  const intro = lessonIntros[lesson.num]
  return intro ? { ...lesson, intro } : lesson
}

function withSimple(lesson) {
  const s = simpleExplain[lesson.num]
  return s ? { ...lesson, simple: s } : lesson
}

export const phases = rawPhases.map((p) => {
  const base = p.lessons.map((l) =>
    bidiCleanLesson(withWalk(withIntro(withFixes(withSimple(withRealOutput(withDepth({ ...l, phaseId: p.id, phaseTitle: p.title, phaseNum: p.num }), p.id))))))
  )
  const extra = (expansionByPhase[p.id] || []).map((l) =>
    bidiCleanLesson(withWalk(withIntro(withFixes({ ...l, phaseTitle: p.title, phaseNum: p.num }))))
  )
  return { ...p, lessons: interleaveWithChapters(base, extra) }
})

// درس الدليل بيتضاف في آخر الكورس
const lastPhase = phases[phases.length - 1]
if (lastPhase && !lastPhase.lessons.some((l) => l.num === guideLesson.num)) {
  lastPhase.lessons = [
    ...lastPhase.lessons,
    bidiCleanLesson({ ...guideLesson, phaseTitle: lastPhase.title, phaseNum: lastPhase.num, phaseId: lastPhase.id }),
  ]
}

export const allLessons = phases.flatMap((p) => p.lessons)
export const totalLessons = allLessons.length

// اختبار آخر كل تاب: بنجمع سؤال واحد من دروس التاب، والدرس الأخير في التاب هو اللي بيعرضه
function buildChapterQuizzes() {
  const map = new Map()
  for (const p of phases) {
    for (const group of chaptersOf(p)) {
      const lessons = [group.overview, ...group.items].filter(Boolean)
      const withQuiz = lessons.filter((l) => Array.isArray(l.quiz) && l.quiz.length)
      if (withQuiz.length < 2) continue
      const want = Math.min(4, withQuiz.length)
      const step = Math.max(1, Math.floor(withQuiz.length / want))
      const picked = []
      for (let i = 0; i < withQuiz.length && picked.length < want; i += step) picked.push(withQuiz[i])
      const questions = picked.map((l) => {
        const q = l.quiz[0]
        return { q: q.q, options: q.options, answer: q.answer, why: q.why, lessonNum: l.num, lessonLabel: l.label || String(l.num) }
      })
      const last = lessons[lessons.length - 1]
      const chapterTitle = group.overview ? group.overview.title : p.title
      map.set(last.num, {
        chapterId: group.overview ? group.overview.num : p.num,
        chapterTitle,
        questions,
        topics: lessons.map((l) => `${l.label || l.num}. ${l.title}`),
      })
    }
  }
  return map
}

const chapterQuizFor = buildChapterQuizzes()

export function getChapterQuiz(num) {
  return chapterQuizFor.get(Number(num)) || null
}

const lessonByNum = new Map(allLessons.map((l) => [l.num, l]))
const phaseById = new Map(phases.map((p) => [p.id, p]))

export function getLesson(num) {
  return lessonByNum.get(Number(num)) || null
}

export function getPhase(id) {
  return phaseById.get(id) || null
}

export function getPhaseOfLesson(num) {
  return phases.find((p) => p.lessons.some((l) => l.num === Number(num))) || phases[0]
}

export function labelOf(lesson) {
  if (!lesson) return ''
  return lesson.label || String(lesson.num)
}

export function chaptersOf(phase) {
  const base = phase.lessons.filter((l) => !l.isExpansion)
  const groups = base.map((l) => ({
    overview: l,
    items: phase.lessons.filter((x) => x.isExpansion && x.chapterNum === l.num),
  }))
  const orphans = phase.lessons.filter(
    (x) => x.isExpansion && !base.some((b) => b.num === x.chapterNum)
  )
  if (orphans.length) groups.push({ overview: null, items: orphans })
  return groups
}

export function getNeighbours(num) {
  const i = allLessons.findIndex((l) => l.num === Number(num))
  return { prev: i > 0 ? allLessons[i - 1] : null, next: i >= 0 && i < allLessons.length - 1 ? allLessons[i + 1] : null }
}
