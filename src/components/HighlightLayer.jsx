import React, { useCallback, useEffect, useRef, useState } from 'react'
import { useStore } from '../lib/store.jsx'
import { IconHighlight, IconClose, IconCheck } from '../art/icons.jsx'

/* Select any text inside the lesson and it becomes a yellow highlight you can
   attach a note to. Highlights are stored per block with character offsets, so
   they survive reloads and re-renders. */

export function offsetIn(block, node, offset) {
  const r = document.createRange()
  r.selectNodeContents(block)
  try {
    r.setEnd(node, offset)
  } catch {
    return null
  }
  return r.toString().length
}

export function textNodes(block) {
  const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT, null)
  const out = []
  let n
  while ((n = walker.nextNode())) out.push(n)
  return out
}

export function clearMarks(root) {
  root.querySelectorAll('mark.zhl').forEach((m) => {
    const parent = m.parentNode
    while (m.firstChild) parent.insertBefore(m.firstChild, m)
    parent.removeChild(m)
    parent.normalize()
  })
}

export function wrapRange(block, start, end, highlight) {
  const nodes = textNodes(block)
  let pos = 0
  for (const node of nodes) {
    const len = node.nodeValue.length
    const nodeStart = pos
    const nodeEnd = pos + len
    pos = nodeEnd
    if (nodeEnd <= start || nodeStart >= end) continue
    const from = Math.max(0, start - nodeStart)
    const to = Math.min(len, end - nodeStart)
    if (from >= to) continue
    let target = node
    if (from > 0) target = target.splitText(from)
    if (to - from < target.nodeValue.length) target.splitText(to - from)
    const mark = document.createElement('mark')
    mark.className = 'zhl' + (highlight.note ? ' has-note' : '')
    mark.dataset.hid = highlight.id
    target.parentNode.insertBefore(mark, target)
    mark.appendChild(target)
  }
}

export default function HighlightLayer({ lessonNum, children }) {
  const { highlights, addHighlight, updateHighlight, removeHighlight, notify } = useStore()
  const rootRef = useRef(null)
  const [pending, setPending] = useState(null)
  const [editing, setEditing] = useState(null)
  const [noteText, setNoteText] = useState('')

  const lessonHighlights = highlights.filter((h) => String(h.lesson) === String(lessonNum))
  const hsKey = lessonHighlights.map((h) => h.id + (h.note || '')).join('|')

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    clearMarks(root)
    lessonHighlights.forEach((h) => {
      const block = root.querySelector(`[data-block="${h.block}"]`)
      if (block) wrapRange(block, h.start, h.end, h)
    })
  }, [hsKey, lessonNum])

  const onMouseUp = useCallback(() => {
    const sel = window.getSelection()
    if (!sel || sel.isCollapsed || !sel.rangeCount) {
      setPending(null)
      return
    }
    const root = rootRef.current
    if (!root) return
    const range = sel.getRangeAt(0)
    if (!root.contains(range.commonAncestorContainer)) return
    const startEl = range.startContainer.nodeType === 3 ? range.startContainer.parentElement : range.startContainer
    const endEl = range.endContainer.nodeType === 3 ? range.endContainer.parentElement : range.endContainer
    const blockEl = startEl?.closest?.('[data-block]')
    const endBlockEl = endEl?.closest?.('[data-block]')
    if (!blockEl || blockEl !== endBlockEl) return
    const start = offsetIn(blockEl, range.startContainer, range.startOffset)
    const end = offsetIn(blockEl, range.endContainer, range.endOffset)
    if (start == null || end == null || end - start < 2) return
    const text = blockEl.textContent.slice(start, end).trim()
    if (text.length < 2) return
    const rect = range.getBoundingClientRect()
    setPending({ block: blockEl.dataset.block, start, end, text, rect: { top: rect.top, left: rect.left, width: rect.width, height: rect.height } })
  }, [])

  useEffect(() => {
    function onDocDown(e) {
      if (e.target.closest?.('.sel-toolbar, .hl-pop')) return
      if (!window.getSelection()?.isCollapsed) return
      setPending(null)
    }
    document.addEventListener('mousedown', onDocDown)
    return () => document.removeEventListener('mousedown', onDocDown)
  }, [])

  function saveHighlight() {
    if (!pending) return
    const rect = pending.rect
    const row = addHighlight({ lesson: String(lessonNum), block: pending.block, start: pending.start, end: pending.end, text: pending.text, note: '' })
    setPending(null)
    window.getSelection()?.removeAllRanges()
    setEditing({ id: row.id, rect })
    setNoteText('')
    notify('تم التظليل — أضف ملاحظة إن أردت')
  }

  function onMarkClick(e) {
    const mark = e.target.closest?.('mark.zhl')
    if (!mark) return
    const h = lessonHighlights.find((x) => x.id === mark.dataset.hid)
    if (!h) return
    const rect = mark.getBoundingClientRect()
    setEditing({ id: h.id, rect: { top: rect.top, left: rect.left, width: rect.width, height: rect.height } })
    setNoteText(h.note || '')
  }

  function commitNote() {
    if (editing) updateHighlight(editing.id, { note: noteText.trim() })
    setEditing(null)
  }

  const toolbarStyle = pending
    ? {
        top: Math.max(8, pending.rect.top - 46),
        left: Math.min(window.innerWidth - 210, Math.max(8, pending.rect.left + pending.rect.width / 2 - 95)),
      }
    : undefined

  const popStyle = editing
    ? {
        top: Math.min(window.innerHeight - 230, Math.max(8, editing.rect.top + 26)),
        left: Math.min(window.innerWidth - 296, Math.max(8, editing.rect.left - 60)),
      }
    : undefined

  return (
    <>
      <div ref={rootRef} onMouseUp={onMouseUp} onTouchEnd={onMouseUp} onClick={onMarkClick}>
        {children}
      </div>
      {pending ? (
        <div className="sel-toolbar" style={toolbarStyle}>
          <button type="button" onClick={saveHighlight}>
            <IconHighlight size={14} /> ظلّل بملاحظة
          </button>
        </div>
      ) : null}
      {editing ? (
        <div className="hl-pop" style={popStyle} role="dialog" aria-label="ملاحظة على التظليل">
          <textarea
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            placeholder="اكتب ملاحظتك على هذا الجزء…"
            autoFocus
          />
          <div className="hp-actions">
            <button
              type="button"
              className="btn sm ghost"
              onClick={() => { removeHighlight(editing.id); setEditing(null) }}
            >حذف التظليل</button>
            <button type="button" className="btn sm" onClick={() => setEditing(null)}><IconClose size={13} /> إغلاق</button>
            <button type="button" className="btn sm primary" onClick={commitNote}><IconCheck size={13} /> حفظ</button>
          </div>
        </div>
      ) : null}
    </>
  )
}
