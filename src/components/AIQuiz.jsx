import React from 'react'
import { Link } from 'react-router-dom'
import { db } from '../lib/db.js'
import { chat, loadSettings, activeProvider, AINotConfigured, parseJSONLoose } from '../lib/aiClient.js'
import Isolate from '../lib/Isolate.jsx'
import { IconSparkle, IconCheck, IconClose } from '../art/icons.jsx'

// أسئلة إضافية مولّدة بالـ AI لنفس التاب. دي زيادة اختيارية، مش جزء من الكورس،
// وبتتحفظ على الجهاز بس عشان تفضل موجودة بعد إعادة التحميل.

const SYSTEM = [
  'أنت بتكتب أسئلة اختيار من متعدد لمبتدئين في Python، بالعربي المصري البسيط.',
  'الرد JSON فقط، من غير أي كلام قبله أو بعده، بالشكل ده بالظبط:',
  '{"questions":[{"q":"نص السؤال","options":["اختيار ١","اختيار ٢","اختيار ٣"],"answer":0,"why":"سبب الإجابة في سطر"}]}',
  'الشروط: 3 أسئلة بالظبط، كل سؤال من 3 اختيارات، answer رقم الاختيار الصح (يبدأ من 0)،',
  'والأسئلة تقيس الفهم مش الحفظ، وتكون من مواضيع التاب المذكورة بس.',
  'ممنوع رموز تعبيرية، وممنوع أسئلة عن مواضيع مش في التاب.',
].join('\n')

const KEYS = ['أ', 'ب', 'ج', 'د']

function cleanQuestions(raw) {
  const list = Array.isArray(raw) ? raw : raw?.questions
  if (!Array.isArray(list)) return []
  return list
    .filter((q) => q && typeof q.q === 'string' && Array.isArray(q.options) && q.options.length >= 2)
    .slice(0, 4)
    .map((q) => {
      const options = q.options.map((o) => String(o)).slice(0, 4)
      let answer = Number(q.answer)
      if (!Number.isInteger(answer) || answer < 0 || answer >= options.length) answer = 0
      return { q: String(q.q), options, answer, why: String(q.why || '') }
    })
}

export default function AIQuiz({ quiz }) {
  const key = quiz ? `aiQuiz:${quiz.chapterId}` : ''
  const [items, setItems] = React.useState([])
  const [picked, setPicked] = React.useState({})
  const [checked, setChecked] = React.useState(false)
  const [busy, setBusy] = React.useState(false)
  const [error, setError] = React.useState('')
  const [ready, setReady] = React.useState(null)

  React.useEffect(() => {
    let alive = true
    setItems([])
    setPicked({})
    setChecked(false)
    setError('')
    if (!key) return () => {}
    loadSettings().then((s) => {
      if (alive) setReady(!!activeProvider(s))
    })
    db.getKV(key, null).then((v) => {
      if (!alive || !v || !Array.isArray(v.items)) return
      setItems(v.items)
      if (v.picked) setPicked(v.picked)
      if (v.checked) setChecked(true)
    })
    return () => {
      alive = false
    }
  }, [key])

  if (!quiz) return null

  async function generate() {
    if (busy) return
    setBusy(true)
    setError('')
    try {
      const settings = await loadSettings()
      const topics = (quiz.topics || []).slice(0, 12)
      const ctx = [
        `التاب: ${quiz.chapterTitle}`,
        topics.length ? `دروس التاب:\n${topics.map((t, i) => `${i + 1}. ${t}`).join('\n')}` : '',
        quiz.questions?.length ? `أمثلة على مستوى الأسئلة المطلوبة:\n${quiz.questions.map((q) => `- ${q.q}`).join('\n')}` : '',
        '',
        'اكتب 3 أسئلة جديدة مختلفة عن الأمثلة، بنفس المستوى.',
      ]
        .filter(Boolean)
        .join('\n')
      const r = await chat({ system: SYSTEM, messages: [{ role: 'user', content: ctx }], maxTokens: 900, temperature: 0.6, settings })
      const parsed = parseJSONLoose(r.text)
      const qs = cleanQuestions(parsed)
      if (!qs.length) throw new Error('الرد مش JSON صالح. جرّب توليد تاني أو غيّر الموديل من الإعدادات.')
      setItems(qs)
      setPicked({})
      setChecked(false)
      db.setKV(key, { items: qs, provider: r.provider, t: Date.now() })
    } catch (e) {
      if (e instanceof AINotConfigured) setReady(false)
      else setError(e?.message || String(e))
    } finally {
      setBusy(false)
    }
  }

  function choose(i, oi) {
    if (checked) return
    const next = { ...picked, [i]: oi }
    setPicked(next)
    db.setKV(key, { items, picked: next, checked: false, t: Date.now() })
  }

  function check() {
    setChecked(true)
    db.setKV(key, { items, picked, checked: true, t: Date.now() })
  }

  function reset() {
    setItems([])
    setPicked({})
    setChecked(false)
    setError('')
    db.setKV(key, null)
  }

  const right = items.filter((q, i) => picked[i] === q.answer).length
  const answeredAll = items.length > 0 && items.every((q, i) => picked[i] !== undefined)

  return (
    <div className="ai-quiz">
      <div className="ai-quiz-head">
        <span className="ai-quiz-title"><IconSparkle size={15} /> أسئلة زيادة من الموديل</span>
        {items.length ? <span className="ai-quiz-tag">مولّدة بالـ AI — مش جزء من الكورس</span> : null}
      </div>

      {ready === false ? (
        <p className="ex-coach-note">
          عشان توليد الأسئلة يشتغل، حط مفتاح مزوّد في <Link to="/settings">صفحة الإعدادات</Link>. باقي الاختبار شغال عادي.
        </p>
      ) : null}

      {!items.length ? (
        <p className="ai-quiz-lead">
          تحب 3 أسئلة جديدة على نفس التاب، بغير أسئلة الكورس؟ الموديل بيكتبها من مواضيع التاب، وبتتحفظ على جهازك.
        </p>
      ) : null}

      <div className="ex-coach-actions">
        <button type="button" className="cq-btn" onClick={generate} disabled={busy || ready === false}>
          {busy ? 'بولّد…' : items.length ? 'ولّد 3 أسئلة تانية' : 'ولّد 3 أسئلة جديدة'}
        </button>
        {items.length ? <button type="button" className="cq-btn ghost" onClick={reset}>امسح الأسئلة المولّدة</button> : null}
      </div>

      {error ? <div className="ex-coach-result bad"><IconClose size={14} /> <span>{error}</span></div> : null}

      {items.map((q, i) => {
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
                    name={`aiq-${quiz.chapterId}-${i}`}
                    checked={picked[i] === oi}
                    disabled={checked}
                    onChange={() => choose(i, oi)}
                  />
                  <span><Isolate text={`${KEYS[oi] || oi + 1}) ${o}`} /></span>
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
              </div>
            ) : null}
          </div>
        )
      })}

      {items.length ? (
        <div className="cq-foot">
          {!checked ? (
            <button type="button" className="cq-btn" disabled={!answeredAll} onClick={check}>صحّح الأسئلة المولّدة</button>
          ) : (
            <div className="cq-result">
              <strong>{right} من {items.length} صح.</strong>
              <div className="cq-review">الأسئلة دي من الموديل، فلو حسّيت إن سؤال غلط أو مش واضح، امسحها وولّد غيرها.</div>
            </div>
          )}
        </div>
      ) : null}
    </div>
  )
}
