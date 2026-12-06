import React, { useEffect, useState } from 'react'
import { useStore } from '../lib/store.jsx'
import { IconCheck, IconQuiz } from '../art/icons.jsx'
import Isolate from '../lib/Isolate.jsx'

const KEYS = ['أ', 'ب', 'ج', 'د']

export default function Quiz({ lessonNum, quiz = [] }) {
  const { quiz: saved, saveQuiz, markDone } = useStore()
  const prior = saved[String(lessonNum)]
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    setAnswers({})
    setSubmitted(false)
  }, [lessonNum])

  const answeredCount = Object.keys(answers).length
  const score = quiz.reduce((acc, q, i) => acc + (answers[i] === q.answer ? 1 : 0), 0)

  function pick(qi, oi) {
    if (submitted) return
    setAnswers((prev) => ({ ...prev, [qi]: oi }))
  }

  function finish() {
    setSubmitted(true)
    saveQuiz(lessonNum, score, quiz.length, answers)
    if (score >= Math.ceil(quiz.length * 0.6)) markDone(lessonNum)
  }

  return (
    <div className="quiz">
      {prior ? (
        <div className="quiz-result">
          <IconQuiz size={18} />
          <span>أفضل نتيجة محفوظة: <b>{prior.score}/{prior.total}</b></span>
        </div>
      ) : null}
      {quiz.map((q, qi) => {
        const picked = answers[qi]
        return (
          <div className="q-card" key={qi}>
            <div className="q-head">
              <span className="q-num">{String(qi + 1).padStart(2, '0')}</span>
              <span className="q-text"><Isolate text={q.q} /></span>
            </div>
            <div className="q-opts" role="group">
              {q.options.map((opt, oi) => {
                const isPicked = picked === oi
                const state = submitted && isPicked ? (oi === q.answer ? 'correct' : 'wrong') : ''
                return (
                  <button key={oi} type="button" className={`q-opt ${state}`} onClick={() => pick(qi, oi)} aria-pressed={isPicked}>
                    <span className="q-key">{KEYS[oi] || oi + 1}</span>
                    <span><Isolate text={opt} /></span>
                    {submitted && oi === q.answer ? <IconCheck size={15} /> : null}
                  </button>
                )
              })}
            </div>
            {submitted ? <div className="q-why"><Isolate text={q.why} /></div> : null}
          </div>
        )
      })}
      {!submitted ? (
        <button type="button" className="btn primary" onClick={finish} disabled={answeredCount < quiz.length}>
          {answeredCount < quiz.length ? `أجب عن الباقي (${quiz.length - answeredCount})` : 'صحّح إجاباتي'}
        </button>
      ) : (
        <div className="quiz-result">
          <IconQuiz size={18} />
          <span>نتيجتك: <b>{score}/{quiz.length}</b> — {score === quiz.length ? 'ممتاز، فهمت الدرس' : score >= Math.ceil(quiz.length * 0.6) ? 'جيد، راجع الأسئلة التي أخطأت فيها' : 'راجع الشرح ثم أعد المحاولة'}</span>
          <button type="button" className="btn sm ghost" onClick={() => { setAnswers({}); setSubmitted(false) }}>أعد المحاولة</button>
        </div>
      )}
    </div>
  )
}
