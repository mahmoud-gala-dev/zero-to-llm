import React from 'react'
import { Link } from 'react-router-dom'
import { phases, totalLessons } from '../content/index.js'
import { useStore } from '../lib/store.jsx'
import { Bar } from './Progress.jsx'
import { IconCheck, IconTimeline } from '../art/icons.jsx'

export default function TimelinePage() {
  const { progress, quiz } = useStore()
  const done = Object.values(progress).filter((p) => p.status === 'done').length

  return (
    <div className="wrap">
      <div className="section-eyebrow">خريطة الكورس كاملة</div>
      <h1><IconTimeline size={22} /> الخط الزمني</h1>
      <p style={{ color: 'var(--muted)', maxWidth: '70ch' }}>
        {totalLessons} درسًا في 10 مراحل. كل نقطة درس، وكل مرحلة تنتهي بمشروع. اضغط أي درس لتفتحه،
        والعلامة الخضراء تعني أنك أكملته.
      </p>
      <div className="card" style={{ maxWidth: 520 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '.35rem', fontSize: '.84rem', color: 'var(--muted)' }}>
          <span>التقدم الكلي</span><span>{done}/{totalLessons}</span>
        </div>
        <Bar value={done / totalLessons} />
      </div>

      <div className="timeline">
        {phases.map((p) => {
          const pDone = p.lessons.filter((l) => progress[String(l.num)]?.status === 'done').length
          const complete = pDone === p.lessons.length
          return (
            <div className={`tl-item ${complete ? 'complete' : ''}`} key={p.id}>
              <div className="tl-card">
                <div className="tl-head">
                  <span className="badge">المرحلة {p.num}</span>
                  <h3>{p.title}</h3>
                  <span style={{ marginInlineStart: 'auto', fontSize: '.8rem', color: 'var(--muted)' }}>{pDone}/{p.lessons.length}</span>
                  {complete ? <IconCheck size={16} /> : null}
                </div>
                <p style={{ color: 'var(--muted)', fontSize: '.86rem', marginBottom: '.4rem' }}>{p.goal}</p>
                <Bar value={pDone / p.lessons.length} />
                <div className="tl-lessons">
                  {p.lessons.map((l) => {
                    const st = progress[String(l.num)]?.status
                    const q = quiz[String(l.num)]
                    return (
                      <Link key={l.num} to={`/lesson/${l.num}`} className={`chip ${st === 'done' ? 'done' : ''}`} title={l.tagline}>
                        {st === 'done' ? <IconCheck size={12} /> : null}
                        {l.num}. {l.title}
                        {q ? <span style={{ color: 'var(--muted)', fontSize: '.7rem' }}>{q.score}/{q.total}</span> : null}
                      </Link>
                    )
                  })}
                  <Link to={`/phase/${p.id}`} className="chip" style={{ borderColor: 'var(--amber)', color: 'var(--amber)' }}>
                    مشروع المرحلة ←
                  </Link>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
