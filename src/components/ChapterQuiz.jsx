import React from 'react'
import { Link } from 'react-router-dom'
import { IconQuiz, IconCheck } from '../art/icons.jsx'
import Isolate from '../lib/Isolate.jsx'
import { db } from '../lib/db.js'
import AIQuiz from './AIQuiz.jsx'

// اختبار آخر التاب: أسئلة مأخوذة من دروس التاب نفسه، وكل سؤال مربوط بدرسه
export default function ChapterQuiz({ quiz }) {
  const [picked, setPicked] = React.useState({})
  const [checked, setChecked] = React.useState(false)
  const [saved, setSaved] = React.useState(null)
  const key = quiz ? `chapterQuiz:${quiz.chapterId}` : ''

  React.useEffect(() => {
    let alive = true
    setPicked({})
    setChecked(false)
    setSaved(null)
    if (!key) return () => {}
    db.getKV(key, null).then((v) => {
      if (!alive || !v) return
      setSaved(v)
      if (v.picked) setPicked(v.picked)
      if (v.checked) setChecked(true)
    })
    return () => {
      alive = false
    }
  }, [key])

  if (!quiz || !quiz.questions?.length) return null

  const right = quiz.questions.filter((q, i) => picked[i] === q.answer)
  const wrong = quiz.questions.filter((q, i) => picked[i] !== undefined && picked[i] !== q.answer)
  const answeredAll = quiz.questions.every((q, i) => picked[i] !== undefined)

  function choose(i, oi) {
    if (checked) return
    setPicked((p) => ({ ...p, [i]: oi }))
  }

  function check() {
    setChecked(true)
    const payload = { picked, checked: true, score: right.length, total: quiz.questions.length, t: Date.now() }
    setSaved(payload)
    db.setKV(key, payload)
  }

  function reset() {
    setPicked({})
    setChecked(false)
    setSaved(null)
    db.setKV(key, null)
  }

  return (
    <section className="block chapter-quiz">
      <div className="block-title">
        <span className="bt-ico"><IconQuiz size={16} /></span>
        <h2>اختبار آخر التاب — {quiz.chapterTitle}</h2>
      </div>
      <p className="cq-lead">
        {quiz.questions.length} أسئلة من دروس التاب. لو غلطت في سؤال، هنقولك ترجع لأنهي درس بالظبط.
        {saved ? ' نتيجتك محفوظة على جهازك.' : ''}
      </p>
      {quiz.questions.map((q, i) => {
        const state = !checked ? '' : picked[i] === q.answer ? 'ok' : 'bad'
        return (
          <div className={`cq-q ${state}`} key={i}>
            <div className="cq-q-head">
              <span className="cq-n">{i + 1}</span>
              <span><Isolate text={q.q} /></span>
            </div>
            <div className="cq-opts">
              {q.options.map((o, oi) => (
                <label className="cq-opt" key={oi}>
                  <input
                    type="radio"
                    name={`cq-${quiz.chapterId}-${i}`}
                    checked={picked[i] === oi}
                    disabled={checked}
                    onChange={() => choose(i, oi)}
                  />
                  <span><Isolate text={o} /></span>
                </label>
              ))}
            </div>
            {checked ? (
              <div className="cq-why">
                {picked[i] === q.answer ? <IconCheck size={13} /> : null}
                <span>
                  {picked[i] === q.answer ? 'صح. ' : 'الصح: '}
                  {picked[i] === q.answer ? null : <><Isolate text={q.options[q.answer]} />. </>}
                  <Isolate text={q.why} />
                </span>
                <Link to={`/lesson/${q.lessonNum}`} className="cq-link">راجع الدرس {q.lessonLabel}</Link>
              </div>
            ) : null}
          </div>
        )
      })}
      <AIQuiz quiz={quiz} />
      <div className="cq-foot">
        {!checked ? (
          <button type="button" className="cq-btn" disabled={!answeredAll} onClick={check}>
            صحّح الاختبار
          </button>
        ) : (
          <button type="button" className="cq-btn ghost" onClick={reset}>
            ابدأ الاختبار من جديد
          </button>
        )}
        {checked ? (
          <div className="cq-result">
            <strong>{right.length} من {quiz.questions.length} صح.</strong>
            {wrong.length ? (
              <div className="cq-review">
                راجع الدروس دي:{' '}
                {wrong.map((q, k) => (
                  <span key={k}>
                    <Link to={`/lesson/${q.lessonNum}`}>درس {q.lessonLabel}</Link>
                    {k < wrong.length - 1 ? '، ' : ''}
                  </span>
                ))}
              </div>
            ) : (
              <div className="cq-review">التاب كله تمام. كمّل.</div>
            )}
          </div>
        ) : null}
      </div>
    </section>
  )
}
