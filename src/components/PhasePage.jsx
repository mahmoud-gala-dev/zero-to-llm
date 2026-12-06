import React from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { getPhase, phases, chaptersOf, labelOf } from '../content/index.js'
import { sceneForPhase } from '../art/scenes.js'
import { ArtFrame } from '../art/ArtScene.jsx'
import { useStore } from '../lib/store.jsx'
import { Bar } from './Progress.jsx'
import { IconArrow, IconCheck, IconTarget, IconRocket, IconCode, IconDownload, IconFire } from '../art/icons.jsx'
import { phaseMeta, REPO, BRANCH } from '../content/phases-meta.js'

// العنوان مختلط عربي/لاتيني: نمنع كسر الكلمات اللاتينية بين سطرين
function TitleText({ text }) {
  const parts = String(text).split(/([A-Za-z][A-Za-z0-9 .+#/&-]*[A-Za-z0-9+#/])/)
  return (
    <>
      {parts.map((p, i) =>
        /^[A-Za-z]/.test(p) ? (
          <span key={i} style={{ whiteSpace: 'nowrap' }}>{p}</span>
        ) : (
          <React.Fragment key={i}>{p}</React.Fragment>
        )
      )}
    </>
  )
}

export default function PhasePage() {
  const { id } = useParams()
  const phase = getPhase(id)
  const { progress } = useStore()
  if (!phase) return <Navigate to="/" replace />
  const idx = phases.findIndex((p) => p.id === phase.id)
  const prev = phases[idx - 1]
  const next = phases[idx + 1]
  const done = phase.lessons.filter((l) => progress[String(l.num)]?.status === 'done').length
  const scene = sceneForPhase(phase.id)
  const meta = phaseMeta[phase.id]

  return (
    <div className="wrap">
      <div className="section-eyebrow">المرحلة {phase.num} من 10</div>
      <div className="phase-hero">
        <div>
          <h1 className={phase.title.length > 22 ? 'phase-title-long' : undefined}><TitleText text={phase.title} /></h1>
          <p className="lead" style={{ color: 'var(--ink-2)' }}>{phase.goal}</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '.6rem', marginTop: '.7rem' }}>
            <div style={{ flex: 1, maxWidth: 320 }}><Bar value={done / phase.lessons.length} /></div>
            <span style={{ fontSize: '.82rem', color: 'var(--muted)' }}>{done}/{phase.lessons.length} دروس مكتملة</span>
          </div>
        </div>
        <ArtFrame scene={scene} caption={scene.caption} title={phase.title} />
      </div>

      <div className="grid two" style={{ marginTop: '1.3rem' }}>
        <div className="card">
          <h3><IconTarget size={16} /> ماذا ستتعلم في هذه المرحلة</h3>
          <ul style={{ marginBottom: 0 }}>
            {phase.outcomes.map((o, i) => <li key={i} style={{ fontSize: '.9rem', color: 'var(--ink-2)' }}>{o}</li>)}
          </ul>
        </div>
        <div className="card">
          <h3><IconRocket size={16} /> مشروع المرحلة</h3>
          <p style={{ color: 'var(--ink)' }}><strong>{phase.project.name}</strong></p>
          <p>{phase.project.desc}</p>
          <ul style={{ marginBottom: 0 }}>
            {phase.project.steps.map((s, i) => <li key={i} style={{ fontSize: '.88rem', color: 'var(--ink-2)' }}>{s}</li>)}
          </ul>
        </div>
      </div>

      {meta ? (
        <div className="grid two" style={{ marginTop: '.9rem' }}>
          <div className="card">
            <h3><IconCode size={16} /> كود المشروع — قابل للتشغيل</h3>
            <p style={{ fontSize: '.88rem', color: 'var(--muted)' }}>المكتبات: {meta.libs}</p>
            <ol style={{ marginTop: '.4rem' }}>
              {meta.run.map((cmd, i) => (
                <li key={i} style={{ fontSize: '.86rem', marginBottom: '.3rem' }}><code className="cmd">{cmd}</code></li>
              ))}
            </ol>
            <p style={{ fontSize: '.86rem', color: 'var(--ink-2)', marginBottom: '.35rem' }}>ملفات المشروع:</p>
            <ul style={{ marginBottom: '.7rem' }}>
              {meta.files.map((f) => (
                <li key={f} style={{ fontSize: '.82rem', color: 'var(--ink-2)' }}><code>{f}</code></li>
              ))}
            </ul>
            <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap' }}>
              <a className="btn sm primary" href={REPO + '/tree/' + BRANCH + '/' + meta.repoPath} target="_blank" rel="noreferrer">
                <IconCode size={14} /> افتح مجلد المشروع
              </a>
              <a className="btn sm ghost" href={REPO + '/raw/' + BRANCH + '/' + meta.repoPath + '/expected_output.txt'} target="_blank" rel="noreferrer">
                <IconDownload size={14} /> الناتج الحقيقي من التشغيل
              </a>
            </div>
          </div>
          <div className="card">
            <h3><IconFire size={16} /> غير مشمول في هذه المرحلة</h3>
            <p style={{ fontSize: '.88rem', color: 'var(--muted)' }}>حدود واضحة حتى لا تتوقع ما ليس هنا:</p>
            <ul style={{ marginBottom: 0 }}>
              {meta.notIncluded.map((t, i) => (
                <li key={i} style={{ fontSize: '.86rem', color: 'var(--ink-2)' }}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}

      {phase.intro?.length ? (
        <div className="card" style={{ marginTop: '.9rem' }}>
          <h3>قبل أن تبدأ</h3>
          {phase.intro.map((p, i) => <p key={i} style={{ color: 'var(--ink-2)', fontSize: '.94rem' }}>{p}</p>)}
          {phase.checkpoint ? (
            <p style={{ marginBottom: 0, color: 'var(--teal)' }}><IconCheck size={15} /> <strong>معيار الانتقال:</strong> {phase.checkpoint}</p>
          ) : null}
        </div>
      ) : null}

      <div className="section-title">
        <h2>دروس المرحلة</h2>
        <span className="rule" />
      </div>
      {chaptersOf(phase).map((group) => (
        <div className="chapter-block" key={group.overview ? group.overview.num : 'x'}>
          <div className="chapter-head">
            <h3>{group.overview ? group.overview.title : 'دروس إضافية'}</h3>
            <span className="chapter-count">{group.items.length} دروس مفصّلة</span>
          </div>
          {group.overview ? (
            <Link to={`/lesson/${group.overview.num}`} className="lesson-card overview" key={group.overview.num}>
              <span className="lc-num">{labelOf(group.overview)}</span>
              <span>
                <span className="lc-title">{group.overview.title} — نظرة عامة</span>
                <span className="lc-sub" style={{ display: 'block' }}>{group.overview.tagline}</span>
              </span>
              <span className="lc-state">{progress[String(group.overview.num)]?.status === 'done' ? '✓ مكتمل' : `${group.overview.minutes || 25} دقيقة`}</span>
            </Link>
          ) : null}
          <div className="lesson-cards">
            {group.items.map((l) => {
              const st = progress[String(l.num)]?.status
              return (
                <Link to={`/lesson/${l.num}`} className="lesson-card" key={l.num}>
                  <span className="lc-num">{labelOf(l)}</span>
                  <span>
                    <span className="lc-title">{l.title}</span>
                    <span className="lc-sub" style={{ display: 'block' }}>{l.tagline}</span>
                  </span>
                  <span className="lc-state">{st === 'done' ? '✓ مكتمل' : st === 'started' ? 'قيد الدراسة' : `${l.minutes || 25} دقيقة`}</span>
                </Link>
              )
            })}
          </div>
        </div>
      ))}

      <nav className="lesson-nav">
        {prev ? <Link className="card link" to={`/phase/${prev.id}`}><div className="section-eyebrow">المرحلة السابقة</div><h3>{prev.num}. {prev.title}</h3></Link> : <span />}
        {next ? <Link className="card link" to={`/phase/${next.id}`} style={{ textAlign: 'end' }}><div className="section-eyebrow">المرحلة التالية <IconArrow size={14} /></div><h3>{next.num}. {next.title}</h3></Link> : <span />}
      </nav>
    </div>
  )
}
