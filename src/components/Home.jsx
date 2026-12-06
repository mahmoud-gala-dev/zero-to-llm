import React from 'react'
import { Link } from 'react-router-dom'
import { phases, totalLessons, allLessons } from '../content/index.js'
import { homeScene } from '../art/scenes.js'
import { ArtFrame } from '../art/ArtScene.jsx'
import { useStore } from '../lib/store.jsx'
import { Bar } from './Progress.jsx'
import {
  IconArrow, IconBook, IconBrain, IconCode, IconPlay, IconSparkle, IconTimeline, IconTarget, IconWave,
} from '../art/icons.jsx'

const STUDY_STEPS = [
  'هدف واضح: ماذا سنتعلم في هذا الدرس؟',
  'شرح عربي بسيط جدًا، من دون افتراض أي معرفة سابقة',
  'مثالان من الواقع تربط المفهوم بحياتك',
  'رسم توضيحي يشرح تدفق البيانات أو الفكرة',
  'المصطلح بالعربي والإنجليزي حتى تعرف ما ستقرأه في التوثيق',
  'كود صغير مع شرح كل سطر',
  'طريقة التشغيل والأوامر المطلوبة',
  'ما نتوقعه من الكود وما حدث فعلًا',
  'الأخطاء الشائعة وكيف تكتشفها وتصلحها',
  'تمرين مستقل مع الحل',
  'اختبار قصير يقيس الفهم',
  'معيار الانتقال: لا تنتقل قبل أن تفهم وتطبّق',
]

