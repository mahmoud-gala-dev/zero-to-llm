import React, { useState } from 'react'
import { useStore } from '../lib/store.jsx'

/* تعليقات على جزء محدد: فقرة في الشرح أو مثال كود.
   منفصلة تمامًا عن ملاحظة الدرس وعن التظليل الأصفر، ومحفوظة محليًا وقابلة للتصدير. */

export default function BlockComments({ lessonNum, block, anchor = '', label = 'تعليق' }) {
  const { comments, addComment, removeComment, notify } = useStore()
  const [open, setOpen] = useState(false)
  const [text, setText] = useState('')

  const mine = comments.filter((c) => String(c.lesson) === String(lessonNum) && c.block === block)

  function save() {
    const t = text.trim()
    if (!t) return
    addComment({ lesson: lessonNum, block, anchor: anchor.slice(0, 160), text: t })
    setText('')
    setOpen(false)
    notify('تم حفظ التعليق على هذا الجزء')
  }

  return (
    <div className={`bc ${open ? 'bc-open' : ''}`}>
      <button
        type="button"
        className="bc-btn"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={`${label} على هذا الجزء`}
      >
        <span aria-hidden="true">💬</span>
        <span className="bc-btn-txt">{mine.length ? `${mine.length} تعليق` : label}</span>
      </button>

      {open ? (
        <div className="bc-box">
          {mine.length ? (
            <ul className="bc-list">
              {mine.map((c) => (
                <li key={c.id}>
                  <p>{c.text}</p>
                  <button type="button" className="bc-del" onClick={() => removeComment(c.id)} aria-label="احذف التعليق">حذف</button>
                </li>
              ))}
            </ul>
          ) : null}
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="اكتب تعليقك على هذا الجزء بالتحديد…"
            rows={3}
            aria-label="نص التعليق"
          />
          <div className="bc-actions">
            <button type="button" className="btn sm ghost" onClick={() => { setOpen(false); setText('') }}>إلغاء</button>
            <button type="button" className="btn sm primary" onClick={save} disabled={!text.trim()}>حفظ التعليق</button>
          </div>
        </div>
      ) : null}

      {!open && mine.length ? (
        <ul className="bc-list bc-list-inline">
          {mine.map((c) => (
            <li key={c.id}>
              <p>{c.text}</p>
              <button type="button" className="bc-del" onClick={() => removeComment(c.id)} aria-label="احذف التعليق">حذف</button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
