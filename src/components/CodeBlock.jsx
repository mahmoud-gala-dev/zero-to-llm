import React, { useMemo, useState } from 'react'
import { highlight } from '../lib/hljs.js'
import { IconCopy, IconCheck } from '../art/icons.jsx'

export default function CodeBlock({ title, lang = 'python', code, output, notes, blockId, outputKind = 'stdout', outputFiles = [], outputReason = '' }) {
  const [copied, setCopied] = useState(false)
  const html = useMemo(() => highlight(code || '', lang), [code, lang])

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
    <div className="code-card">
      <div className="code-head">
        <span className="code-title">{title || 'كود'}</span>
        <span className="lang-tag">{lang}</span>
        <button type="button" className="code-copy" onClick={copy} aria-label="انسخ الكود">
          {copied ? <IconCheck size={13} /> : <IconCopy size={13} />}
          {copied ? 'تم النسخ' : 'نسخ'}
        </button>
      </div>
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
    </div>
  )
}
