import React from 'react'

// عزل كل مقطع لاتيني/رمزي متصل كوحدة واحدة، عشان يظهر بترتيبه الصحيح جوه نص عربي.
// مثال: «ما ناتج "5" + "3"؟» يبقى فيه مقطع واحد معزول: "5" + "3"
const AR = /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/
const NON_AR = /[^\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]+/g

export default function Isolate({ text }) {
  const s = String(text ?? '')
  if (!s) return null
  if (!AR.test(s)) {
    return <bdi dir="ltr" className="bdi-ltr">{s}</bdi>
  }
  const nodes = []
  let last = 0
  let m
  let key = 0
  NON_AR.lastIndex = 0
  while ((m = NON_AR.exec(s)) !== null) {
    const chunk = m[0]
    const start = m.index
    const lead = chunk.length - chunk.trimStart().length
    const trail = chunk.length - chunk.trimEnd().length
    const core = chunk.trim()
    if (start > last) nodes.push(<React.Fragment key={`t${key++}`}>{s.slice(last, start)}</React.Fragment>)
    if (!core) {
      nodes.push(<React.Fragment key={`s${key++}`}>{chunk}</React.Fragment>)
    } else {
      if (lead) nodes.push(<React.Fragment key={`l${key++}`}>{chunk.slice(0, lead)}</React.Fragment>)
      nodes.push(
        <bdi key={`b${key++}`} dir="ltr" className="bdi-ltr">{core}</bdi>
      )
      if (trail) nodes.push(<React.Fragment key={`r${key++}`}>{chunk.slice(chunk.length - trail)}</React.Fragment>)
    }
    last = start + chunk.length
  }
  if (last < s.length) nodes.push(<React.Fragment key={`e${key++}`}>{s.slice(last)}</React.Fragment>)
  return <>{nodes}</>
}
