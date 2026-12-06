import React from 'react'
import { buildPrompt, buildTarget } from '../lib/askai.js'
import { useStore } from '../lib/store.jsx'
import { IconSparkle } from '../art/icons.jsx'

async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch (e) {
    /* نكمّل بالطريقة التانية */
  }
  try {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.top = '-1000px'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(ta)
    return ok
  } catch (e) {
    return false
  }
}

export default function AskAI({ lesson }) {
  const { notify } = useStore()

  const open = (key) => {
    const prompt = buildPrompt(lesson)
    const t = buildTarget(key, prompt)
    if (!t) return
    // النسخ يبدأ قبل فتح التاب عشان إيماءة الضغط تفضل صالحة
    const copied = copyText(prompt)
    const win = window.open(t.url, '_blank', 'noopener')
    if (!win) window.location.href = t.url
    if (t.needsPaste) {
      notify(`البرومبت كامل اتنسخ (${prompt.length} حرف) — الصقه في ${t.name} واضغط Enter`)
    } else {
      notify(`اتفتح ${t.name} بالبرومبت جاهز — لو ما اتبعتش لوحده اضغط Enter`)
    }
    copied.catch(() => {})
  }

  return (
    <div className="askai">
      <div className="askai-label">
        <IconSparkle size={14} /> مش فاهم جزء؟ اسأل نموذج ذكاء اصطناعي عنه
      </div>
      <div className="askai-btns">
        <button type="button" className="askai-btn" onClick={() => open('chatgpt')}>
          اسأل ChatGPT
        </button>
        <button type="button" className="askai-btn claude" onClick={() => open('claude')}>
          اسأل Claude
        </button>
      </div>
      <p className="askai-hint">
        البرومبت فيه عنوان الدرس وشرحه وكوده، ومكتوب فيه إنك مبتدئ. لو الموقع ما بعتش الرسالة لوحده، اضغط Enter مرة واحدة.
      </p>
    </div>
  )
}
