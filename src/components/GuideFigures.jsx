import React from 'react'

// أشكال توضيحية للدليل. رسومات مش صور حقيقية، وكل رقم بيرجع لخطوة في الشرح.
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
      <circle cx={x} cy={y} r="12" fill="#ffb454" />
      <text x={x} y={y + 4.5} textAnchor="middle" fontSize="13" fontWeight="700" fill="#1a1205">{n}</text>
    </g>
  )
}

function Box({ x, y, w, h, label, accent, size = 12 }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="9" fill={accent ? '#1f6f5c' : '#16223d'} stroke={accent ? '#46d8c2' : '#2a3a63'} />
      <text x={x + w / 2} y={y + h / 2 + 4} textAnchor="middle" fontSize={size} fill={accent ? '#d9fff7' : '#cfe0ff'}>{label}</text>
    </g>
  )
}

export function GroqKeysFigure() {
  return (
    <Frame caption="شكل ١ — رسم توضيحي لصفحة مفاتيح Groq: (١) API Keys من القائمة الجانبية، (٢) زرار Create API Key، (٣) اسم المفتاح ثم Submit.">
      <svg style={{ direction: 'ltr' }} viewBox="0 0 640 320" role="img" aria-label="رسم توضيحي لصفحة مفاتيح Groq">
        <rect x="0" y="0" width="640" height="320" rx="14" fill="#0d1428" stroke="#22304f" />
        <rect x="16" y="16" width="150" height="288" rx="12" fill="#111a33" stroke="#22304f" />
        <Box x={34} y={44} w={114} h={30} label="API Keys" accent />
        <Badge x={30} y={40} n="1" />
        <Box x={34} y={94} w={114} h={26} label="Playground" size={10} />
        <Box x={34} y={132} w={114} h={26} label="Docs" size={10} />
        <Box x={34} y={170} w={114} h={26} label="Billing" size={10} />
        <text x="470" y="60" textAnchor="middle" fontSize="13" fill="#f6efe2">API Keys</text>
        <Box x={250} y={84} w={190} h={34} label="Create API Key" accent />
        <Badge x={244} y={80} n="2" />
        <rect x="230" y="146" width="330" height="56" rx="10" fill="#0a1024" stroke="#2a3a63" />
        <text x="248" y="170" fontSize="11" fill="#8fa4c8">Name</text>
        <text x="248" y="188" fontSize="11" fill="#cfe0ff">ztl-course</text>
        <Box x={468} y={162} w={78} h={26} label="Submit" size={11} accent />
        <Badge x={462} y={158} n="3" />
        <rect x="230" y="222" width="330" height="52" rx="10" fill="#101a33" stroke="#2a3a63" />
        <text x="544" y="244" textAnchor="end" fontSize="11" fill="#8fa4c8">المفتاح يظهر مرة واحدة</text>
        <text x="544" y="262" textAnchor="end" fontSize="11" fill="#7de08a">gsk_xxxxxxxxxxxxxxxx</text>
      </svg>
    </Frame>
  )
}

