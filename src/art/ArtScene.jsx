import React, { useId } from 'react'

/* ------------------------------------------------------------------
   Zero to LLM illustration system
   Flat vector scenes: a cast of characters, a prop library and one
   hand-built motif per phase. Every scene is composed from these parts,
   so the whole course shares one drawing language.
   ------------------------------------------------------------------ */

export const PALETTE = {
  ink: '#0a1024',
  deep: '#0d1530',
  panel: '#16204a',
  panel2: '#1d2a5c',
  cream: '#f6efe2',
  amber: '#ffb454',
  amber2: '#ff8a3d',
  teal: '#46d8c2',
  violet: '#a394ff',
  pink: '#ff7ba9',
  blue: '#7fb4ff',
  skin1: '#f3c9a8',
  skin2: '#d79a6a',
  skin3: '#a86b43',
}

const SKINS = [PALETTE.skin1, PALETTE.skin2, PALETTE.skin3]

/* ---------------- characters ---------------- */
function Character({ pose = 'stand', x = 0, y = 0, s = 1, skin = PALETTE.skin1, shirt = PALETTE.amber, hair = '#2a2233', flip = false, animate = true }) {
  const eyes = (
    <g className={animate ? 'anim-blink' : ''}>
      <circle cx="96" cy="74" r="3.4" fill="#2a2233" />
      <circle cx="116" cy="74" r="3.4" fill="#2a2233" />
    </g>
  )
  const head = (
    <g>
      <path d="M84 62c0-16 8-28 22-28s22 12 22 28-8 26-22 26-22-10-22-26z" fill={skin} />
      <path d="M82 60c0-18 10-31 24-31s24 13 24 31c0 3-2 4-3 2-3-9-10-13-21-13s-18 4-21 13c-1 2-3 1-3-2z" fill={hair} />
      {eyes}
      <path d="M99 84q7 5 14 0" stroke="#2a2233" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <circle cx="82" cy="80" r="4" fill={PALETTE.pink} opacity=".35" />
      <circle cx="130" cy="80" r="4" fill={PALETTE.pink} opacity=".35" />
    </g>
  )
  const bodies = {
    stand: (
      <g>
        <path d="M78 150c0-24 12-38 28-38s28 14 28 38v34H78z" fill={shirt} />
        <path d="M84 182v46" stroke={PALETTE.panel2} strokeWidth="12" strokeLinecap="round" />
        <path d="M128 182v46" stroke={PALETTE.panel2} strokeWidth="12" strokeLinecap="round" />
        <path d="M86 148c-12 6-18 18-20 32" stroke={shirt} strokeWidth="11" strokeLinecap="round" fill="none" />
        <path d="M126 148c12 6 18 18 20 32" stroke={shirt} strokeWidth="11" strokeLinecap="round" fill="none" />
      </g>
    ),
    wave: (
      <g>
        <path d="M78 150c0-24 12-38 28-38s28 14 28 38v34H78z" fill={shirt} />
        <path d="M84 182v46" stroke={PALETTE.panel2} strokeWidth="12" strokeLinecap="round" />
        <path d="M128 182v46" stroke={PALETTE.panel2} strokeWidth="12" strokeLinecap="round" />
        <path d="M86 150c-14 2-22-6-24-18" stroke={shirt} strokeWidth="11" strokeLinecap="round" fill="none" />
        <g className={animate ? 'anim-swing' : ''} style={{ transformOrigin: '128px 148px' }}>
          <path d="M126 148c14-4 20-18 18-34" stroke={shirt} strokeWidth="11" strokeLinecap="round" fill="none" />
          <circle cx="144" cy="110" r="7" fill={skin} />
        </g>
      </g>
    ),
    point: (
      <g>
        <path d="M78 150c0-24 12-38 28-38s28 14 28 38v34H78z" fill={shirt} />
        <path d="M84 182v46" stroke={PALETTE.panel2} strokeWidth="12" strokeLinecap="round" />
        <path d="M128 182v46" stroke={PALETTE.panel2} strokeWidth="12" strokeLinecap="round" />
        <path d="M86 152c-14 4-20 16-22 28" stroke={shirt} strokeWidth="11" strokeLinecap="round" fill="none" />
        <path d="M126 150c16-2 26-8 34-16" stroke={shirt} strokeWidth="11" strokeLinecap="round" fill="none" />
        <circle cx="164" cy="130" r="7" fill={skin} />
      </g>
    ),
    sit: (
      <g>
        <path d="M78 150c0-24 12-38 28-38s28 14 28 38v30H78z" fill={shirt} />
        <path d="M80 178h30v42" stroke={PALETTE.panel2} strokeWidth="12" strokeLinecap="round" fill="none" />
        <path d="M130 178h-24v42" stroke={PALETTE.panel2} strokeWidth="12" strokeLinecap="round" fill="none" />
        <path d="M86 152c-12 8-16 22-14 36" stroke={shirt} strokeWidth="11" strokeLinecap="round" fill="none" />
        <path d="M126 152c12 8 16 22 14 36" stroke={shirt} strokeWidth="11" strokeLinecap="round" fill="none" />
      </g>
    ),
    cheer: (
      <g>
        <path d="M78 150c0-24 12-38 28-38s28 14 28 38v34H78z" fill={shirt} />
        <path d="M84 182v46" stroke={PALETTE.panel2} strokeWidth="12" strokeLinecap="round" />
        <path d="M128 182v46" stroke={PALETTE.panel2} strokeWidth="12" strokeLinecap="round" />
        <path d="M86 150c-14-6-18-22-14-38" stroke={shirt} strokeWidth="11" strokeLinecap="round" fill="none" />
        <path d="M126 150c14-6 18-22 14-38" stroke={shirt} strokeWidth="11" strokeLinecap="round" fill="none" />
        <circle cx="72" cy="108" r="7" fill={skin} />
        <circle cx="140" cy="108" r="7" fill={skin} />
      </g>
    ),
    think: (
      <g>
        <path d="M78 150c0-24 12-38 28-38s28 14 28 38v34H78z" fill={shirt} />
        <path d="M84 182v46" stroke={PALETTE.panel2} strokeWidth="12" strokeLinecap="round" />
        <path d="M128 182v46" stroke={PALETTE.panel2} strokeWidth="12" strokeLinecap="round" />
        <path d="M86 152c-12 10-14 26-8 40" stroke={shirt} strokeWidth="11" strokeLinecap="round" fill="none" />
        <path d="M126 150c10-6 14-16 12-24" stroke={shirt} strokeWidth="11" strokeLinecap="round" fill="none" />
        <circle cx="138" cy="120" r="7" fill={skin} />
      </g>
    ),
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (flip ? -1 : 1)} ${s})`} className={animate ? 'anim-bob' : ''}>
      {bodies[pose] || bodies.stand}
      {head}
    </g>
  )
}

/* ---------------- props ---------------- */
const PROPS = {
  laptop: (k) => (
    <g key={k}>
      <path d="M0 26h58l6 8H-6z" fill={PALETTE.panel2} />
      <rect x="4" y="-14" width="50" height="40" rx="5" fill={PALETTE.ink} stroke={PALETTE.blue} strokeWidth="2" />
      <rect x="10" y="-8" width="26" height="3" rx="1.5" fill={PALETTE.teal} />
      <rect x="10" y="-1" width="34" height="3" rx="1.5" fill={PALETTE.violet} opacity=".8" />
      <rect x="10" y="6" width="18" height="3" rx="1.5" fill={PALETTE.amber} />
    </g>
  ),
  book: (k) => (
    <g key={k}>
      <rect x="-16" y="-22" width="34" height="44" rx="4" fill={PALETTE.cream} />
      <rect x="-16" y="-22" width="9" height="44" rx="3" fill={PALETTE.pink} />
      <path d="M-2 -12h14M-2 -4h14M-2 4h9" stroke={PALETTE.panel2} strokeWidth="2" strokeLinecap="round" opacity=".5" />
    </g>
  ),
  coffee: (k) => (
    <g key={k}>
      <path d="M-12 -6h22l-3 24h-16z" fill={PALETTE.cream} />
      <path d="M10 -2c7 0 7 12 0 12" stroke={PALETTE.cream} strokeWidth="3" fill="none" />
      <path d="M-6 -12c3-5-3-8 0-12M2 -12c3-5-3-8 0-12" stroke={PALETTE.cream} strokeWidth="2" fill="none" opacity=".5" strokeLinecap="round" />
    </g>
  ),
  bulb: (k) => (
    <g key={k} className="anim-pulse">
      <circle cx="0" cy="0" r="15" fill={PALETTE.amber} opacity=".9" />
      <path d="M-6 14h12l-2 8h-8z" fill={PALETTE.cream} />
      <path d="M0 -22v-8M22 0h8M-22 0h-8M15 -15l6-6M-15 -15l-6-6" stroke={PALETTE.amber} strokeWidth="2.5" strokeLinecap="round" opacity=".7" />
    </g>
  ),
  gear: (k) => (
    <g key={k} className="anim-swing" style={{ transformOrigin: 'center' }}>
      <circle cx="0" cy="0" r="13" fill="none" stroke={PALETTE.teal} strokeWidth="6" strokeDasharray="6 5" />
      <circle cx="0" cy="0" r="4" fill={PALETTE.teal} />
    </g>
  ),
  chip: (k) => (
    <g key={k}>
      <rect x="-14" y="-14" width="28" height="28" rx="5" fill={PALETTE.panel2} stroke={PALETTE.violet} strokeWidth="2" />
      <path d="M-6 -14v-7M0 -14v-7M6 -14v-7M-6 14v7M0 14v7M6 14v7M-14 -6h-7M-14 0h-7M-14 6h-7M14 -6h7M14 0h7M14 6h7" stroke={PALETTE.violet} strokeWidth="2" strokeLinecap="round" />
      <rect x="-5" y="-5" width="10" height="10" rx="2" fill={PALETTE.violet} opacity=".7" />
    </g>
  ),
  star: (k) => (
    <g key={k} className="anim-float">
      <path d="M0 -12 3.5 -3.5 12 0 3.5 3.5 0 12 -3.5 3.5 -12 0 -3.5 -3.5z" fill={PALETTE.amber} />
    </g>
  ),
  cloud: (k) => (
    <g key={k}>
      <path d="M-22 6c-8 0-12-6-12-11s5-10 11-10c2-8 9-13 17-13 9 0 15 6 17 13 7 0 12 4 12 10s-5 11-12 11z" fill={PALETTE.panel2} stroke={PALETTE.blue} strokeWidth="2" />
    </g>
  ),
  mic: (k) => (
    <g key={k}>
      <rect x="-7" y="-24" width="14" height="26" rx="7" fill={PALETTE.pink} />
      <path d="M-13 -4c0 8 6 13 13 13s13-5 13-13" stroke={PALETTE.cream} strokeWidth="3" fill="none" />
      <path d="M0 9v10M-8 19h16" stroke={PALETTE.cream} strokeWidth="3" strokeLinecap="round" />
    </g>
  ),
  speaker: (k) => (
    <g key={k}>
      <path d="M-16 -8h8l12-10v36l-12-10h-8z" fill={PALETTE.teal} />
      <path d="M10 -6c5 3 5 12 0 15M16 -12c9 6 9 22 0 28" stroke={PALETTE.teal} strokeWidth="2.5" fill="none" strokeLinecap="round" opacity=".75" />
    </g>
  ),
  target: (k) => (
    <g key={k}>
      <circle cx="0" cy="0" r="16" fill="none" stroke={PALETTE.pink} strokeWidth="2.5" />
      <circle cx="0" cy="0" r="9" fill="none" stroke={PALETTE.pink} strokeWidth="2.5" opacity=".7" />
      <circle cx="0" cy="0" r="3" fill={PALETTE.pink} />
    </g>
  ),
  folder: (k) => (
    <g key={k}>
      <path d="M-20 -12h14l4 5h22v22h-40z" fill={PALETTE.amber} opacity=".85" />
    </g>
  ),
  key: (k) => (
    <g key={k}>
      <circle cx="-8" cy="0" r="8" fill="none" stroke={PALETTE.amber} strokeWidth="3" />
      <path d="M0 0h20M12 0v6M18 0v6" stroke={PALETTE.amber} strokeWidth="3" strokeLinecap="round" />
    </g>
  ),
  bracket: (k) => (
    <g key={k}>
      <path d="M-10 -18c-8 0-10 4-10 10v16c0 6 2 10 10 10M10 -18c8 0 10 4 10 10v16c0 6-2 10-10 10" stroke={PALETTE.violet} strokeWidth="3" fill="none" strokeLinecap="round" />
    </g>
  ),
  sparkle: (k) => (
    <g key={k} className="anim-pulse">
      <path d="M0 -10 2.6 -2.6 10 0 2.6 2.6 0 10 -2.6 2.6 -10 0 -2.6 -2.6z" fill={PALETTE.cream} opacity=".9" />
    </g>
  ),
  brain: (k) => (
    <g key={k}>
      <path d="M-16 -6c-6-6 0-14 7-12 2-8 14-8 16 0 8-3 14 6 8 11 5 6-2 14-8 11-3 7-14 7-16 0-7 2-13-6-7-10z" fill={PALETTE.violet} opacity=".85" />
      <path d="M-8 -6c4-2 8 2 6 6M4 -10c-2 4 2 8 6 6" stroke={PALETTE.cream} strokeWidth="2" fill="none" opacity=".6" />
    </g>
  ),
  clock: (k) => (
    <g key={k}>
      <circle cx="0" cy="0" r="14" fill={PALETTE.panel2} stroke={PALETTE.cream} strokeWidth="2" />
      <path d="M0 -7v7l6 4" stroke={PALETTE.cream} strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </g>
  ),
  note: (k) => (
    <g key={k}>
      <rect x="-14" y="-16" width="28" height="32" rx="4" fill={PALETTE.cream} />
      <path d="M-8 -8h16M-8 0h16M-8 8h10" stroke={PALETTE.panel2} strokeWidth="2" strokeLinecap="round" opacity=".5" />
    </g>
  ),
  cursor: (k) => (
    <g key={k}>
      <path d="M0 0 14 6 7 8 5 16z" fill={PALETTE.cream} stroke={PALETTE.panel2} strokeWidth="1.5" />
    </g>
  ),
  arrow: (k) => (
    <g key={k}>
      <path d="M-18 0h30M6 -7l8 7-8 7" stroke={PALETTE.amber} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  ),
}

/* ---------------- motifs, one per phase ---------------- */
function TerminalWindow({ x, y, s = 1, lines = 5 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="0" y="0" width="220" height="140" rx="12" fill={PALETTE.ink} stroke={PALETTE.blue} strokeWidth="2" opacity=".98" />
      <path d="M0 24h220" stroke={PALETTE.blue} strokeWidth="1.5" opacity=".5" />
      <circle cx="18" cy="13" r="4" fill={PALETTE.pink} />
      <circle cx="33" cy="13" r="4" fill={PALETTE.amber} />
      <circle cx="48" cy="13" r="4" fill={PALETTE.teal} />
      {Array.from({ length: lines }).map((_, i) => (
        <g key={i} transform={`translate(18 ${40 + i * 19})`}>
          <rect width={i % 3 === 0 ? 44 : 26} height="5" rx="2.5" fill={i % 2 ? PALETTE.teal : PALETTE.violet} opacity=".85" />
          <rect x={i % 3 === 0 ? 52 : 34} width={60 - (i % 4) * 8} height="5" rx="2.5" fill={PALETTE.cream} opacity=".35" />
          <rect x={i % 3 === 0 ? 120 : 102} width={30 + (i % 3) * 10} height="5" rx="2.5" fill={PALETTE.amber} opacity=".7" />
        </g>
      ))}
      <rect x="18" y="128" width="7" height="7" fill={PALETTE.amber} className="anim-pulse" />
    </g>
  )
}

function Snake({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} className="anim-bob">
      <path d="M0 60c30 0 30-26 60-26s30 30 60 30 34-22 58-16" stroke={PALETTE.teal} strokeWidth="16" fill="none" strokeLinecap="round" />
      <path d="M0 60c30 0 30-26 60-26s30 30 60 30 34-22 58-16" stroke={PALETTE.cream} strokeWidth="3" fill="none" strokeDasharray="6 12" opacity=".5" strokeLinecap="round" />
      <circle cx="182" cy="44" r="17" fill={PALETTE.teal} />
      <circle cx="188" cy="39" r="3" fill={PALETTE.ink} />
      <path d="M196 52c6 4 10 2 12-2" stroke={PALETTE.pink} strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </g>
  )
}

function BarChart({ x, y, s = 1 }) {
  const bars = [36, 58, 30, 74, 52, 88]
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-10" y="-12" width="180" height="140" rx="12" fill={PALETTE.panel} stroke={PALETTE.blue} strokeWidth="1.6" opacity=".9" />
      {bars.map((h, i) => (
        <rect key={i} x={12 + i * 26} y={112 - h} width="16" height={h} rx="5" fill={i === 5 ? PALETTE.amber : PALETTE.teal} opacity={0.55 + i * 0.07} />
      ))}
      <path d="M8 112h156" stroke={PALETTE.cream} strokeWidth="2" opacity=".4" />
      <path d="M14 84 40 62 66 74 92 40 118 54 144 22" stroke={PALETTE.pink} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}

function Axes({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-14" y="-16" width="210" height="150" rx="12" fill={PALETTE.panel} stroke={PALETTE.violet} strokeWidth="1.6" opacity=".85" />
      <path d="M10 112V10M10 112h170" stroke={PALETTE.cream} strokeWidth="2" opacity=".5" />
      <path d="M10 104c30-4 46-40 78-44 34-4 52 22 92 14" stroke={PALETTE.amber} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <path d="M10 112 120 26" stroke={PALETTE.teal} strokeWidth="2" strokeDasharray="5 6" opacity=".8" />
      {[26, 58, 90, 122].map((cx, i) => (
        <circle key={i} cx={cx} cy={112 - [10, 34, 22, 52][i]} r="4.5" fill={PALETTE.pink} />
      ))}
    </g>
  )
}

function Scatter({ x, y, s = 1 }) {
  const pts = [[24, 96], [44, 84], [62, 88], [80, 66], [98, 58], [116, 46], [134, 40], [152, 26], [58, 60], [110, 74]]
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-10" y="-12" width="190" height="130" rx="12" fill={PALETTE.panel} stroke={PALETTE.teal} strokeWidth="1.6" opacity=".85" />
      <path d="M8 104h162M8 104V8" stroke={PALETTE.cream} strokeWidth="1.8" opacity=".35" />
      {pts.map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="4.5" fill={i % 3 ? PALETTE.blue : PALETTE.amber} opacity=".9" />
      ))}
      <path d="M14 100 164 22" stroke={PALETTE.pink} strokeWidth="3" strokeLinecap="round" />
    </g>
  )
}

function TensorStack({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${i * 16} ${-i * 16})`}>
          <path d="M0 0 60 -22 120 0 60 24z" fill={i === 2 ? PALETTE.violet : PALETTE.panel2} opacity={0.9 - i * 0.12} stroke={PALETTE.violet} strokeWidth="1.6" />
          <path d="M0 0v34l60 24V24z" fill={PALETTE.panel} stroke={PALETTE.violet} strokeWidth="1.6" opacity=".9" />
          <path d="M120 0v34L60 58V24z" fill={PALETTE.panel2} stroke={PALETTE.violet} strokeWidth="1.6" opacity=".8" />
        </g>
      ))}
      <path d="M14 -6h26M14 4h18M14 14h26" stroke={PALETTE.teal} strokeWidth="2" opacity=".8" strokeLinecap="round" />
    </g>
  )
}

