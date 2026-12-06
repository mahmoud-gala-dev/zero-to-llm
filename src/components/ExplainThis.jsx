import React from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { chat, loadSettings, activeProvider, AINotConfigured } from '../lib/aiClient.js'
import { IconSparkle, IconClose } from '../art/icons.jsx'

// «اشرح لي الجزء ده»: المستخدم بيحدد جزء من نص الدرس، والموديل بيشرحه بالظبط.

const SYSTEM = [
  'أنت مدرّس بيشرح لمبتدئ تمامًا في البرمجة، بالعربي المصري البسيط.',
  'المطلوب شرح الجزء المحدد فقط، مش الدرس كله.',
  'الرد في 150 كلمة كحد أقصى، بالشكل ده:',
  '1. الفكرة في سطر واحد.',
  '2. تشبيه واحد من الحياة اليومية.',
  '3. مثال صغير جدًا لو الجزء فيه كود أو رقم.',
  '4. سطر أخير يبدأ بـ «خد بالك:» فيه أشهر لبس في الجزء ده.',
  'ممنوع رموز تعبيرية، وممنوع تكرار شرح الدرس كله، وممنوع إعادة كتابة النص المحدد زي ما هو.',
].join('\n')

export default function ExplainThis({ lesson }) {
  const [open, setOpen] = React.useState(false)
  const [pick, setPick] = React.useState(null) // نص محدد من الصفحة
  const [draft, setDraft] = React.useState('')
  const [busy, setBusy] = React.useState(false)
  const [reply, setReply] = React.useState(null)
  const [error, setError] = React.useState('')
  const [ready, setReady] = React.useState(null)
  const [float, setFloat] = React.useState(null) // {x, y, text}

  React.useEffect(() => {
    let alive = true
    loadSettings().then((s) => {
      if (!alive) return
      setReady(!!activeProvider(s))
    })
    return () => {
      alive = false
    }
  }, [])

  // زرار عايم بيظهر لما المستخدم يحدد نص جوه الشرح
  React.useEffect(() => {
    function onUp() {
      const sel = window.getSelection()
      if (!sel || sel.isCollapsed) {
        setFloat(null)
        return
      }
      const text = sel.toString().trim()
      if (text.length < 12) {
        setFloat(null)
        return
      }
      const node = sel.anchorNode
      const el = node && (node.nodeType === 3 ? node.parentElement : node)
      if (!el || !el.closest || !el.closest('.prose')) {
        setFloat(null)
        return
      }
      const r = sel.getRangeAt(0).getBoundingClientRect()
      const below = r.bottom + 10
      const y = below + 40 < window.innerHeight ? below : Math.max(r.top - 44, 8)
      setFloat({ x: Math.min(Math.max(r.left + r.width / 2, 90), window.innerWidth - 90), y, text: text.slice(0, 1200) })
    }
    function onDown(e) {
      if (e.target && e.target.closest && e.target.closest('.ex-float')) return
      if (!window.getSelection()?.isCollapsed) return
      setFloat(null)
    }
    document.addEventListener('mouseup', onUp)
    document.addEventListener('touchend', onUp)
    document.addEventListener('mousedown', onDown)
    return () => {
      document.removeEventListener('mouseup', onUp)
      document.removeEventListener('touchend', onUp)
      document.removeEventListener('mousedown', onDown)
    }
  }, [])

  function useSelection(text) {
    setPick(text)
    setDraft(text)
    setOpen(true)
    setFloat(null)
    setReply(null)
    setError('')
  }

  async function ask() {
    const part = (draft || '').trim()
    if (!part || busy) return
    setBusy(true)
    setError('')
    setReply(null)
    try {
      const settings = await loadSettings()
      const ctx = [
        `المرحلة: ${lesson.phaseTitle || ''}`,
        `الدرس ${lesson.label || lesson.num}: ${lesson.title}`,
        lesson.tagline ? `الفكرة في سطر: ${lesson.tagline}` : '',
        '',
        '== الجزء المحدد اللي عايز أفهمه ==',
        part,
        '',
        'اشرح الجزء ده بس، بالقواعد اللي في تعليمات النظام.',
      ]
        .filter(Boolean)
        .join('\n')
      const r = await chat({ system: SYSTEM, messages: [{ role: 'user', content: ctx }], maxTokens: 500, temperature: 0.3, settings })
      setReply({ text: r.text, provider: r.provider })
    } catch (e) {
      if (e instanceof AINotConfigured) setReady(false)
      else setError(e?.message || String(e))
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      {float
        ? createPortal(
            <button
              type="button"
              className="ex-float"
              style={{ left: float.x, top: float.y }}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => useSelection(float.text)}
            >
              <IconSparkle size={13} /> اشرح لي ده
            </button>,
            document.body
          )
        : null}

      <div className="explain-this">
        <button type="button" className="ex-open" onClick={() => { setOpen((o) => !o); setError('') }} aria-expanded={open}>
          <IconSparkle size={14} /> اشرح لي الجزء ده
        </button>

        {open ? (
          <div className="ex-panel">
            <div className="ex-panel-head">
              <span>{pick ? 'الجزء اللي اخترته' : 'حدد جزء من الدرس بالفأرة، أو الصق النص هنا'}</span>
              <button type="button" className="ex-x" onClick={() => setOpen(false)} aria-label="إغلاق"><IconClose size={14} /></button>
            </div>
            <textarea
              className="ex-coach-input"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="مثال: الحلقة for بتلف على كل عنصر في القائمة…"
              rows={3}
              dir="auto"
            />
            {ready === false ? (
              <p className="ex-coach-note">
                محتاج مفتاح مزوّد الأول: <Link to="/settings">صفحة الإعدادات</Link>.
              </p>
            ) : null}
            <div className="ex-coach-actions">
              <button type="button" className="cq-btn" onClick={ask} disabled={busy || !draft.trim() || ready === false}>
                {busy ? 'بشرح…' : 'اشرح لي'}
              </button>
              {draft ? <button type="button" className="cq-btn ghost" onClick={() => { setDraft(''); setPick(null); setReply(null) }}>امسح</button> : null}
            </div>
            {error ? <div className="ex-coach-result bad"><IconClose size={14} /> <span>{error}</span></div> : null}
            {reply ? (
              <div className="ex-coach-result">
                <div className="ex-coach-badge">شرح آلي — مش جزء من الكورس</div>
                <div className="ex-coach-text">{reply.text}</div>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </>
  )
}