export function CloudflareWorkerFigure() {
  return (
    <Frame caption="شكل ٢ — رسم توضيحي لخطوات الـWorker: (١) Workers & Pages، (٢) Create Worker، (٣) الصق الكود ثم Deploy، (٤) Bindings وإضافة Workers AI باسم AI.">
      <svg style={{ direction: 'ltr' }} viewBox="0 0 640 340" role="img" aria-label="رسم توضيحي لخطوات Worker على Cloudflare">
        <rect x="0" y="0" width="640" height="340" rx="14" fill="#0d1428" stroke="#22304f" />
        <Box x={40} y={28} w={168} h={32} label="Workers & Pages" accent size={11} />
        <Badge x={28} y={24} n="1" />
        <Box x={236} y={28} w={168} h={32} label="Create Worker" size={11} />
        <Badge x={224} y={24} n="2" />
        <Box x={432} y={28} w={168} h={32} label="Deploy" accent size={11} />
        <Badge x={420} y={24} n="3" />
        <rect x="40" y="96" width="560" height="130" rx="10" fill="#0a1024" stroke="#2a3a63" />
        <text x="58" y="122" fontSize="11" fill="#7de08a">export default {'{'}</text>
        <text x="58" y="144" fontSize="11" fill="#7de08a">  async fetch(request, env) {'{'}</text>
        <text x="58" y="166" fontSize="11" fill="#cfe0ff">    const out = await env.AI.run(model, prompt)</text>
        <text x="58" y="188" fontSize="11" fill="#cfe0ff">    return new Response(JSON.stringify(out), {'{'} headers: cors {'}'})</text>
        <text x="58" y="210" fontSize="11" fill="#7de08a">  {'}'}</text>
        <rect x="40" y="246" width="380" height="60" rx="10" fill="#101a33" stroke="#2a3a63" />
        <text x="404" y="270" textAnchor="end" fontSize="11" fill="#cfe0ff">Settings ← Bindings</text>
        <text x="404" y="290" textAnchor="end" fontSize="11" fill="#8fa4c8">Workers AI، والاسم: AI</text>
        <Badge x={28} y={242} n="4" />
        <text x="618" y="268" textAnchor="end" fontSize="10.5" fill="#8fa4c8">الرابط بعد النشر:</text>
        <text x="618" y="288" textAnchor="end" fontSize="10.5" fill="#7de08a">ztl-ai-proxy.اسمك.workers.dev</text>
      </svg>
    </Frame>
  )
}

export function SettingsPasteFigure() {
  return (
    <Frame caption="شكل ٣ — رسم توضيحي لكارت المزوّد في صفحة الإعدادات: (١) خانة المفتاح، (٢) الموديل، (٣) اختبر المفتاح، (٤) حفظ.">
      <svg style={{ direction: 'ltr' }} viewBox="0 0 640 320" role="img" aria-label="رسم توضيحي لكارت المزوّد في الإعدادات">
        <rect x="0" y="0" width="640" height="320" rx="14" fill="#0d1428" stroke="#22304f" />
        <rect x="60" y="20" width="520" height="280" rx="14" fill="#111a33" stroke="#2a3a63" />
        <text x="540" y="52" textAnchor="end" fontSize="13" fill="#f6efe2">Groq</text>
        <text x="540" y="86" textAnchor="end" fontSize="11" fill="#8fa4c8">المفتاح</text>
        <rect x="84" y="94" width="470" height="30" rx="8" fill="#0a1024" stroke="#46d8c2" />
        <text x="98" y="114" fontSize="11" fill="#8fa4c8">gsk_••••••••••••</text>
        <Badge x={78} y={82} n="1" />
        <text x="540" y="152" textAnchor="end" fontSize="11" fill="#8fa4c8">الموديل</text>
        <rect x="84" y="160" width="470" height="30" rx="8" fill="#0a1024" stroke="#2a3a63" />
        <text x="98" y="180" fontSize="11" fill="#cfe0ff">llama-3.1-8b-instant</text>
        <Badge x={78} y={148} n="2" />
        <Box x={84} y={212} w={150} h={32} label="اختبر المفتاح" size={11} accent />
        <Badge x={78} y={208} n="3" />
        <Box x={250} y={212} w={90} h={32} label="حفظ" size={11} />
        <Badge x={244} y={208} n="4" />
        <text x="524" y="276" textAnchor="end" fontSize="10" fill="#7de08a">✓ المفتاح شغال. 18 موديل متاح.</text>
      </svg>
    </Frame>
  )
}

export const GUIDE_FIGURES = {
  'groq-keys': GroqKeysFigure,
  'cloudflare-worker': CloudflareWorkerFigure,
  'settings-paste': SettingsPasteFigure,
}
