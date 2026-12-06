import React from 'react'
import CodeBlock from './CodeBlock.jsx'
import Quiz from './Quiz.jsx'
import {
  IconBook, IconSparkle, IconCode, IconTarget, IconFire, IconLayers, IconQuiz, IconCheck, IconNote,
} from '../art/icons.jsx'

function BlockTitle({ icon, children }) {
  return (
    <div className="block-title">
      <span className="bt-ico">{icon}</span>
      <h2>{children}</h2>
    </div>
  )
}

export default function LessonBody({ lesson }) {
  return (
    <div className="prose">
      <section className="block">
        <div className="goal-box">
          <strong style={{ fontFamily: 'var(--font-head)' }}>هدف الدرس: </strong>
          <span data-block="goal">{lesson.goal}</span>
        </div>
      </section>

      <section className="block">
        <BlockTitle icon={<IconBook size={16} />}>الشرح ببساطة</BlockTitle>
        {lesson.explain.map((p, i) => (
          <p key={i} data-block={`p-${i}`}>{p}</p>
        ))}
      </section>

      {lesson.terms?.length ? (
        <section className="block">
          <BlockTitle icon={<IconLayers size={16} />}>المصطلحات</BlockTitle>
          <div className="terms">
            {lesson.terms.map((t, i) => (
              <div className="term-row" key={i} data-block={`t-${i}`}>
                <div>
                  <span className="t-ar">{t.ar}</span>
                  <span className="t-en">{t.en}</span>
                </div>
                <div className="t-def">{t.def}</div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {lesson.analogies?.length ? (
        <section className="block">
          <BlockTitle icon={<IconSparkle size={16} />}>مثالان من الحياة</BlockTitle>
          <div className="analogies">
            {lesson.analogies.map((a, i) => (
              <div className="analogy" key={i}>
                <div className="an-head"><IconSparkle size={15} /> {a.title}</div>
                <p data-block={`a-${i}`}>{a.text}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {lesson.code?.length ? (
        <section className="block">
          <BlockTitle icon={<IconCode size={16} />}>كود عملي — اكتبه وشغّله</BlockTitle>
          {lesson.code.map((c, i) => (
            <CodeBlock
              key={i}
              title={c.title}
              lang={c.lang || 'python'}
              code={c.code}
              output={c.output}
              outputKind={c.outputKind}
              outputFiles={c.outputFiles}
              outputReason={c.outputReason}
              notes={c.notes}
              blockId={`c-${i}`}
            />
          ))}
        </section>
      ) : null}

      {lesson.exercise ? (
        <section className="block">
          <BlockTitle icon={<IconTarget size={16} />}>تمرين مستقل</BlockTitle>
          <div className="exercise">
            <p className="ex-task" data-block="ex">{lesson.exercise.task}</p>
            {lesson.exercise.hint ? <p className="ex-hint" data-block="exh">تلميح: {lesson.exercise.hint}</p> : null}
            <details className="solution">
              <summary>أظهر الحل</summary>
              <CodeBlock title="الحل" lang={lesson.exercise.lang || 'python'} code={lesson.exercise.solution} blockId="exs" />
            </details>
          </div>
        </section>
      ) : null}

      {lesson.mistakes?.length ? (
        <section className="block">
          <BlockTitle icon={<IconFire size={16} />}>الأخطاء الشائعة</BlockTitle>
          <div className="mistakes">
            {lesson.mistakes.map((m, i) => (
              <div className="mistake" key={i}>
                <h4>{m.title}</h4>
                <p data-block={`m-${i}`}>{m.text}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {lesson.summary?.length ? (
        <section className="block">
          <BlockTitle icon={<IconCheck size={16} />}>خلاصة سريعة</BlockTitle>
          <div className="summary">
            <ul>
              {lesson.summary.map((s, i) => (
                <li key={i} data-block={`s-${i}`}>{s}</li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {lesson.quiz?.length ? (
        <section className="block">
          <BlockTitle icon={<IconQuiz size={16} />}>اختبر فهمك ({lesson.quiz.length} أسئلة)</BlockTitle>
          <Quiz lessonNum={lesson.num} quiz={lesson.quiz} />
        </section>
      ) : null}

      {lesson.checkpoint ? (
        <section className="block">
          <div className="goal-box" style={{ borderColor: 'rgba(70,216,194,.4)', background: 'rgba(70,216,194,.08)' }}>
            <strong style={{ fontFamily: 'var(--font-head)' }}>معيار الانتقال: </strong>
            <span>{lesson.checkpoint}</span>
          </div>
        </section>
      ) : null}
    </div>
  )
}
