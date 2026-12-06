import React from 'react'
import { Link } from 'react-router-dom'
import { db } from '../lib/db.js'
import { chat, loadSettings, activeProvider, AINotConfigured } from '../lib/aiClient.js'
import { IconSparkle, IconCheck, IconClose } from '../art/icons.jsx'

// تصحيح التمرين بمزوّد المستخدم. التصحيح ده رأي موديل، مش جزء من الكورس،
// فالحل الرسمي اللي تحت هو المرجع.

const SYSTEM = [
  'أنت مدرّس Python للمبتدئين تمامًا، وبتصحح حلول بالعربي المصري البسيط.',
  'قواعد الرد:',
  '1. أول سطر: «صح» أو «ناقص» أو «غلط»، وبعده سبب في سطر واحد.',
  '2. اذكر أول غلطة واحدة بس، بجملة قصيرة، وابدأها بكلمة «الغلط:».',
  '3. بعدين «التصحيح:» وسطر واحد فيه الكود أو الجملة الصح.',
  '4. آخر سطر «نصيحة:» بنصيحة واحدة عملية.',
  '5. ممنوع تكتب أكتر من 110 كلمات، وممنوع تستخدم رموز تعبيرية، وممنوع تشرح الدرس من أوله.',
  '6. لو الحل صح، قول كده في سطر واحد وزوّد تحسين اختياري واحد بس.',
].join('\n')

export default function ExerciseCoach({ lesson }) {
  const ex = lesson.exercise || {}
  const key = `exercise:${lesson.num}`
  const [answer, setAnswer] = React.useState('')
  const [busy, setBusy] = React.useState(false)
  const [reply, setReply] = React.useState(null)
  const [error, setError] = React.useState('')
  const [providerName, setProviderName] = React.useState('')
  const [ready, setReady] = React.useState(null)

  React.useEffect(() => {
    let alive = true
    loadSettings().then((s) => {
      if (!alive) return
      const a = activeProvider(s)
      setReady(!!a)
      setProviderName(a ? `${a.name} — ${a.model}` : '')
    })
    db.getKV(key, null).then((v) => {
      if (!alive || !v) return
      if (v.answer) setAnswer(v.answer)
      if (v.reply) setReply(v.reply)
    })
    return () => {
      alive = false
    }
  }, [key])

  function saveAnswer(text) {
    setAnswer(text)
    db.setKV(key, { answer: text, reply, t: Date.now() })
  }

  async function grade() {
    if (!answer.trim() || busy) return
    setBusy(true)
    setError('')
    setReply(null)
    try {
      const settings = await loadSettings()
      const ctx = [
        `المرحلة: ${lesson.phaseTitle || ''}`,
        `الدرس ${lesson.label || lesson.num}: ${lesson.title}`,
        lesson.goal ? `هدف الدرس: ${lesson.goal}` : '',
        '',
        '== نص التمرين ==',
        ex.task || '',
        ex.hint ? `تلميح الدرس: ${ex.hint}` : '',
        '',
        '== الحل المرجعي في الكورس ==',
        String(ex.solution || '(مفيش حل مرجعي مكتوب)'),
        '',
        '== حل المتعلّم ==',
        answer.trim(),
        '',
        'صحّح حل المتعلّم بالقواعد اللي في تعليمات النظام، بالعربي المصري.',
      ]
        .filter(Boolean)
        .join('\n')
      const r = await chat({ system: SYSTEM, messages: [{ role: 'user', content: ctx }], maxTokens: 400, temperature: 0.2, settings })
      const payload = { text: r.text, provider: r.provider, t: Date.now() }
      setReply(payload)
      setProviderName(`${r.provider}`)
      db.setKV(key, { answer, reply: payload, t: Date.now() })
    } catch (e) {
      if (e instanceof AINotConfigured) setReady(false)
      else setError(e?.message || String(e))
    } finally {
      setBusy(false)
    }
  }

  function clearAll() {
    setAnswer('')
    setReply(null)
    setError('')
    db.setKV(key, null)
  }

  return (
    <div className="ex-coach">
      <div className="ex-coach-head">
        <span className="ex-coach-title"><IconSparkle size={14} /> اكتب حلّك هنا وصحّحه</span>
        {ready === true ? <span className="ex-coach-prov">{providerName}</span> : null}
      </div>

      {ready === false ? (
        <p className="ex-coach-note">
          عشان التصحيح يشتغل، محتاج تحط مفتاح مزوّد في <Link to="/settings">صفحة الإعدادات</Link>. الكورس شغال عادي من غيرها.
        </p>
      ) : null}

      <textarea
        className="ex-coach-input"
        value={answer}
        onChange={(e) => saveAnswer(e.target.value)}
        placeholder={'اكتب الكود أو الإجابة هنا…\nمثال: print("مرحبا")'}
        spellCheck="false"
        dir="auto"
        rows={5}
      />

      <div className="ex-coach-actions">
        <button type="button" className="cq-btn" onClick={grade} disabled={busy || !answer.trim() || ready === false}>
          {busy ? 'بصحح…' : 'صحّح حلي'}
        </button>
        {answer || reply ? (
          <button type="button" className="cq-btn ghost" onClick={clearAll}>امسح</button>
        ) : null}
        <span className="ex-coach-hint">الرد بيتبعت للمزوّد اللي ظبّطته، والكورس مش بيحتفظ بيه عندنا.</span>
      </div>

      {error ? (
        <div className="ex-coach-result bad">
          <IconClose size={14} /> <span>{error}</span>
        </div>
      ) : null}

      {reply ? (
        <div className="ex-coach-result">
          <div className="ex-coach-badge">تصحيح آلي — مش جزء من الكورس</div>
          <div className="ex-coach-text">{reply.text}</div>
          <div className="ex-coach-foot">
            <IconCheck size={13} /> راجع الحل الرسمي تحت الدرس قبل ما تعتمد على التصحيح.
          </div>
        </div>
      ) : null}
    </div>
  )
}
