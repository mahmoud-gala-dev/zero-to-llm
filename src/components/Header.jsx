import React, { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore, FONTS } from '../lib/store.jsx'
import { searchLessons } from '../lib/search.js'
import { totalLessons } from '../content/index.js'
import { searchPersonal } from '../lib/glossary.js'
import { FontControl } from './FontControl.jsx'
import { Ring } from './Progress.jsx'
import {
  IconSearch, IconSettings, IconSun, IconMoon, IconZoomIn, IconZoomOut,
  IconDownload, IconUpload, IconMenu, IconClose, IconSparkle, IconBook,
} from '../art/icons.jsx'

function BrandMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 44 44" aria-hidden="true">
      <defs>
        <linearGradient id="bm" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffb454" />
          <stop offset="100%" stopColor="#ff7ba9" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="40" height="40" rx="12" fill="none" stroke="url(#bm)" strokeWidth="2.2" />
      <path d="M13 29V15l18 14V15" fill="none" stroke="#f6efe2" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="31" cy="31" r="2.4" fill="#ffb454" />
    </svg>
  )
}

function SearchBox() {
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const nav = useNavigate()
  const boxRef = useRef(null)
  const { notes, highlights } = useStore()
  const results = q.trim() ? searchLessons(q, 6) : []
  const personal = q.trim() ? searchPersonal(q, notes, highlights) : { notes: [], highlights: [] }
  const hasAny = results.length || personal.notes.length || personal.highlights.length

  useEffect(() => {
    function onKey(e) {
      if (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        e.preventDefault()
        boxRef.current?.querySelector('input')?.focus()
      }
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    function onClick(e) {
      if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  function go(num) {
    setOpen(false)
    setQ('')
    nav(`/lesson/${num}`)
  }

  return (
    <div className="search-wrap" ref={boxRef}>
      <div className="search-box">
        <IconSearch size={16} />
        <input
          value={q}
          onChange={(e) => { setQ(e.target.value); setOpen(true); setActive(0) }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && results[active]) go(results[active].num)
            if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(results.length - 1, a + 1)) }
            if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(0, a - 1)) }
          }}
          placeholder="ابحث في الدروس… ( / )"
          aria-label="ابحث في الدروس"
        />
      </div>
      {open && q.trim() ? (
        <div className="search-results" role="listbox">
          {personal.notes.length ? (
            <div className="search-group">
              <div className="search-group-label">ملاحظاتك</div>
              {personal.notes.map((n, i) => (
                <a key={`n-${i}`} href={`/zero-to-llm/lesson/${n.lesson}`} className="search-hit" onClick={(e) => { e.preventDefault(); go(n.lesson) }}>
                  <span>ملاحظة على الدرس {n.lesson}</span>
                  <span className="sh-meta">{n.text.slice(0, 90)}</span>
                </a>
              ))}
            </div>
          ) : null}
          {personal.highlights.length ? (
            <div className="search-group">
              <div className="search-group-label">تظليلاتك</div>
              {personal.highlights.map((h, i) => (
                <a key={`h-${i}`} href={`/zero-to-llm/lesson/${h.lesson}`} className="search-hit" onClick={(e) => { e.preventDefault(); go(h.lesson) }}>
                  <span>تظليل في الدرس {h.lesson}</span>
                  <span className="sh-meta">{(h.text || h.note || '').slice(0, 90)}</span>
                </a>
              ))}
            </div>
          ) : null}
          {results.length ? results.map((r, i) => (
            <a
              key={r.num}
              href={`/zero-to-llm/lesson/${r.num}`}
              className="search-hit"
              data-active={i === active}
              role="option"
              aria-selected={i === active}
              onClick={(e) => { e.preventDefault(); go(r.num) }}
            >
              <span>{r.num}. {r.title}</span>
              <span className="sh-meta">{r.phaseTitle} — {r.snippet}</span>
            </a>
          )) : null}
          {!hasAny ? <div className="search-empty">لا نتائج. جرّب كلمة أخرى مثل «مصفوفة» أو «Attention».</div> : null}
        </div>
      ) : null}
    </div>
  )
}

