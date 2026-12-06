import React from 'react'
import { useStore } from '../lib/store.jsx'

// التحكم في حجم الخط: أزرار واضحة مع النسبة الحالية.
// نفس المكوّن يظهر في الهيدر (سطح المكتب) وفي الشريط السفلي (الموبايل).
export function FontControl({ compact = false, className = '' }) {
  const { prefs, zoom, setPref } = useStore()
  const pct = Math.round(prefs.scale * 100)
  return (
    <div className={`font-ctl ${compact ? 'font-ctl--compact' : ''} ${className}`} role="group" aria-label="حجم الخط">
      {compact ? null : <span className="fc-label">حجم الخط</span>}
      <button type="button" className="fc-btn" onClick={() => zoom(-1)} aria-label="تصغير الخط" title="تصغير الخط">−</button>
      <span className="fc-val" aria-live="polite" title="حجم الخط الحالي">{pct}%</span>
      <button type="button" className="fc-btn" onClick={() => zoom(1)} aria-label="تكبير الخط" title="تكبير الخط">+</button>
      {compact ? null : (
        <button
          type="button"
          className="fc-reset"
          onClick={() => setPref({ scale: 1 })}
          disabled={pct === 100}
          aria-label="إرجاع حجم الخط للافتراضي"
          title="إرجاع للافتراضي"
        >
          افتراضي
        </button>
      )}
    </div>
  )
}

// شريط سفلي ثابت يظهر على الشاشات الصغيرة، عشان التحكم يبقى ظاهر ومش مخفي.
export function FontBar() {
  return (
    <div className="font-bar" role="region" aria-label="التحكم في حجم الخط">
      <span className="fb-label">حجم الخط</span>
      <FontControl compact />
    </div>
  )
}
