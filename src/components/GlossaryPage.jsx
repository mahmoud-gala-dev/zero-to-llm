import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { phases, totalLessons } from '../content/index.js'
import { searchTerms } from '../lib/glossary.js'
import { IconSearch, IconLayers } from '../art/icons.jsx'

export default function GlossaryPage() {
  const [q, setQ] = useState('')
  const terms = useMemo(() => searchTerms(q), [q])
  const byPhase = useMemo(() => {
    const map = new Map()
    for (const t of terms) {
      if (!map.has(t.phaseNum)) map.set(t.phaseNum, [])
      map.get(t.phaseNum).push(t)
    }
    return [...map.entries()].sort((a, b) => a[0] - b[0])
  }, [terms])
  const total = phases.reduce((n, p) => n + p.lessons.reduce((m, l) => m + (l.terms?.length || 0), 0), 0)

  return (
    <div className="wrap">
      <div className="section-eyebrow">فهرس المصطلحات</div>
      <h1 style={{ fontFamily: 'var(--font-head)' }}>كل مصطلحات الكورس في صفحة واحدة</h1>
      <p className="lead" style={{ color: 'var(--ink-2)' }}>
        {total} مصطلحًا من {totalLessons} درسًا. اكتب أي كلمة عربية أو إنجليزية، والنتيجة بتوديك على الدرس اللي يشرحها.
      </p>

      <div className="search-box" style={{ maxWidth: 420, margin: '1rem 0 1.4rem' }}>
        <IconSearch size={16} />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="ابحث عن مصطلح… مثل: مصفوفة، Attention، gradient"
          aria-label="ابحث في المصطلحات"
        />
      </div>

      {byPhase.length ? byPhase.map(([num, list]) => (
        <section key={num} className="block">
          <div className="block-title">
            <span className="bt-ico"><IconLayers size={16} /></span>
            <h2>المرحلة {num}: {list[0].phaseTitle}</h2>
          </div>
          <div className="terms">
            {list.map((t, i) => (
              <Link to={`/lesson/${t.num}`} className="term-row" key={`${t.num}-${i}`} style={{ textDecoration: 'none' }}>
                <div>
                  <span className="t-ar">{t.ar}</span>
                  <span className="t-en">{t.en}</span>
                </div>
                <div className="t-def">{t.def}</div>
                <div className="t-def" style={{ fontSize: '.72rem', opacity: 0.8 }}>الدرس {t.num}: {t.lessonTitle}</div>
              </Link>
            ))}
          </div>
        </section>
      )) : <p style={{ color: 'var(--ink-2)' }}>مفيش مصطلح بالكلمة دي. جرّب كلمة أقصر.</p>}
    </div>
  )
}
