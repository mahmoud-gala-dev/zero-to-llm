import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { highlight } from '../lib/hljs.js'
import { useStore } from '../lib/store.jsx'
import { clearMarks, offsetIn, wrapRange } from './HighlightLayer.jsx'
import { IconCopy, IconCheck, IconClose } from '../art/icons.jsx'
import BlockComments from './BlockComments.jsx'

/* بطاقة كود واحدة: تكبير/تصغير خاص بها، وضع ملء الشاشة، نسخ، وتظليل يعمل داخل الشاشة الكاملة. */

function CopyBtn({ code }) {
  const [copied, setCopied] = useState(false)
  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = code
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }
  return (
    <button type="button" className="cz-btn cz-copy" onClick={copy} aria-label="انسخ الكود">
      {copied ? <IconCheck size={13} /> : <IconCopy size={13} />}
      <span className="cz-txt">{copied ? 'تم النسخ' : 'نسخ'}</span>
    </button>
  )
}

function ZoomBtns() {
  const { prefs, codeZoom } = useStore()
  return (
    <span className="cz-zoom" role="group" aria-label="حجم كود هذه البطاقة">
      <button type="button" className="cz-btn" onClick={() => codeZoom(-1)} aria-label="تصغير كود هذه البطاقة" title="تصغير">−</button>
      <span className="cz-val" aria-live="polite">{Math.round((prefs.codeScale || 1) * 100)}%</span>
      <button type="button" className="cz-btn" onClick={() => codeZoom(1)} aria-label="تكبير كود هذه البطاقة" title="تكبير">+</button>
    </span>
  )
}

function FullScreenCode({ title, lang, code, html, blockId, lessonNum, onClose }) {
  const { highlights, addHighlight, notify } = useStore()
  const preRef = useRef(null)
  const [pending, setPending] = useState(null)

  const blockHighlights = useMemo(
    () => highlights.filter((h) => String(h.lesson) === String(lessonNum) && h.block === blockId),
    [highlights, lessonNum, blockId]
  )
  const hsKey = blockHighlights.map((h) => h.id + (h.note || '')).join('|')

  useEffect(() => {
    const el = preRef.current
    if (!el) return
    clearMarks(el)
    blockHighlights.forEach((h) => wrapRange(el, h.start, h.end, h))
  }, [hsKey, html])

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  const onUp = useCallback(() => {
    const sel = window.getSelection()
    const el = preRef.current
    if (!el || !sel || sel.isCollapsed || !sel.rangeCount) {
      setPending(null)
      return
    }
    const range = sel.getRangeAt(0)
    if (!el.contains(range.commonAncestorContainer)) return
    const start = offsetIn(el, range.startContainer, range.startOffset)
    const end = offsetIn(el, range.endContainer, range.endOffset)
    if (start == null || end == null || end - start < 2) return
    const text = el.textContent.slice(start, end).trim()
    if (text.length < 2) return
    const rect = range.getBoundingClientRect()
    setPending({ start, end, text, top: rect.top, left: rect.left, width: rect.width })
  }, [])

  function save() {
    if (!pending) return
    addHighlight({ lesson: String(lessonNum), block: blockId, start: pending.start, end: pending.end, text: pending.text, note: '' })
    setPending(null)
    window.getSelection()?.removeAllRanges()
    notify('تم التظليل — تقدر تضيف ملاحظة عليه من صفحة الدرس')
  }

  return createPortal(
    <div className="code-full" role="dialog" aria-modal="true" aria-label={`كود بملء الشاشة: ${title || 'كود'}`}>
      <div className="cf-head">
        <span className="cf-title">{title || 'كود'}</span>
        <span className="cf-lang">{lang}</span>
        <span className="cf-gap" />
        <ZoomBtns />
        <CopyBtn code={code} />
        <button type="button" className="cz-btn" onClick={onClose} aria-label="إغلاق ملء الشاشة"><IconClose size={15} /> <span className="cz-txt">إغلاق</span></button>
      </div>
      <div className="cf-body">
        <pre ref={preRef} data-block={blockId} onMouseUp={onUp} onTouchEnd={onUp}>
          <code dangerouslySetInnerHTML={{ __html: html }} />
        </pre>
      </div>
      <div className="cf-foot">ظلّل أي جزء من الكود بالماوس أو بإصبعك، والتظليل بيتحفظ مع تظليلات الدرس.</div>
      {pending ? (
        <button
          type="button"
          className="cf-hl"
          style={{
            top: Math.max(64, pending.top - 46),
            left: Math.min(window.innerWidth - 130, Math.max(8, pending.left + pending.width / 2 - 60)),
          }}
          onClick={save}
        >
          ظلّل
        </button>
      ) : null}
    </div>,
    document.body
  )
}

export default function CodeBlock({
  title, lang = 'python', code, output, notes, blockId,
  outputKind = 'stdout', outputFiles = [], outputReason = '', lessonNum,
}) {
  const [full, setFull] = useState(false)
  const html = useMemo(() => highlight(code || '', lang), [code, lang])

  return (
    <div className="code-card">
      <div className="code-head">
        <span className="code-title">{title || 'كود'}</span>
        <span className="lang-tag">{lang}</span>
        <ZoomBtns />
        <button
          type="button"
          className="cz-btn"
          onClick={() => setFull(true)}
          aria-label="افتح الكود بملء الشاشة"
          title="ملء الشاشة"
        >
          <span className="cz-ico" aria-hidden="true">⤢</span>
          <span className="cz-txt">ملء الشاشة</span>
        </button>
        <CopyBtn code={code} />
      </div>
      {lessonNum ? (
        <div className="code-comment">
          <BlockComments lessonNum={lessonNum} block={blockId} anchor={`${title || 'كود'} — ${(code || '').slice(0, 120)}`} label="تعليق على الكود" />
        </div>
      ) : null}
      <pre data-block={blockId}><code dangerouslySetInnerHTML={{ __html: html }} /></pre>
      {outputKind === 'notrun' ? (
        <div className="code-out code-out--notrun">
          <span className="out-label">لم يُنفَّذ في بيئة التوثيق</span>
          <p className="out-note">{outputReason}</p>
        </div>
      ) : output ? (
        <div className="code-out">
          <span className="out-label">الناتج في الطرفية — من تشغيل حقيقي</span>
          <pre><code>{output}</code></pre>
        </div>
      ) : outputFiles && outputFiles.length ? (
        <div className="code-out code-out--file">
          <span className="out-label">تشغيل حقيقي — لا يطبع شيئًا</span>
          <p className="out-note">ينشئ الملف: {outputFiles.join('، ')}</p>
        </div>
      ) : null}
      {notes && notes.length ? (
        <ul className="line-notes">
          {notes.map((n, i) => (
            <li key={i}>
              {n.line ? <code>{n.line}</code> : null}
              <span>{n.note}</span>
            </li>
          ))}
        </ul>
      ) : null}
      {full ? (
        <FullScreenCode
          title={title}
          lang={lang}
          code={code}
          html={html}
          blockId={blockId}
          lessonNum={lessonNum}
          onClose={() => setFull(false)}
        />
      ) : null}
    </div>
  )
}
