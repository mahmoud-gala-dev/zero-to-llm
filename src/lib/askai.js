// بناء برومبت جاهز من الدرس، وروابط فتح المحادثة مع البرومبت.

export const PROVIDERS = {
  chatgpt: {
    name: 'ChatGPT',
    base: 'https://chatgpt.com/',
    withPrompt: (q) => `https://chatgpt.com/?q=${q}`,
  },
  claude: {
    name: 'Claude',
    base: 'https://claude.ai/new',
    withPrompt: (q) => `https://claude.ai/new?q=${q}`,
  },
}

// حد آمن لطول الرابط بعد الترميز. فوقه في متصفحات الموبايل البرومبت بيضيع.
export const URL_PROMPT_LIMIT = 1800

function clean(s) {
  return String(s || '').replace(/\s+/g, ' ').trim()
}

export function buildPrompt(lesson) {
  if (!lesson) return ''
  const L = []
  L.push('أنت مدرّس برمجة صبور وشرحك بسيط جدًا. أنا مبتدئ تمامًا في Python، ومحتاج أفهم درسًا من كورس عربي للمبتدئين.')
  L.push('')
  L.push(`المرحلة ${lesson.phaseNum}: ${clean(lesson.phaseTitle)}`)
  L.push(`الدرس ${lesson.label}: ${clean(lesson.title)}`)
  if (lesson.tagline) L.push(`الفكرة في سطر: ${clean(lesson.tagline)}`)
  if (lesson.goal) L.push(`هدف الدرس: ${clean(lesson.goal)}`)

  const explain = (lesson.explain || []).map(clean).filter(Boolean)
  if (explain.length) {
    L.push('')
    L.push('== شرح الدرس كما هو مكتوب في الكورس ==')
    explain.forEach((p, i) => L.push(`${i + 1}. ${p}`))
  }

  const terms = lesson.terms || []
  if (terms.length) {
    L.push('')
    L.push('== مصطلحات الدرس ==')
    terms.forEach((t) => L.push(`- ${clean(t.ar)} (${clean(t.en)}): ${clean(t.def)}`))
  }

  const code = lesson.code || []
  if (code.length) {
    L.push('')
    L.push('== كود الدرس ==')
    code.forEach((c) => {
      if (c.title) L.push(`// ${clean(c.title)}`)
      L.push('```' + (c.lang || 'python'))
      L.push(String(c.code || '').replace(/\s+$/, ''))
      L.push('```')
      if (c.output) {
        L.push('الناتج عند التشغيل:')
        L.push('```')
        L.push(String(c.output).replace(/\s+$/, ''))
        L.push('```')
      }
    })
  }

  if (lesson.exercise && lesson.exercise.task) {
    L.push('')
    L.push(`== تمرين الدرس ==`)
    L.push(clean(lesson.exercise.task))
  }

  const summary = (lesson.summary || []).map(clean).filter(Boolean)
  if (summary.length) {
    L.push('')
    L.push('== خلاصة الدرس ==')
    summary.forEach((s) => L.push(`- ${s}`))
  }

  L.push('')
  L.push('== المطلوب منك ==')
  L.push('1. اشرح الموضوع من الأول، بجمل قصيرة، وكأني أول مرة أسمع عن البرمجة.')
  L.push('2. اشرحه خطوة بخطوة، كل خطوة في سطر منفصل، واذكر سبب كل خطوة.')
  L.push('3. اضرب تشبيهًا واحدًا على الأقل من الحياة اليومية لكل فكرة صعبة.')
  L.push('4. بعد الشرح، أعطني ثلاثة أمثلة كود متزايدة الصعوبة، مع الناتج المتوقع لكل مثال.')
  L.push('5. اشرح الكود الموجود في الدرس سطرًا بسطر، واذكر الأخطاء الشائعة التي قد أقع فيها.')
  L.push('6. في النهاية اسألني ثلاثة أسئلة قصيرة للتأكد أني فهمت، وانتظر إجابتي قبل أن تعطيني الحل.')
  L.push('اكتب بالعربية، ولا تستخدم مصطلحًا إنجليزيًا قبل أن تشرحه بجملة واحدة.')
  return L.join('\n')
}

// بيرجع الرابط المناسب + هل البرومبت محتاج لصق يدوي
export function buildTarget(key, prompt) {
  const p = PROVIDERS[key]
  if (!p) return null
  const encoded = encodeURIComponent(prompt)
  if (encoded.length <= URL_PROMPT_LIMIT) {
    return { url: p.withPrompt(encoded), needsPaste: false, length: encoded.length, name: p.name }
  }
  return { url: p.base, needsPaste: true, length: encoded.length, name: p.name }
}
