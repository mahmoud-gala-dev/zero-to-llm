import React from 'react'

/* رسومات صغيرة تُوضع داخل الشرح نفسه، مش صورة واحدة فوق.
   كلها SVG بسيطة بلون الموضوع، وبتشتغل في الوضع الليلي والنهاري. */

const S = { width: '100%', height: 'auto', display: 'block' }

function Frame({ children, caption }) {
  return (
    <figure className="inline-art">
      <svg viewBox="0 0 320 96" role="img" aria-label={caption} style={S}>{children}</svg>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  )
}

const MOTIFS = {
  laptop: (c) => (
    <Frame caption="الفكرة على الشاشة: كود صغير، نتيجة واضحة">
      <rect x="70" y="18" width="180" height="52" rx="6" fill="none" stroke={c} strokeWidth="2" />
      <rect x="52" y="70" width="216" height="8" rx="4" fill={c} opacity=".35" />
      <path d="M86 34h60M86 44h96M86 54h44" stroke={c} strokeWidth="3" strokeLinecap="round" opacity=".8" />
      <circle cx="236" cy="34" r="5" fill={c} opacity=".6" />
    </Frame>
  ),
  brain: (c) => (
    <Frame caption="الفكرة في دماغك: ربط، مش حفظ">
      <path d="M130 24c-14 0-22 10-22 20 0 6 3 10 3 14 0 8 6 14 16 14h10V24z" fill="none" stroke={c} strokeWidth="2" />
      <path d="M190 24c14 0 22 10 22 20 0 6-3 10-3 14 0 8-6 14-16 14h-10V24z" fill="none" stroke={c} strokeWidth="2" />
      <path d="M160 24v48" stroke={c} strokeWidth="2" strokeDasharray="4 5" opacity=".7" />
      <circle cx="126" cy="44" r="3" fill={c} /><circle cx="196" cy="52" r="3" fill={c} /><circle cx="150" cy="60" r="3" fill={c} />
    </Frame>
  ),
  chart: (c) => (
    <Frame caption="الأرقام بترسم نفسها: خط واحد يقول أكتر من جدول">
      <path d="M56 14v66h212" stroke={c} strokeWidth="2" opacity=".5" />
      <polyline points="70,66 108,54 146,58 184,36 222,28 252,18" fill="none" stroke={c} strokeWidth="3" strokeLinecap="round" />
      <circle cx="146" cy="58" r="4" fill={c} /><circle cx="222" cy="28" r="4" fill={c} />
    </Frame>
  ),
  matrix: (c) => (
    <Frame caption="المصفوفة: صفوف وأعمدة، والحساب مرة واحدة">
      <rect x="96" y="22" width="60" height="52" rx="4" fill="none" stroke={c} strokeWidth="2" />
      <rect x="164" y="22" width="60" height="52" rx="4" fill="none" stroke={c} strokeWidth="2" />
      {[0, 1, 2].map((r) => [0, 1].map((k) => (
        <g key={`${r}-${k}`}>
          <rect x={106 + k * 22} y={32 + r * 14} width="14" height="9" rx="2" fill={c} opacity=".55" />
          <rect x={174 + k * 22} y={32 + r * 14} width="14" height="9" rx="2" fill={c} opacity=".3" />
        </g>
      )))}
      <path d="M158 48h4" stroke={c} strokeWidth="2" />
    </Frame>
  ),
  neuron: (c) => (
    <Frame caption="عصبون واحد: مدخلات، أوزان، ثم قرار">
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <circle cx="92" cy={30 + i * 18} r="7" fill="none" stroke={c} strokeWidth="2" opacity=".8" />
          <path d={`M99 ${30 + i * 18} L176 48`} stroke={c} strokeWidth="1.6" opacity=".5" />
        </g>
      ))}
      <circle cx="186" cy="48" r="14" fill="none" stroke={c} strokeWidth="2.4" />
      <path d="M200 48h34" stroke={c} strokeWidth="2.4" />
      <circle cx="242" cy="48" r="6" fill={c} opacity=".7" />
    </Frame>
  ),
  tokens: (c) => (
    <Frame caption="النص بيتقسم رموز، وكل رمز له رقم">
      {['ال', 'ذكا', 'ء', 'يت', 'علّم'].map((t, i) => (
        <g key={i}>
          <rect x={64 + i * 40} y="30" width="34" height="26" rx="7" fill="none" stroke={c} strokeWidth="2" opacity={0.9 - i * 0.1} />
          <text x={81 + i * 40} y="47" textAnchor="middle" fontSize="11" fill={c} fontFamily="monospace">{i}</text>
        </g>
      ))}
      <path d="M60 68h200" stroke={c} strokeWidth="1.6" strokeDasharray="4 6" opacity=".5" />
    </Frame>
  ),
  wave: (c) => (
    <Frame caption="الصوت موجة، والسبكتروجرام صورتها">
      <path d="M56 48q10-24 20 0t20 0 20-14 20 28 20-28 20 14 20 0 20 0 20 0" fill="none" stroke={c} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M56 80h208" stroke={c} strokeWidth="1.4" opacity=".4" />
    </Frame>
  ),
  robot: (c) => (
    <Frame caption="النموذج: بياخد سؤالك، ويرجّع إجابة">
      <rect x="118" y="24" width="84" height="54" rx="12" fill="none" stroke={c} strokeWidth="2" />
      <circle cx="146" cy="46" r="5" fill={c} /><circle cx="174" cy="46" r="5" fill={c} />
      <path d="M144 62h32" stroke={c} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M160 24V14" stroke={c} strokeWidth="2" /><circle cx="160" cy="11" r="3.5" fill={c} />
      <path d="M100 52h14M206 52h14" stroke={c} strokeWidth="2" opacity=".6" />
    </Frame>
  ),
  bulb: (c) => (
    <Frame caption="الفكرة: لما تلمع، اكتبها قبل ما تنساها">
      <path d="M160 18c-16 0-26 12-26 25 0 9 5 14 7 19 1 3 1 6 1 8h36c0-2 0-5 1-8 2-5 7-10 7-19 0-13-10-25-26-25z" fill="none" stroke={c} strokeWidth="2.4" />
      <path d="M148 78h24M152 86h16" stroke={c} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M160 30v22M150 38l20 8M170 38l-20 8" stroke={c} strokeWidth="1.4" opacity=".55" />
    </Frame>
  ),
  warning: (c) => (
    <Frame caption="الخطأ رسالة تشخيص، مش عقاب">
      <path d="M160 20l48 62H112z" fill="none" stroke={c} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M160 42v22" stroke={c} strokeWidth="3" strokeLinecap="round" />
      <circle cx="160" cy="72" r="2.6" fill={c} />
    </Frame>
  ),
  checklist: (c) => (
    <Frame caption="خطوات صغيرة، وشُغّل بعد كل خطوة">
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x="92" y={18 + i * 16} width="14" height="12" rx="3" fill="none" stroke={c} strokeWidth="2" />
          {i < 2 ? <path d={`M95 ${24 + i * 16}l4 4 6-7`} stroke={c} strokeWidth="2" fill="none" strokeLinecap="round" /> : null}
          <path d={`M116 ${24 + i * 16}h100`} stroke={c} strokeWidth="2.4" opacity={i < 2 ? 0.85 : 0.35} strokeLinecap="round" />
        </g>
      ))}
    </Frame>
  ),
  gears: (c) => (
    <Frame caption="أجزاء بتتحرك مع بعض: لو واحد وقف، الكل بيتأثر">
      <circle cx="132" cy="50" r="18" fill="none" stroke={c} strokeWidth="2.4" />
      <circle cx="132" cy="50" r="6" fill={c} opacity=".7" />
      <circle cx="190" cy="42" r="13" fill="none" stroke={c} strokeWidth="2.2" opacity=".85" />
      <circle cx="190" cy="42" r="4" fill={c} opacity=".5" />
      <path d="M150 50h27" stroke={c} strokeWidth="1.6" opacity=".5" />
    </Frame>
  ),
}

