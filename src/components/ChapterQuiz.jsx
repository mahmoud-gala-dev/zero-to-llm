import React from 'react'
import { Link } from 'react-router-dom'
import { IconQuiz, IconCheck } from '../art/icons.jsx'
import Isolate from '../lib/Isolate.jsx'

// اختبار آخر التاب: أسئلة مأخوذة من دروس التاب نفسه، وكل سؤال مربوط بدرسه
export default function ChapterQuiz({ quiz }) {
  const [picked, setPicked] = React.useState({})
  const [checked, setChecked] = React.useState(false)
  if (!quiz || !quiz.questions?.length) return null

  const right = quiz.questions.filter((q, i) => picked[i] === q.answer)
  const wrong = quiz.questions.filter((q, i) => picked[i] !== undefined && picked[i] !== q.answer)
  const answeredAll = quiz.questions.every((q, i) => picked[i] !== undefined)

  return (
    <section className="block chapter-quiz">
      <div className="block-title">
        <span className="bt-ico"><IconQuiz size={16} /></span>
        <h2>اختبار آخر التاب — {quiz.chapterTitle}</h2>
      </div>
      <p className="cq-lead">
        {quiz.questions.length} أسئلة من دروس التاب. لو غلطت في سؤال، هنقولك ترجع لأنهي درس بالظبط.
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
                    onChange={() => setPicked((p) => ({ ...p, [i]: oi }))}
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
      <div className="cq-foot">
        <button type="button" className="cq-btn" disabled={!answeredAll} onClick={() => setChecked(true)}>
          صحّح الاختبار
        </button>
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
