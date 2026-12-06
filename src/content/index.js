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

const rawPhases = [p1, p2, p3, p4, p5, p6, p7, p8, p9, p10]

export const phases = rawPhases.map((p) => ({
  ...p,
  lessons: p.lessons.map((l) => ({ ...l, phaseId: p.id, phaseTitle: p.title, phaseNum: p.num })),
}))

export const allLessons = phases.flatMap((p) => p.lessons)
export const totalLessons = allLessons.length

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

export function getNeighbours(num) {
  const i = allLessons.findIndex((l) => l.num === Number(num))
  return { prev: i > 0 ? allLessons[i - 1] : null, next: i >= 0 && i < allLessons.length - 1 ? allLessons[i + 1] : null }
}
