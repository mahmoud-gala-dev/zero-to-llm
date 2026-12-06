import React from 'react'
import CodeBlock from './CodeBlock.jsx'
import { REPO, BRANCH } from '../content/phases-meta.js'
import { InlineArt, MoodCard, MOTIF_KEYS } from '../art/InlineArt.jsx'
import BlockComments from './BlockComments.jsx'
import Quiz from './Quiz.jsx'
import ChapterQuiz from './ChapterQuiz.jsx'
import ExerciseCoach from './ExerciseCoach.jsx'
import Walkthrough from './Walkthrough.jsx'
import { GUIDE_FIGURES } from './GuideFigures.jsx'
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


// تقسيم الفقرة: أول جملة تبقى عنوانًا صغيرًا، والباقي نص. من غير اختراع كلام جديد.
function splitLead(text) {
  const t = String(text || '').trim()
  const m = t.match(/^(.{18,100}?[.؟!:])\s+(.+)$/s)
  if (!m) return { lead: null, rest: t }
  const lead = m[1].replace(/[.:]$/, '').trim()
  const rest = m[2].trim()
  if (rest.length < 60) return { lead: null, rest: t }
  return { lead, rest }
}

const ACCENTS = ['#46d8c2', '#ffb454', '#ff7ba9', '#8b7bff', '#5ad2ff', '#7de08a']

// عنوان المجموعة: أقرب مصطلح من مصطلحات الدرس بيظهر كتير في نصوص المجموعة،
// وكل مصطلح بيتستخدم مرة واحدة. لو مفيش، ناخد أول جملة قصيرة من الفقرة الأولى.
function pickHeading(texts, terms, used) {
  const hay = texts.join(' ').toLowerCase()
  let best = null
  for (const t of terms || []) {
    const words = `${t.en || ''} ${t.ar || ''}`.toLowerCase().split(/\s+/).filter((w) => w.length > 2)
    if (!words.length) continue
    let score = 0
    for (const w of words) {
      let i = 0
      while ((i = hay.indexOf(w, i)) !== -1) { score += 1; i += w.length }
    }
    const label = t.ar || t.en
    if (score > 0 && !used.has(label) && (!best || score > best.score)) best = { label, score }
  }
  if (best) return best.label
  const first = String(texts[0] || '').split(/[.؟!]/)[0].trim()
  if (first.length >= 8) {
    const short = first.split('،')[0].trim()
    return (short.length <= 46 ? short : short.slice(0, 44) + '…')
  }
  return null
}

function clustersOf(list, terms, size = 3) {
  const out = []
  const used = new Set()
  for (let i = 0; i < list.length; i += size) {
    const chunk = list.slice(i, i + size)
    const heading = pickHeading(chunk, terms, used)
    if (heading) used.add(heading)
    out.push({ heading, items: chunk.map((text, k) => ({ ...splitLead(text), idx: i + k })) })
  }
  return out
}

export default function LessonBody({ lesson, chapterQuiz }) {
  const simple = lesson.simple || {}
  const clusters = clustersOf(lesson.explain || [], lesson.terms || [], 3)
  // بعض الفقرات بتقول «جرّب المثال التالي»، فالمثال بيتعرض بعد الفقرة دي بالظبط
  const inlineMap = lesson.inlineCode || {}
  const inlineIdx = new Set(Object.values(inlineMap).map(Number))
  const renderCode = (c, i) => (
    <CodeBlock
      key={`ic-${i}`}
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
  )
  return (
    <div className="prose">
      {lesson.intro ? (
        <section className="block">
          <div className="lesson-intro" data-block="intro">{lesson.intro}</div>
        </section>
      ) : null}

      <section className="block">
        <div className="goal-box">
          <strong style={{ fontFamily: 'var(--font-head)' }}>هدف الدرس: </strong>
          <span data-block="goal">{lesson.goal}</span>
        </div>
      </section>

      <section className="block explain-block">
        <BlockTitle icon={<IconBook size={16} />}>الشرح ببساطة</BlockTitle>
        {clusters.map((cluster, ci) => (
          <div className="explain-cluster" key={ci}>
            {cluster.heading ? <h3 className="sub-head">{cluster.heading}</h3> : null}
            {cluster.items.map((item, pi) => (
              <div className="explain-item" key={pi}>
                <p className="explain-p" data-block={`p-${item.idx}`}>
                  {item.lead ? (
                    <>
                      <strong className="lead-in">{item.lead}.</strong>
                      <span className="lead-rest">{item.rest}</span>
                    </>
                  ) : (
                    item.rest
                  )}
                </p>
                <BlockComments
                  lessonNum={lesson.num}
                  block={`p-${item.idx}`}
                  anchor={(item.lead || item.rest).slice(0, 140)}
                />
                {inlineMap[item.idx] !== undefined && lesson.code?.[inlineMap[item.idx]]
                  ? <div className="inline-code">{renderCode(lesson.code[inlineMap[item.idx]], inlineMap[item.idx])}</div>
                  : null}
              </div>
            ))}
            <InlineArt
              motif={MOTIF_KEYS[(lesson.num * 3 + ci) % MOTIF_KEYS.length]}
              accent={ACCENTS[lesson.num % ACCENTS.length]}
            />
          </div>
        ))}
        <MoodCard
          mood="thinking"
          title="لو حسّيت إن الجزء ده تقيل"
          text="ده طبيعي في أول مرة. افتح «اشرح لي تاني» تحت، أو ارجع للدرس اللي قبله — الترتيب مبني على بعضه."
        />
        <Simple text={simple.explain} />
      </section>

      {lesson.figures?.length ? (
        <section className="block">
          <BlockTitle icon={<IconBook size={16} />}>الأشكال التوضيحية</BlockTitle>
          {lesson.figures.map((f) => {
            const Fig = GUIDE_FIGURES[f]
            return Fig ? <Fig key={f} /> : null
          })}
        </section>
      ) : null}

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
          {lesson.code.map((c, i) => (inlineIdx.has(i) ? null : renderCode(c, i)))}
          <Simple text={simple.code} label="اشرح الكود أبسط" />
        </section>
      ) : null}

      <Walkthrough walk={lesson.walk} lessonNum={lesson.num} />

      {lesson.exercise ? (
        <section className="block">
          <BlockTitle icon={<IconTarget size={16} />}>تمرين مستقل</BlockTitle>
          <div className="exercise">
            <p className="ex-task" data-block="ex">{lesson.exercise.task}</p>
            {lesson.exercise.hint ? <p className="ex-hint" data-block="exh">تلميح: {lesson.exercise.hint}</p> : null}
            <ExerciseCoach lesson={lesson} />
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
          <ChapterQuiz quiz={chapterQuiz} />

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