export const MOTIF_KEYS = Object.keys(MOTIFS)

export function InlineArt({ motif, accent = '#46d8c2', caption }) {
  const draw = MOTIFS[motif] || MOTIFS.bulb
  return draw(accent, caption)
}

// وجه صغير للحالة الشعورية عند نقاط الانتقال.
export function MoodCard({ mood = 'thinking', title, text }) {
  const faces = {
    thinking: { eyes: 'M0 0', brow: true },
    happy: { eyes: 'M0 0', brow: false },
    stuck: { eyes: 'M0 0', brow: true },
  }
  const f = faces[mood] || faces.thinking
  return (
    <div className={`mood-card mood-${mood}`}>
      <svg viewBox="0 0 64 64" width="52" height="52" aria-hidden="true">
        <circle cx="32" cy="32" r="24" fill="none" stroke="currentColor" strokeWidth="2.4" opacity=".85" />
        <circle cx="24" cy="27" r="3" fill="currentColor" />
        <circle cx="40" cy="27" r="3" fill="currentColor" />
        {mood === 'happy'
          ? <path d="M22 38q10 9 20 0" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
          : mood === 'stuck'
            ? <path d="M24 42q8-5 16 0" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
            : <path d="M25 40h14" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />}
        {f.brow ? <path d="M19 20q5-3 9 0M36 20q5-3 9 0" fill="none" stroke="currentColor" strokeWidth="2" opacity=".7" strokeLinecap="round" /> : null}
      </svg>
      <div>
        {title ? <strong>{title}</strong> : null}
        {text ? <p>{text}</p> : null}
      </div>
    </div>
  )
}
