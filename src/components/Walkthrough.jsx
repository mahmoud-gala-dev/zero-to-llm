import React from 'react'
import CodeBlock from './CodeBlock.jsx'
import { IconCode } from '../art/icons.jsx'

// مثال كامل + شرح سطر بسطر. المثال والناتج اتشغّلوا فعليًا، والناتج المكتوب هو الناتج الحقيقي.
export default function Walkthrough({ walk, lessonNum }) {
  if (!walk || !walk.code) return null
  return (
    <section className="block walk-block">
      <div className="block-title">
        <span className="bt-ico"><IconCode size={16} /></span>
        <h2>مثال كامل — سطر بسطر</h2>
      </div>
      <p className="walk-lead">
        {walk.title || 'المثال ده كامل وجاهز للتشغيل.'} اقرأ السطر الأول، وبعدين شوف شرحه تحت الكود، وبعدين ارجع للسطر اللي بعده.
      </p>

      <CodeBlock
        title="المثال الكامل"
        lang={walk.lang || 'python'}
        code={walk.code}
        output={walk.output}
        blockId="walk-code"
        lessonNum={lessonNum}
      />

      <div className="walk-steps">
        <div className="walk-steps-title">شرح كل سطر على حدة</div>
        {(walk.steps || []).map((s, i) => (
          <div className="walk-step" key={i}>
            <div className="walk-num">{s.line}</div>
            <div className="walk-body">
              <code className="walk-code-line" dir="ltr">{s.code}</code>
              <p className="walk-why">{s.why}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
