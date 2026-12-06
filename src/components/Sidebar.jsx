import React, { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useStore } from '../lib/store.jsx'
import { phases, totalLessons } from '../content/index.js'
import { Bar } from './Progress.jsx'
import { IconChevron, IconTimeline } from '../art/icons.jsx'

export default function Sidebar({ open, onNavigate }) {
  const { progress, last } = useStore()
  const loc = useLocation()
  const activeMatch = loc.pathname.match(/\/lesson\/(\d+)/)
  const activeNum = activeMatch ? Number(activeMatch[1]) : null
  const activePhase = activeNum ? phases.find((p) => p.lessons.some((l) => l.num === activeNum))?.id : null
  const [expanded, setExpanded] = useState(() => activePhase || phases[0].id)

  useEffect(() => {
    if (activePhase) setExpanded(activePhase)
  }, [activePhase])

  const done = Object.values(progress).filter((p) => p.status === 'done').length

  return (
    <aside className={`sidebar ${open ? 'open' : ''}`} aria-label="فهرس الكورس">
      <div className="overall-card">
        <div className="oc-top">
          <span className="oc-cap">تقدمك الكلي</span>
          <span className="oc-num">{done}/{totalLessons}</span>
        </div>
        <Bar value={done / totalLessons} />
        {last ? (
          <Link to={`/lesson/${last.num}`} className="btn sm" style={{ marginTop: '.6rem', width: '100%', justifyContent: 'center' }} onClick={onNavigate}>
            أكمل من حيث توقفت ({last.num})
          </Link>
        ) : null}
      </div>

      <div className="side-top">
        <span className="side-label">المراحل</span>
        <Link to="/timeline" className="btn sm ghost" onClick={onNavigate} style={{ gap: '.3rem' }}>
          <IconTimeline size={14} /> الخط الزمني
        </Link>
        <Link to="/glossary" className="btn sm ghost" onClick={onNavigate} style={{ gap: '.3rem' }}>
          فهرس المصطلحات
        </Link>
      </div>

      {phases.map((p) => {
        const isOpen = expanded === p.id
        const pDone = p.lessons.filter((l) => progress[String(l.num)]?.status === 'done').length
        return (
          <div className="phase-group" key={p.id}>
            <button
              type="button"
              className="phase-head"
              aria-expanded={isOpen}
              onClick={() => setExpanded(isOpen ? '' : p.id)}
            >
              <span className="ph-num">{p.num}</span>
              <span className="ph-title">{p.title}</span>
              <span className="ph-pct">{pDone}/{p.lessons.length}</span>
              <IconChevron size={16} className="chev" />
            </button>
            {isOpen ? (
              <>
                <div style={{ padding: '0 .55rem .35rem' }}>
                  <Bar value={pDone / p.lessons.length} />
                </div>
                <ul className="lesson-list">
                  {p.lessons.map((l) => {
                    const st = progress[String(l.num)]?.status
                    return (
                      <li key={l.num}>
                        <NavLink
                          to={`/lesson/${l.num}`}
                          className={({ isActive }) => `lesson-link ${isActive ? 'active' : ''}`}
                          onClick={onNavigate}
                        >
                          <span className={`dot ${st || ''}`} />
                          <span className="ln">{String(l.num).padStart(2, '0')}</span>
                          <span className="lt">{l.title}</span>
                        </NavLink>
                      </li>
                    )
                  })}
                  <li>
                    <Link to={`/phase/${p.id}`} className="lesson-link" onClick={onNavigate}>
                      <span className="ln">◆</span>
                      <span className="lt" style={{ color: 'var(--amber)' }}>صفحة المرحلة ومشروعها</span>
                    </Link>
                  </li>
                </ul>
              </>
            ) : null}
          </div>
        )
      })}
    </aside>
  )
}