function SettingsMenu({ onClose }) {
  const { prefs, setPref, zoom, exportData, importData, resetAll, notify, comments, exportComments } = useStore()
  const fileRef = useRef(null)

  return (
    <div className="popover" role="dialog" aria-label="الإعدادات">
      <div className="pop-row">
        <span>التعليقات</span>
        <div className="pop-group">
          <span style={{ fontSize: '.76rem', color: 'var(--muted)' }}>{comments.length} تعليقًا</span>
          <button type="button" className="seg" onClick={exportComments} disabled={!comments.length}>تصدير التعليقات</button>
        </div>
      </div>
      <div className="pop-row">
        <span>الوضع</span>
        <div className="pop-group">
          <button type="button" className="seg" aria-pressed={prefs.theme === 'dark'} onClick={() => setPref({ theme: 'dark' })}><IconMoon size={14} /> ليلي</button>
          <button type="button" className="seg" aria-pressed={prefs.theme === 'light'} onClick={() => setPref({ theme: 'light' })}><IconSun size={14} /> نهاري</button>
        </div>
      </div>
      <div className="pop-row">
        <span>حجم الخط</span>
        <div className="pop-group">
          <button type="button" className="seg" onClick={() => zoom(-1)} aria-label="تصغير الخط"><IconZoomOut size={14} /></button>
          <span style={{ minWidth: '3.2em', textAlign: 'center' }}>{Math.round(prefs.scale * 100)}%</span>
          <button type="button" className="seg" onClick={() => zoom(1)} aria-label="تكبير الخط"><IconZoomIn size={14} /></button>
          <button type="button" className="seg" onClick={() => setPref({ scale: 1 })}>افتراضي</button>
        </div>
      </div>
      <div className="pop-row">
        <span>خط الشرح</span>
        <div className="pop-group">
          {Object.entries(FONTS).map(([k, f]) => (
            <button key={k} type="button" className="seg" aria-pressed={prefs.font === k} onClick={() => setPref({ font: k })}>{f.label}</button>
          ))}
        </div>
      </div>
      <div className="pop-row">
        <span>الحركة في الرسوم</span>
        <div className="pop-group">
          <button type="button" className="seg" aria-pressed={prefs.motion} onClick={() => setPref({ motion: true })}>مفعّلة</button>
          <button type="button" className="seg" aria-pressed={!prefs.motion} onClick={() => setPref({ motion: false })}>متوقفة</button>
        </div>
      </div>
      <div className="pop-row">
        <span>بياناتك</span>
        <div className="pop-group">
          <button type="button" className="seg" onClick={exportData}><IconDownload size={13} /> تصدير</button>
          <button type="button" className="seg" onClick={() => fileRef.current?.click()}><IconUpload size={13} /> استيراد</button>
        </div>
      </div>
      <input
        ref={fileRef}
        type="file"
        accept="application/json"
        hidden
        onChange={async (e) => {
          const f = e.target.files?.[0]
          if (!f) return
          try {
            await importData(f)
          } catch (err) {
            notify(err.message || 'تعذّر استيراد الملف')
          }
          e.target.value = ''
        }}
      />
      <div className="pop-row">
        <span>حذف التقدم</span>
        <button
          type="button"
          className="seg"
          onClick={() => {
            if (window.confirm('سيتم حذف التقدم والملاحظات والتظليلات من هذا المتصفح. هل أنت متأكد؟')) {
              resetAll()
              onClose?.()
            }
          }}
        >حذف الكل</button>
      </div>
      <p className="pop-note">كل شيء محفوظ في قاعدة بيانات محلية داخل المتصفح (IndexedDB) على هذا الجهاز، ويمكنك تصديره كملف واستيراده على جهاز آخر.</p>
      <div className="pop-row">
        <span>مفاتيح الذكاء الاصطناعي</span>
        <Link to="/settings" className="seg" onClick={() => onClose?.()}>افتح الإعدادات</Link>
      </div>
    </div>
  )
}

export default function Header({ onToggleSidebar }) {
  const { prefs, setPref, progress, zoom } = useStore()
  const [settingsOpen, setSettingsOpen] = useState(false)
  const ref = useRef(null)
  const total = totalLessons
  const done = Object.values(progress).filter((p) => p.status === 'done').length

  useEffect(() => {
    function onClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setSettingsOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  return (
    <header className="header">
      <button type="button" className="icon-btn menu-btn" onClick={onToggleSidebar} aria-label="القائمة">
        <IconMenu size={20} />
      </button>
      <Link to="/" className="brand">
        <BrandMark />
        <span className="brand-text">
          <span className="brand-title">ZERO TO LLM</span>
          <span className="brand-sub">من الصفر إلى نموذج ذكاء اصطناعي</span>
        </span>
      </Link>
      <div className="header-spacer" />
      <SearchBox />
      <span className="ring-wrap" title={`${done} من ${total} درس مكتمل`} style={{ display: 'inline-flex' }}>
        <Ring value={done / total} size={42} label="تقدمك في الكورس" />
      </span>
      <FontControl className="font-ctl--header" />
      <button
        type="button"
        className="icon-btn"
        onClick={() => setPref({ theme: prefs.theme === 'dark' ? 'light' : 'dark' })}
        aria-label="تبديل الوضع الليلي والنهاري"
      >
        {prefs.theme === 'dark' ? <IconSun size={18} /> : <IconMoon size={18} />}
      </button>
      <div style={{ position: 'relative' }} ref={ref}>
        <button type="button" className="icon-btn" onClick={() => setSettingsOpen((o) => !o)} aria-label="الإعدادات" aria-expanded={settingsOpen}>
          {settingsOpen ? <IconClose size={18} /> : <IconSettings size={18} />}
        </button>
        {settingsOpen ? <SettingsMenu onClose={() => setSettingsOpen(false)} /> : null}
      </div>
    </header>
  )
}