export default function Home() {
  const { progress, last, quiz } = useStore()
  const done = Object.values(progress).filter((p) => p.status === 'done').length
  const started = Object.values(progress).filter((p) => p.status === 'started').length
  const quizAvg = Object.values(quiz).length
    ? Math.round((Object.values(quiz).reduce((a, q) => a + q.score / q.total, 0) / Object.values(quiz).length) * 100)
    : 0
  const firstLesson = allLessons[0]
  const resumeLesson = last ? allLessons.find((l) => String(l.num) === String(last.num)) : null

  return (
    <div className="wrap">
      <section className="hero">
        <div className="hero-copy">
          <div className="section-eyebrow">كورس عربي كامل — 10 مراحل — {totalLessons} درسًا</div>
          <h1>ZERO TO LLM</h1>
          <p className="lead">
            من الصفر إلى بناء نموذج ذكاء اصطناعي خاص بك: Python، ثم البيانات والرياضيات،
            ثم تعلّم الآلة وPyTorch، ثم بناء Transformer صغير من الصفر، ثم مساعد يتكلم ويسمع.
            كل درس مشروح ببساطة، بأمثلة من الحياة، وكود تشغّله بنفسك.
          </p>
          <div className="hero-actions">
            {resumeLesson ? (
              <Link className="btn primary" to={`/lesson/${resumeLesson.num}`}>
                <IconPlay size={16} /> أكمل من الدرس {resumeLesson.num}: {resumeLesson.title}
              </Link>
            ) : (
              <Link className="btn primary" to={`/lesson/${firstLesson.num}`}>
                <IconPlay size={16} /> ابدأ من الدرس الأول
              </Link>
            )}
            <Link className="btn" to="/timeline"><IconTimeline size={16} /> شاهد الخط الزمني</Link>
          </div>
          <div className="hero-stats">
            <span className="stat"><b>{totalLessons}</b> درسًا</span>
            <span className="stat"><b>{phases.length}</b> مراحل</span>
            <span className="stat"><b>{allLessons.reduce((a, l) => a + (l.quiz?.length || 0), 0)}</b> سؤالًا</span>
            <span className="stat"><b>{done}</b> مكتمل</span>
          </div>
        </div>
        <div className="hero-art">
          <ArtFrame scene={homeScene} caption="رحلة واحدة: من أول print() إلى مساعد صوتي يعمل" title="خريطة الكورس" />
        </div>
      </section>

      <section style={{ marginTop: '1rem' }}>
        <div className="card">
          <div className="card-top">
            <span className="badge">تقدمك</span>
            <span style={{ color: 'var(--muted)', fontSize: '.84rem' }}>{done} مكتمل · {started} قيد الدراسة · متوسط الاختبارات {quizAvg}%</span>
          </div>
          <Bar value={done / totalLessons} />
        </div>
      </section>

      <div className="section-title">
        <h2>المراحل</h2>
        <span className="rule" />
        <span style={{ color: 'var(--muted)', fontSize: '.84rem' }}>كل مرحلة تنتهي بمشروع يعمل</span>
      </div>

      <div className="grid phases">
        {phases.map((p) => {
          const pDone = p.lessons.filter((l) => progress[String(l.num)]?.status === 'done').length
          return (
            <Link to={`/phase/${p.id}`} className="card link" key={p.id}>
              <div className="card-top">
                <span className="badge">المرحلة {p.num}</span>
                <span style={{ marginInlineStart: 'auto', color: 'var(--muted)', fontSize: '.78rem' }}>{pDone}/{p.lessons.length}</span>
              </div>
              <h3>{p.title}</h3>
              <p>{p.goal}</p>
              <Bar value={pDone / p.lessons.length} />
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.3rem', marginTop: '.6rem' }}>
                {p.lessons.map((l) => (
                  <span className="chip" key={l.num}>{l.num}</span>
                ))}
              </div>
            </Link>
          )
        })}
      </div>

      <div className="section-title">
        <h2>نظام التدريس في كل درس</h2>
        <span className="rule" />
      </div>
      <div className="grid two">
        <div className="card">
          <ol style={{ margin: 0, paddingInlineStart: '1.2rem' }}>
            {STUDY_STEPS.slice(0, 6).map((s, i) => <li key={i} style={{ fontSize: '.9rem', color: 'var(--ink-2)' }}>{s}</li>)}
          </ol>
        </div>
        <div className="card">
          <ol start={7} style={{ margin: 0, paddingInlineStart: '1.2rem' }}>
            {STUDY_STEPS.slice(6).map((s, i) => <li key={i} style={{ fontSize: '.9rem', color: 'var(--ink-2)' }}>{s}</li>)}
          </ol>
        </div>
      </div>

      <div className="section-title">
        <h2>قواعد الكورس</h2>
        <span className="rule" />
      </div>
      <div className="grid two">
        <div className="card">
          <h3><IconBook size={16} /> لا تحفظ، افهم</h3>
          <p>كل مفهوم يُشرح بمثال عملي. لا تنتقل إلى مفهوم جديد قبل أن تفهم مصطلحاته وتطبّقها.</p>
        </div>
        <div className="card">
          <h3><IconCode size={16} /> اكتب الكود بنفسك</h3>
          <p>انسخ الكود مرة، ثم اكتبه من ذاكرتك مرة. الخطأ جزء من التعلم، والدرس يعلمك كيف تصلحه.</p>
        </div>
        <div className="card">
          <h3><IconBrain size={16} /> افهم ما داخل المكتبة</h3>
          <p>نبدأ بتنفيذ المفاهيم يدويًا، ثم نستخدم المكتبة، ونشرح ماذا يحدث داخلها لا كيف تستدعي دوالها فقط.</p>
        </div>
        <div className="card">
          <h3><IconTarget size={16} /> بيانات صغيرة أولًا</h3>
          <p>تدريب قصير على بيانات صغيرة، مع شرح متطلبات الذاكرة والوقت قبل أي تدريب مكلف.</p>
        </div>
      </div>

      <div className="section-title">
        <h2>المكتبات التي ستتعلمها — واحدة عند الحاجة</h2>
        <span className="rule" />
      </div>
      <div className="card">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.4rem' }}>
          {['Python Standard Library', 'NumPy', 'Pandas', 'Matplotlib', 'Scikit-learn', 'PyTorch', 'Hugging Face Transformers', 'Tokenizers', 'Sentence Transformers', 'FAISS', 'Whisper', 'TTS', 'Gradio / Streamlit'].map((n) => (
            <span className="chip" key={n}><IconSparkle size={12} /> {n}</span>
          ))}
        </div>
        <p style={{ marginTop: '.7rem', marginBottom: 0 }}>القاعدة: لا تتعلم كل المكتبات مرة واحدة. كل مكتبة تُشرح في المرحلة التي تحتاجها فيها.</p>
      </div>

      <div className="section-title">
        <h2>ابدأ الآن</h2>
        <span className="rule" />
      </div>
      <div className="grid two">
        <Link to={`/lesson/${firstLesson.num}`} className="card link">
          <h3><IconPlay size={16} /> الدرس الأول: {firstLesson.title}</h3>
          <p>لا تحتاج أي معرفة سابقة. كل ما تحتاجه كمبيوتر ووقت.</p>
        </Link>
        <Link to="/phase/p10" className="card link">
          <h3><IconWave size={16} /> المشروع النهائي: My First AI</h3>
          <p>مساعد يجمع النموذج والبيانات والصوت في تطبيق واحد.</p>
        </Link>
      </div>
    </div>
  )
}
