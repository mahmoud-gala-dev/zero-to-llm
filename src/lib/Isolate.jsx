import React from 'react'

// عزل الأجزاء اللاتينية بين علامات تنصيص عشان تظهر بترتيبها الصحيح جوه نص عربي
const RE = /("[^"]*"|`[^`]*`|'[^']*')/g

export default function Isolate({ text }) {
  const s = String(text ?? '')
  const parts = s.split(RE)
  if (parts.length === 1) return s
  return (
    <>
      {parts.map((p, i) =>
        RE.test(p) && /["`']/.test(p.slice(0, 1)) ? (
          <bdi key={i} dir="ltr" className="bdi-ltr">{p}</bdi>
        ) : (
          <React.Fragment key={i}>{p}</React.Fragment>
        )
      )}
    </>
  )
}
