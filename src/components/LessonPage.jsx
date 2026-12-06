import React, { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { getLesson, getPhaseOfLesson, getNeighbours, labelOf, totalLessons, getChapterQuiz } from '../content/index.js'
import { sceneForLesson } from '../art/scenes.js'
import { ArtFrame } from '../art/ArtScene.jsx'
import { useStore } from '../lib/store.jsx'
import HighlightLayer from './HighlightLayer.jsx'
import NotesRail from './NotesRail.jsx'
import LessonBody from './LessonBody.jsx'
import AskAI from './AskAI.jsx'
import ExplainThis from './ExplainThis.jsx'
import { IconArrow, IconTimeline, IconSparkle } from '../art/icons.jsx'

export default function LessonPage() {
  const { num } = useParams()
  const lesson = getLesson(Number(num))
  const { markVisited } = useStore()

  useEffect(() => {
    if (lesson) {
      markVisited(lesson.num, lesson.phaseId)
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson?.num])

  if (!lesson) return <Navigate to="/" replace />

  const phase = getPhaseOfLesson(lesson.num)
  const { prev, next } = getNeighbours(lesson.num)
  const scene = sceneForLesson(lesson.num)

  return (
    <div className="wrap">
      <div className="lesson-head">
        <div className="lesson-meta">
          <Link to={`/phase/${phase.id}`} className="pill phase">المرحلة {phase.num}: {phase.title}</Link>
          <span className="pill num">درس <span className="num-ltr">{labelOf(lesson)}</span> من <span className="num-ltr">{totalLessons}</span></span>
          <span className="pill"><IconTimeline size={13} /> {lesson.minutes || 25} دقيقة</span>
          <span className="pill"><IconSparkle size={13} /> {lesson.quiz?.length || 5} أسئلة</span>
        </div>
        <h1>{lesson.title}</h1>
        <p className="lesson-tagline">{lesson.tagline}</p>
        <AskAI lesson={lesson} />
        <ExplainThis lesson={lesson} />
      </div>

      <div className="lesson-hero-art">
        <ArtFrame scene={scene} caption={scene.caption} title={lesson.title} />
      </div>

      <div className="lesson-layout">
        <HighlightLayer lessonNum={lesson.num}>
          <LessonBody lesson={lesson} chapterQuiz={getChapterQuiz(lesson.num)} />
        </HighlightLayer>
        <div className="lesson-rail">
          <NotesRail lesson={lesson} />
        </div>
      </div>

      <nav className="lesson-nav" aria-label="التنقل بين الدروس">
        {prev ? (
          <Link to={`/lesson/${prev.num}`} className="card link">
            <div className="section-eyebrow">الدرس السابق</div>
            <h3>{prev.num}. {prev.title}</h3>
          </Link>
        ) : <span />}
        {next ? (
          <Link to={`/lesson/${next.num}`} className="card link" style={{ textAlign: 'end' }}>
            <div className="section-eyebrow">الدرس التالي</div>
            <h3>{next.num}. {next.title} <IconArrow size={16} /></h3>
          </Link>
        ) : (
          <Link to="/phase/p10" className="card link" style={{ textAlign: 'end' }}>
            <div className="section-eyebrow">انتهى الكورس</div>
            <h3>المشروع النهائي <IconArrow size={16} /></h3>
          </Link>
        )}
      </nav>
    </div>
  )
}
