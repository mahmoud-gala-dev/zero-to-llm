import React, { useEffect, useRef, useState } from 'react'
import { useStore } from '../lib/store.jsx'
import { IconNote, IconHighlight, IconTarget, IconCheck } from '../art/icons.jsx'

export default function NotesRail({ lesson }) {
  const { notes, saveNote, highlights, removeHighlight, progress, markDone, markStarted } = useStore()
  const [text, setText] = useState('')
  const [saved, setSaved] = useState(true)
  const timer = useRef(null)
  const lessonNum = lesson.num
  const status = progress[String(lessonNum)]?.status
  const lessonHighlights = highlights.filter((h) => String(h.lesson) === String(lessonNum))

  useEffect(() => {
    setText(notes[String(lessonNum)] || '')
    setSaved(true)
  }, [lessonNum, notes])

  function onChange(v) {
    setText(v)
    setSaved(false)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      saveNote(lessonNum, v)
      setSaved(true)
    }, 500)
  }

  return (
    <>
      <div className="panel">
        <h3><IconTarget size={16} /> حالتك في الدرس</h3>
        <div style={{ display: 'flex', gap: '.4rem', flexWrap: 'wrap' }}>
          <button type="button" className={`btn sm ${status === 'done' ? 'primary' : ''}`} onClick={() => markDone(lessonNum)}>
            <IconCheck size={14} /> {status === 'done' ? 'مكتمل' : 'علّمه كمكتمل'}
          </button>
          {status !== 'started' && status !== 'done' ? (
            <button type="button" className="btn sm ghost" onClick={() => markStarted(lessonNum)}>بدأت الدرس</button>
          ) : null}
        </div>
      </div>

      <div className="panel">
        <h3><IconNote size={16} /> ملاحظاتك على الدرس</h3>
        <textarea
          value={text}
          onChange={(e) => onChange(e.target.value)}
          placeholder="اكتب هنا ملاحظاتك… تُحفظ تلقائيًا في قاعدة البيانات المحلية."
          aria-label="ملاحظات الدرس"
        />
        <div className="note-hint">{saved ? 'محفوظ ✓' : 'جارٍ الحفظ…'}</div>
      </div>

      <div className="panel">
        <h3><IconHighlight size={16} /> التظليلات ({lessonHighlights.length})</h3>
        {lessonHighlights.length ? (
          <ul className="hl-list">
            {lessonHighlights.map((h) => (
              <li className="hl-item" key={h.id}>
                <span className="hl-quote">«{h.text.slice(0, 90)}{h.text.length > 90 ? '…' : ''}»</span>
                {h.note ? <span className="hl-note">{h.note}</span> : <span className="hl-note" style={{ opacity: 0.5 }}>بدون ملاحظة</span>}
                <div className="hl-actions">
                  <button type="button" onClick={() => removeHighlight(h.id)}>حذف</button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="note-hint">حدّد أي نص في الشرح بالماوس أو بإصبعك، وسيظهر زر «ظلّل بملاحظة».</p>
        )}
      </div>
    </>
  )
}
