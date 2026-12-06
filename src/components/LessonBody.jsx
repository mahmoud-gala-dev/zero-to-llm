import React from 'react'
import CodeBlock from './CodeBlock.jsx'
import { REPO, BRANCH } from '../content/phases-meta.js'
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

function Simple({ text, label = 'اشرح لي تاني (أبسط)' }) {
  const [open, setOpen] = React.useState(false)
  if (!text) return null
  return (
    <div className="simple-wrap">
      <button type="button" className="simple-btn" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        {open ? 'إخفاء الشرح الأبسط' : label}
      </button>
      {open ? <div className="simple-note">{text}</div> : null}
    </div>
  )
}

export default function LessonBody({ lesson }) {
  const simple = lesson.simple || {}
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
        <Simple text={simple.explain} />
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
          <Simple text={simple.terms} label="اشرح المصطلحات أبسط" />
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
          <Simple text={simple.analogies} label="اشرح الأمثلة أبسط" />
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
              lessonNum={lesson.num}
            />
          ))}
          <Simple text={simple.code} label="اشرح الكود أبسط" />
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
          <Simple text={simple.mistakes} label="اشرح الأخطاء أبسط" />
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
          <Simple text={simple.summary} label="خلاصة أبسط" />
        </section>
      ) : null}

      {lesson.quiz?.length ? (
        <section className="block">
          <BlockTitle icon={<IconQuiz size={16} />}>اختبر فهمك ({lesson.quiz.length} أسئلة)</BlockTitle>
          <Quiz lessonNum={lesson.num} quiz={lesson.quiz} />
        </section>
      ) : null}


      <section className="block">
        <BlockTitle icon={<IconCode size={16} />}>ملفات الدرس — كود واختبار جاهزين</BlockTitle>
        <div className="card">
          <p style={{ fontSize: '.86rem', color: 'var(--ink-2)', marginTop: 0 }}>
            نسخة كاملة من كود هذا الدرس في ملف واحد، مع ملف اختبار بسيط تتأكد به أن كل شيء يعمل.
          </p>
          <ul style={{ fontSize: '.86rem', margin: '0 0 .6rem' }}>
            <li><code>lesson.py</code> — كل أمثلة الدرس في ملف واحد جاهز للتشغيل</li>
            <li><code>test_lesson.py</code> — اختبار بسيط: يشغّل الملف ويتأكد من المخرجات</li>
          </ul>
          <p style={{ fontSize: '.8rem', color: 'var(--ink-2)', margin: '0 0 .35rem' }}>التشغيل:</p>
          <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 .8rem' }}>
            <li style={{ marginBottom: '.25rem' }}><code className="cmd">cd lessons/L{String(lesson.num).padStart(2, '0')}</code></li>
            <li style={{ marginBottom: '.25rem' }}><code className="cmd">python lesson.py</code></li>
            <li><code className="cmd">python test_lesson.py</code></li>
          </ul>
          <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap' }}>
            <a className="btn sm primary" href={`${REPO}/tree/${BRANCH}/lessons/L${String(lesson.num).padStart(2, '0')}`} target="_blank" rel="noreferrer">مجلد الدرس على GitHub</a>
            <a className="btn sm ghost" href={`${REPO}/raw/${BRANCH}/lessons/L${String(lesson.num).padStart(2, '0')}/lesson.py`} target="_blank" rel="noreferrer">تنزيل lesson.py</a>
            <a className="btn sm ghost" href={`${REPO}/raw/${BRANCH}/lessons/L${String(lesson.num).padStart(2, '0')}/test_lesson.py`} target="_blank" rel="noreferrer">تنزيل test_lesson.py</a>
          </div>
        </div>
      </section>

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