function Tokens({ x, y, s = 1 }) {
  const words = ['ال', 'ذكاء', 'ال', 'اصطناعي', 'يتعلم']
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {words.map((w, i) => (
        <g key={i} transform={`translate(${i * 62} ${i % 2 ? 8 : 0})`}>
          <rect width="54" height="30" rx="9" fill={i % 2 ? PALETTE.violet : PALETTE.teal} opacity=".22" stroke={i % 2 ? PALETTE.violet : PALETTE.teal} strokeWidth="1.6" />
          <text x="27" y="21" textAnchor="middle" fontSize="13" fill={PALETTE.cream} fontFamily="Tajawal, sans-serif">{w}</text>
          <text x="27" y="48" textAnchor="middle" fontSize="11" fill={PALETTE.amber} fontFamily="JetBrains Mono, monospace">{100 + i * 37}</text>
        </g>
      ))}
      <path d="M0 64h300" stroke={PALETTE.cream} strokeWidth="1.4" opacity=".25" strokeDasharray="4 6" />
    </g>
  )
}

function TransformerStack({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(0 ${i * 46})`}>
          <rect width="150" height="36" rx="10" fill={PALETTE.panel2} stroke={i === 1 ? PALETTE.amber : PALETTE.violet} strokeWidth="1.8" />
          <rect x="12" y="13" width="46" height="10" rx="5" fill={i === 1 ? PALETTE.amber : PALETTE.violet} opacity=".75" />
          <rect x="66" y="13" width="30" height="10" rx="5" fill={PALETTE.teal} opacity=".6" />
          <rect x="104" y="13" width="34" height="10" rx="5" fill={PALETTE.cream} opacity=".25" />
        </g>
      ))}
      <path d="M170 18c22 0 22 46 0 46s-22 46 0 46" stroke={PALETTE.teal} strokeWidth="2.5" fill="none" strokeDasharray="5 6" className="anim-flow" />
      <path d="M-22 18c-22 0-22 46 0 46s22 46 0 46" stroke={PALETTE.pink} strokeWidth="2.5" fill="none" strokeDasharray="5 6" className="anim-flow" />
    </g>
  )
}

function Shelf({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="0" y="0" width="170" height="120" rx="10" fill={PALETTE.panel} stroke={PALETTE.amber} strokeWidth="1.6" opacity=".85" />
      <path d="M0 40h170M0 80h170" stroke={PALETTE.amber} strokeWidth="1.4" opacity=".35" />
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3, 4].map((c) => (
          <rect key={`${r}-${c}`} x={12 + c * 30} y={12 + r * 40} width="16" height="24" rx="3" fill={[PALETTE.teal, PALETTE.pink, PALETTE.violet, PALETTE.amber, PALETTE.blue][(r + c) % 5]} opacity=".75" />
        ))
      )}
    </g>
  )
}

function Waveform({ x, y, s = 1 }) {
  const hs = [10, 22, 38, 26, 50, 34, 62, 40, 24, 46, 30, 16, 36, 22, 12]
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {hs.map((h, i) => (
        <rect key={i} x={i * 16} y={-h / 2} width="7" height={h} rx="3.5" fill={i % 2 ? PALETTE.teal : PALETTE.pink} opacity=".85" className="anim-pulse" style={{ animationDelay: `${i * 0.12}s` }} />
      ))}
    </g>
  )
}

function Rocket({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} className="anim-float">
      <path d="M0 -60c16 18 24 40 24 60 0 14-8 24-24 24s-24-10-24-24c0-20 8-42 24-60z" fill={PALETTE.cream} />
      <circle cx="0" cy="-14" r="9" fill={PALETTE.panel2} stroke={PALETTE.teal} strokeWidth="3" />
      <path d="M-24 6c-12 4-18 14-18 26 10-2 18-8 22-16zM24 6c12 4 18 14 18 26-10-2-18-8-22-16z" fill={PALETTE.pink} />
      <path d="M-10 24c0 14 4 22 10 30 6-8 10-16 10-30z" fill={PALETTE.amber} className="anim-pulse" />
    </g>
  )
}

function ChatWindow({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect width="190" height="118" rx="14" fill={PALETTE.ink} stroke={PALETTE.teal} strokeWidth="2" opacity=".95" />
      <rect x="14" y="14" width="96" height="20" rx="10" fill={PALETTE.panel2} />
      <rect x="66" y="44" width="110" height="20" rx="10" fill={PALETTE.teal} opacity=".55" />
      <rect x="14" y="74" width="70" height="20" rx="10" fill={PALETTE.panel2} />
      <circle cx="166" cy="100" r="7" fill={PALETTE.amber} className="anim-pulse" />
    </g>
  )
}

const MOTIFS = {
  python: ({ x, y }) => (
    <g transform={`translate(${x} ${y})`}>
      <TerminalWindow x={0} y={-40} s={1} lines={5} />
      <Snake x={-30} y={110} s={0.95} />
    </g>
  ),
  data: ({ x, y }) => (
    <g transform={`translate(${x} ${y})`}>
      <BarChart x={0} y={-40} s={1} />
      <g transform="translate(190 40)">
        <rect width="96" height="90" rx="10" fill={PALETTE.panel} stroke={PALETTE.teal} strokeWidth="1.6" opacity=".8" />
        {[0, 1, 2, 3].map((r) => (
          <g key={r}>
            <rect x="10" y={12 + r * 19} width="20" height="7" rx="3" fill={PALETTE.amber} opacity=".7" />
            <rect x="36" y={12 + r * 19} width="46" height="7" rx="3" fill={PALETTE.cream} opacity=".25" />
          </g>
        ))}
      </g>
    </g>
  ),
  math: ({ x, y }) => (
    <g transform={`translate(${x} ${y})`}>
      <Axes x={0} y={-50} s={1.05} />
      <g transform="translate(190 60)">
        <rect width="110" height="34" rx="9" fill={PALETTE.panel2} stroke={PALETTE.amber} strokeWidth="1.5" />
        <text x="55" y="23" textAnchor="middle" fontSize="15" fill={PALETTE.amber} fontFamily="JetBrains Mono, monospace">y = wx + b</text>
      </g>
    </g>
  ),
  ml: ({ x, y }) => (
    <g transform={`translate(${x} ${y})`}>
      <Scatter x={0} y={-40} s={1.05} />
      <g transform="translate(200 50)">
        <path d="M0 60c8-30 22-48 46-56" stroke={PALETTE.amber} strokeWidth="3" fill="none" />
        <circle cx="46" cy="4" r="6" fill={PALETTE.pink} />
      </g>
    </g>
  ),
  torch: ({ x, y }) => (
    <g transform={`translate(${x} ${y})`}>
      <TensorStack x={10} y={10} s={0.95} />
      <g transform="translate(210 90)">
        <path d="M0 0c-10-14 2-26 12-30-2 10 6 12 6 20 0 10-8 16-18 10z" fill={PALETTE.amber} className="anim-pulse" />
      </g>
    </g>
  ),
  nlp: ({ x, y }) => (
    <g transform={`translate(${x} ${y})`}>
      <Tokens x={0} y={-20} s={1} />
      <g transform="translate(20 60)">
        <rect width="120" height="46" rx="12" fill={PALETTE.panel} stroke={PALETTE.blue} strokeWidth="1.6" />
        <path d="M22 46 30 60 40 46z" fill={PALETTE.panel} stroke={PALETTE.blue} strokeWidth="1.6" />
        <text x="60" y="30" textAnchor="middle" fontSize="14" fill={PALETTE.cream} fontFamily="Tajawal, sans-serif">كيف تفهم الآلة الكلام؟</text>
      </g>
    </g>
  ),
  transformer: ({ x, y }) => (
    <g transform={`translate(${x} ${y})`}>
      <TransformerStack x={40} y={-30} s={1} />
      <g transform="translate(-30 20)">
        <rect width="46" height="24" rx="7" fill={PALETTE.teal} opacity=".2" stroke={PALETTE.teal} strokeWidth="1.5" />
        <text x="23" y="17" textAnchor="middle" fontSize="11" fill={PALETTE.teal} fontFamily="JetBrains Mono, monospace">Q</text>
        <rect y="34" width="46" height="24" rx="7" fill={PALETTE.amber} opacity=".2" stroke={PALETTE.amber} strokeWidth="1.5" />
        <text x="23" y="51" textAnchor="middle" fontSize="11" fill={PALETTE.amber} fontFamily="JetBrains Mono, monospace">K</text>
        <rect y="68" width="46" height="24" rx="7" fill={PALETTE.violet} opacity=".2" stroke={PALETTE.violet} strokeWidth="1.5" />
        <text x="23" y="85" textAnchor="middle" fontSize="11" fill={PALETTE.violet} fontFamily="JetBrains Mono, monospace">V</text>
      </g>
    </g>
  ),
  custom: ({ x, y }) => (
    <g transform={`translate(${x} ${y})`}>
      <Shelf x={0} y={-50} s={0.95} />
      <g transform="translate(196 30)">
        <circle cx="26" cy="26" r="20" fill="none" stroke={PALETTE.teal} strokeWidth="4" />
        <path d="M41 41 60 60" stroke={PALETTE.teal} strokeWidth="6" strokeLinecap="round" />
      </g>
    </g>
  ),
  voice: ({ x, y }) => (
    <g transform={`translate(${x} ${y})`}>
      <Waveform x={0} y={10} s={1.15} />
      <g transform="translate(40 70)">
        <rect width="180" height="54" rx="12" fill={PALETTE.panel} stroke={PALETTE.pink} strokeWidth="1.6" opacity=".9" />
        <text x="90" y="34" textAnchor="middle" fontSize="14" fill={PALETTE.cream} fontFamily="Tajawal, sans-serif">اسمع ← افهم ← رد</text>
      </g>
    </g>
  ),
  rocket: ({ x, y }) => (
    <g transform={`translate(${x} ${y})`}>
      <Rocket x={40} y={30} s={1} />
      <g transform="translate(150 20)"><ChatWindow x={0} y={0} s={0.9} /></g>
    </g>
  ),
  home: ({ x, y }) => (
    <g transform={`translate(${x} ${y})`}>
      <TerminalWindow x={-20} y={-60} s={0.85} lines={4} />
      <g transform="translate(190 -30)"><BarChart x={0} y={0} s={0.72} /></g>
      <g transform="translate(20 80)"><Waveform x={0} y={0} s={0.7} /></g>
    </g>
  ),
}

const CHIP_STYLES = { amber: PALETTE.amber, teal: PALETTE.teal, violet: PALETTE.violet, pink: PALETTE.pink }

function Chip({ t, x, y, tone = 'amber', mono = false }) {
  const c = CHIP_STYLES[tone] || PALETTE.amber
  const w = Math.max(52, t.length * (mono ? 7.4 : 8.6) + 22)
  return (
    <g transform={`translate(${x} ${y})`} className="anim-float" style={{ animationDelay: `${(x % 7) * 0.25}s` }}>
      <rect width={w} height="26" rx="8" fill={PALETTE.ink} opacity=".82" stroke={c} strokeWidth="1.4" />
      <text x={w / 2} y="18" textAnchor="middle" fontSize="11.5" fill={c} fontFamily={mono ? 'JetBrains Mono, monospace' : 'Tajawal, sans-serif'}>{t}</text>
    </g>
  )
}

const SKY = {
  night: ['#080d1c', '#131c3d'],
  dusk: ['#10112b', '#2a1c46'],
  dawn: ['#141a3a', '#3a2244'],
  sea: ['#07131f', '#123049'],
}

export function ArtScene({ scene, className = '', title }) {
  const uid = useId().replace(/[:]/g, '')
  const s = {
    motif: 'home',
    chars: [],
    props: [],
    chips: [],
    bg: 'night',
    accent: PALETTE.amber,
    ground: true,
    ...scene,
  }
  const [skyA, skyB] = SKY[s.bg] || SKY.night
  const Motif = MOTIFS[s.motif] || MOTIFS.home
  return (
    <svg viewBox="0 0 800 460" className={`art-scene ${className}`} role="img" aria-label={title || 'رسم توضيحي للدرس'} preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id={`sky-${uid}`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor={skyA} />
          <stop offset="100%" stopColor={skyB} />
        </linearGradient>
        <radialGradient id={`glow-${uid}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor={s.accent} stopOpacity="0.42" />
          <stop offset="100%" stopColor={s.accent} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`floor-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={PALETTE.panel} stopOpacity="0.55" />
          <stop offset="100%" stopColor={PALETTE.ink} stopOpacity="0.1" />
        </linearGradient>
      </defs>

      <rect width="800" height="460" fill={`url(#sky-${uid})`} />
      <ellipse cx="560" cy="120" rx="330" ry="240" fill={`url(#glow-${uid})`} />

      {/* stars */}
      {[[70, 60], [140, 100], [210, 44], [300, 76], [420, 40], [500, 92], [610, 58], [700, 110], [740, 42], [370, 120], [90, 150], [660, 160]].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={i % 3 === 0 ? 2.2 : 1.4} fill={PALETTE.cream} opacity={0.35 + (i % 4) * 0.12} className={i % 4 === 0 ? 'anim-pulse' : ''} />
      ))}

      {/* horizon */}
      <path d="M0 360c120-18 220 8 330-6s250-26 470-4v110H0z" fill={`url(#floor-${uid})`} />
      <path d="M0 360c120-18 220 8 330-6s250-26 470-4" stroke={s.accent} strokeWidth="1.6" opacity=".28" fill="none" />

      {/* motif */}
      <g transform="translate(430 210)" opacity="0.98">
        <Motif x={0} y={0} />
      </g>

      {/* props */}
      {s.props.map((p, i) => {
        const draw = PROPS[p.p]
        if (!draw) return null
        return (
          <g key={`${p.p}-${i}`} transform={`translate(${p.x} ${p.y}) scale(${p.s || 1})`}>
            {draw(`prop-${i}`)}
          </g>
        )
      })}

      {/* characters */}
      {s.chars.map((c, i) => (
        <Character key={i} {...c} animate={c.animate !== false} />
      ))}

      {/* floating labels */}
      {s.chips.map((c, i) => (
        <Chip key={i} {...c} />
      ))}
    </svg>
  )
}

export function ArtFrame({ scene, caption, className = '', title }) {
  return (
    <div className={`art-frame ${className}`}>
      <ArtScene scene={scene} title={title} />
      {caption ? <div className="art-caption">{caption}</div> : null}
    </div>
  )
}

export default ArtScene
