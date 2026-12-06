import React from 'react'

// أشكال توضيحية للدليل. دي رسومات مش صور حقيقية، وكل رقم بيرجع لخطوة في الشرح.
function Frame({ children, caption }) {
  return (
    <figure className="guide-fig">
      <div className="gf-canvas">{children}</div>
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

function Badge({ x, y, n }) {
  return (
    <g>
      <circle cx={x} cy={y} r="11" fill="#ffb454" />
      <text x={x} y={y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="#1a1205">{n}</text>
    </g>
  )
}

export function GroqKeysFigure() {
  return (
    <Frame caption="شكل ١ — رسم توضيحي لصفحة مفاتيح Groq: (١) API Keys من القائمة الجانبية، (٢) زرار Create API Key، (٣) اسم المفتاح ثم Submit.">
      <svg viewBox="0 0 640 300" role="img" aria-label="رسم توضيحي لصفحة مفاتيح Groq">
        <rect x="0" y="0" width="640" height="300" rx="14" fill="#0d1428" stroke="#22304f" />
        <rect x="0" y="0" width="150" height="300" rx="14" fill="#111a33" />
        <rect x="20" y="30" width="110" height="14" rx="7" fill="#2a3a63" />
        <rect x="20" y="70" width="110" height="26" rx="8" fill="#1b2a4d" stroke="#46d8c2" />
        <text x="75" y="87" textAnchor="middle" fontSize="11" fill="#46d8c2">API Keys</text>
        <Badge x={20} y={62} n="1" />
        <rect x="20" y="110" width="110" height="22" rx="8" fill="#1b2a4d" />
        <rect x="20" y="146" width="110" height="22" rx="8" fill="#1b2a4d" />
        <rect x="180" y="30" width="300" height="18" rx="9" fill="#2a3a63" />
        <rect x="180" y="70" width="180" height="34" rx="10" fill="#1f6f5c" stroke="#46d8c2" />
        <text x="270" y="92" textAnchor="middle" fontSize="12" fill="#d9fff7">Create API Key</text>
        <Badge x={360} y={70} n="2" />
        <rect x="180" y="130" width="420" height="52" rx="10" fill="#101a33" stroke="#2a3a63" />
        <text x="196" y="152" fontSize="11" fill="#8fa4c8">Name: ztl-course</text>
        <rect x="470" y="156" width="110" height="22" rx="8" fill="#1f6f5c" />
        <text x="525" y="171" textAnchor="middle" fontSize="11" fill="#d9fff7">Submit</text>
        <Badge x={470} y={156} n="3" />
        <text x="180" y="215" fontSize="11" fill="#8fa4c8">المفتاح بيظهر مرة واحدة، وشكله: gsk_xxxxxxxxxxxxxxxx</text>
      </svg>
    </Frame>
  )
}

export function CloudflareWorkerFigure() {
  return (
    <Frame caption="شكل ٢ — رسم توضيحي لخطوات الـWorker: (١) Workers & Pages، (٢) Worker جديد، (٣) Deploy، (٤) Bindings وإضافة Workers AI باسم AI.">
      <svg viewBox="0 0 640 300" role="img" aria-label="رسم توضيحي لخطوات Worker على Cloudflare">
        <rect x="0" y="0" width="640" height="300" rx="14" fill="#0d1428" stroke="#22304f" />
        <rect x="20" y="24" width="140" height="26" rx="8" fill="#1b2a4d" stroke="#5ad2ff" />
        <text x="90" y="41" textAnchor="middle" fontSize="11" fill="#5ad2ff">Workers &amp; Pages</text>
        <Badge x={20} y={16} n="1" />
        <rect x="20" y="70" width="140" height="26" rx="8" fill="#1b2a4d" />
        <text x="90" y="87" textAnchor="middle" fontSize="11" fill="#cfe0ff">Create Worker</text>
        <Badge x={20} y={62} n="2" />
        <rect x="190" y="24" width="420" height="120" rx="10" fill="#0a1024" stroke="#2a3a63" />
        <text x="204" y="44" fontSize="10" fill="#7de08a">export default {'{'} async fetch(request, env) {'{'} ... env.AI.run(...) {'}'} {'}'}</text>
        <rect x="500" y="108" width="96" height="26" rx="8" fill="#1f6f5c" />
        <text x="548" y="125" textAnchor="middle" fontSize="11" fill="#d9fff7">Deploy</text>
        <Badge x={500} y={100} n="3" />
        <rect x="190" y="170" width="420" height="60" rx="10" fill="#101a33" stroke="#2a3a63" />
        <text x="204" y="192" fontSize="11" fill="#cfe0ff">Settings → Bindings → Workers AI</text>
        <text x="204" y="212" fontSize="11" fill="#8fa4c8">Variable name: AI</text>
        <Badge x={190} y={162} n="4" />
        <text x="20" y="270" fontSize="11" fill="#8fa4c8">رابط الـWorker: https://ztl-ai-proxy.اسمك.workers.dev</text>
      </svg>
    </Frame>
  )
}

export function SettingsPasteFigure() {
  return (
    <Frame caption="شكل ٣ — رسم توضيحي لكارت المزوّد في صفحة الإعدادات: (١) خانة المفتاح، (٢) الموديل، (٣) اختبر المفتاح، (٤) حفظ.">
      <svg viewBox="0 0 640 300" role="img" aria-label="رسم توضيحي لكارت المزوّد في الإعدادات">
        <rect x="0" y="0" width="640" height="300" rx="14" fill="#0d1428" stroke="#22304f" />
        <rect x="40" y="24" width="360" height="252" rx="14" fill="#111a33" stroke="#2a3a63" />
        <text x="60" y="52" fontSize="13" fill="#f6efe2">Groq</text>
        <text x="60" y="86" fontSize="11" fill="#8fa4c8">المفتاح</text>
        <rect x="60" y="94" width="320" height="28" rx="8" fill="#0a1024" stroke="#46d8c2" />
        <text x="72" y="113" fontSize="10" fill="#8fa4c8">gsk_••••••••••••</text>
        <Badge x={60} y={86} n="1" />
        <text x="60" y="146" fontSize="11" fill="#8fa4c8">الموديل</text>
        <rect x="60" y="154" width="320" height="28" rx="8" fill="#0a1024" stroke="#2a3a63" />
        <text x="72" y="173" fontSize="10" fill="#cfe0ff">llama-3.1-8b-instant</text>
        <Badge x={60} y={146} n="2" />
        <rect x="60" y="200" width="120" height="28" rx="14" fill="#123a33" stroke="#46d8c2" />
        <text x="120" y="219" textAnchor="middle" fontSize="11" fill="#46d8c2">اختبر المفتاح</text>
        <Badge x={60} y={192} n="3" />
        <rect x="192" y="200" width="80" height="28" rx="14" fill="#1f6f5c" />
        <text x="232" y="219" textAnchor="middle" fontSize="11" fill="#d9fff7">حفظ</text>
        <Badge x={192} y={192} n="4" />
        <text x="60" y="258" fontSize="10" fill="#7de08a">✓ المفتاح شغال. 18 موديل متاح.</text>
        <text x="430" y="60" fontSize="10" fill="#8fa4c8">النتيجة اللي</text>
        <text x="430" y="78" fontSize="10" fill="#8fa4c8">المفروض</text>
        <text x="430" y="96" fontSize="10" fill="#8fa4c8">تشوفها</text>
      </svg>
    </Frame>
  )
}

export const GUIDE_FIGURES = {
  'groq-keys': GroqKeysFigure,
  'cloudflare-worker': CloudflareWorkerFigure,
  'settings-paste': SettingsPasteFigure,
}
