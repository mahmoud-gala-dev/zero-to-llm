import React from 'react'

// مكوّنات الهيكل العظمي (skeleton): بتترسم بدل المحتوى وهو لسه بيتجهّز.
export function Sk({ w = '100%', h = 12, r = 8, mb = 0, style }) {
  return <span className="sk" style={{ width: w, height: h, borderRadius: r, marginBottom: mb, ...style }} aria-hidden="true" />
}

function Lines({ n = 4, h = 13 }) {
  const widths = ['100%', '96%', '88%', '72%', '94%', '60%']
  return (
    <>
      {Array.from({ length: n }).map((_, i) => (
        <Sk key={i} w={widths[i % widths.length]} h={h} mb={10} />
      ))}
    </>
  )
}

export function SkeletonPage() {
  return (
    <div className="wrap sk-page" aria-hidden="true">
      <Sk w={120} h={12} mb={16} />
      <Sk w="58%" h={28} mb={12} />
      <Sk w="38%" h={14} mb={24} />
      <Sk w="100%" h={120} r={16} mb={22} />
      <Sk w={150} h={17} mb={16} />
      <Lines n={5} />
      <Sk w="100%" h={130} r={16} mb={20} style={{ marginTop: 14 }} />
      <Lines n={4} />
      <Sk w={140} h={17} mb={16} style={{ marginTop: 14 }} />
      <Lines n={3} />
    </div>
  )
}

// هيكل الصفحة كاملة: هيدر + شريط جانبي + محتوى. بيتستخدم وقت فتح المكتبة المحفوظة.
export function SkeletonApp() {
  return (
    <div className="sk-shell" aria-hidden="true">
      <div className="sk-head">
        <Sk w={150} h={18} />
        <span style={{ flex: 1 }} />
        <Sk w={110} h={30} r={12} />
        <Sk w={80} h={30} r={12} />
      </div>
      <div className="sk-body">
        <div className="sk-side">
          <Sk w="100%" h={62} r={12} mb={12} />
          <Sk w="100%" h={30} r={10} mb={8} />
          <Sk w="100%" h={30} r={10} mb={8} />
          <Sk w="100%" h={30} r={10} mb={8} />
          <Sk w="100%" h={30} r={10} mb={8} />
          <Sk w="100%" h={30} r={10} mb={8} />
        </div>
        <div className="sk-main">
          <SkeletonPage />
        </div>
      </div>
    </div>
  )
}
