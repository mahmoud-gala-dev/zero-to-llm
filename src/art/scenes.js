import { PALETTE } from './ArtScene.jsx'

/* One composition per lesson and per phase. Same cast, same stroke language,
   different props and labels so each page has its own picture. */
const C = PALETTE

export const homeScene = {
  motif: 'home',
  bg: 'dusk',
  accent: C.amber,
  chars: [{ pose: 'wave', x: 90, y: 190, s: 0.95, shirt: C.amber }],
  props: [
    { p: 'book', x: 300, y: 250, s: 1.1 },
    { p: 'bulb', x: 640, y: 90, s: 1 },
    { p: 'star', x: 120, y: 90, s: 1 },
    { p: 'gear', x: 700, y: 300, s: 1.1 },
  ],
  chips: [
    { t: 'Python', x: 60, y: 320, tone: 'teal', mono: true },
    { t: 'PyTorch', x: 200, y: 60, tone: 'violet', mono: true },
    { t: 'LLM', x: 330, y: 330, tone: 'pink', mono: true },
  ],
}

const L = (scene) => scene

export const lessonScenes = {
  1: L({ motif: 'python', bg: 'night', accent: C.amber, chars: [{ pose: 'wave', x: 80, y: 180, s: 0.95, shirt: C.amber }], props: [{ p: 'laptop', x: 300, y: 300, s: 1.05 }, { p: 'bulb', x: 300, y: 140, s: 0.85 }], chips: [{ t: 'print("مرحبا")', x: 60, y: 330, tone: 'teal', mono: true }], caption: 'أول سطر كود: الكمبيوتر ينفّذ ما تقوله له بالحرف' }),
  2: L({ motif: 'python', bg: 'night', accent: C.teal, chars: [{ pose: 'point', x: 70, y: 185, s: 0.95, shirt: C.teal }], props: [{ p: 'folder', x: 250, y: 150, s: 1 }, { p: 'tag', x: 0, y: 0, s: 0 }].filter((p) => p.s), chips: [{ t: 'name = "محمود"', x: 60, y: 340, tone: 'amber', mono: true }, { t: 'age = 38', x: 250, y: 340, tone: 'teal', mono: true }], caption: 'المتغير صندوق له اسم، بداخله قيمة' }),
  3: L({ motif: 'python', bg: 'dusk', accent: C.violet, chars: [{ pose: 'think', x: 80, y: 185, s: 0.95, shirt: C.violet }], props: [{ p: 'arrow', x: 260, y: 170, s: 1 }, { p: 'gear', x: 250, y: 300, s: 0.9 }], chips: [{ t: 'if score > 50', x: 60, y: 340, tone: 'violet', mono: true }], caption: 'الشروط تفرّع الطريق، والحلقات تكرره' }),
  4: L({ motif: 'python', bg: 'night', accent: C.pink, chars: [{ pose: 'sit', x: 90, y: 180, s: 0.92, shirt: C.pink }], props: [{ p: 'folder', x: 240, y: 170, s: 1.1 }, { p: 'note', x: 250, y: 300, s: 1 }], chips: [{ t: '["أحمد", "سارة"]', x: 60, y: 340, tone: 'pink', mono: true }], caption: 'القائمة صفّ من الصناديق، والقاموس درج بأسماء' }),
  5: L({ motif: 'python', bg: 'sea', accent: C.teal, chars: [{ pose: 'point', x: 80, y: 180, s: 0.95, shirt: C.teal }], props: [{ p: 'gear', x: 250, y: 180, s: 1.15 }, { p: 'bracket', x: 300, y: 300, s: 1 }], chips: [{ t: 'def calc():', x: 60, y: 340, tone: 'teal', mono: true }], caption: 'الدالة: قطعة كود لها اسم، تستدعيها كلما احتجتها' }),
  6: L({ motif: 'python', bg: 'dusk', accent: C.amber, chars: [{ pose: 'cheer', x: 85, y: 180, s: 0.95, shirt: C.amber }], props: [{ p: 'folder', x: 250, y: 160, s: 1.1 }, { p: 'key', x: 300, y: 300, s: 1 }], chips: [{ t: 'store.json', x: 60, y: 340, tone: 'amber', mono: true }, { t: 'class Store:', x: 230, y: 340, tone: 'violet', mono: true }], caption: 'ملفات + كائنات: البرنامج يبدأ يشتغل لوحده' }),

  7: L({ motif: 'data', bg: 'night', accent: C.teal, chars: [{ pose: 'point', x: 70, y: 175, s: 0.95, shirt: C.teal }], props: [{ p: 'chip', x: 300, y: 150, s: 1 }, { p: 'laptop', x: 250, y: 300, s: 1 }], chips: [{ t: 'np.array([1,2,3])', x: 50, y: 340, tone: 'teal', mono: true }], caption: 'NumPy يخزّن الأرقام في مصفوفة ويعمل عليها دفعة واحدة' }),
  8: L({ motif: 'data', bg: 'sea', accent: C.violet, chars: [{ pose: 'sit', x: 80, y: 180, s: 0.92, shirt: C.violet }], props: [{ p: 'folder', x: 280, y: 140, s: 1.05 }, { p: 'note', x: 250, y: 300, s: 1 }], chips: [{ t: 'df.groupby()', x: 60, y: 340, tone: 'violet', mono: true }], caption: 'Pandas جدول يشبه Excel لكنه يطيع الكود' }),
  9: L({ motif: 'data', bg: 'dusk', accent: C.pink, chars: [{ pose: 'point', x: 80, y: 180, s: 0.95, shirt: C.pink }], props: [{ p: 'star', x: 280, y: 140, s: 1 }, { p: 'arrow', x: 250, y: 300, s: 1 }], chips: [{ t: 'plt.plot(x, y)', x: 55, y: 340, tone: 'pink', mono: true }], caption: 'الرسم البياني يحوّل صفوف الأرقام إلى صورة تُفهم بلمحة' }),

  10: L({ motif: 'math', bg: 'night', accent: C.amber, chars: [{ pose: 'think', x: 70, y: 180, s: 0.95, shirt: C.amber }], props: [{ p: 'bulb', x: 280, y: 140, s: 0.9 }], chips: [{ t: 'y = wx + b', x: 55, y: 340, tone: 'amber', mono: true }], caption: 'أهم معادلة في الكورس: مدخل × وزن + انحياز' }),
  11: L({ motif: 'math', bg: 'dusk', accent: C.violet, chars: [{ pose: 'point', x: 75, y: 180, s: 0.95, shirt: C.violet }], props: [{ p: 'layers', x: 0, y: 0, s: 0 }].filter((p) => p.s), chips: [{ t: 'A @ B', x: 55, y: 340, tone: 'violet', mono: true }, { t: 'shape (32, 128)', x: 210, y: 340, tone: 'teal', mono: true }], caption: 'المصفوفات هي لغة الشبكات العصبية' }),
  12: L({ motif: 'math', bg: 'sea', accent: C.teal, chars: [{ pose: 'think', x: 70, y: 180, s: 0.95, shirt: C.teal }], props: [{ p: 'target', x: 280, y: 150, s: 1 }, { p: 'arrow', x: 250, y: 300, s: 1 }], chips: [{ t: 'dL/dw', x: 55, y: 340, tone: 'teal', mono: true }], caption: 'المشتقة تقول: لو غيّرت الوزن قليلًا، الخطأ هيزيد ولا يقل؟' }),
  13: L({ motif: 'math', bg: 'night', accent: C.pink, chars: [{ pose: 'point', x: 70, y: 180, s: 0.95, shirt: C.pink }], props: [{ p: 'chip', x: 280, y: 150, s: 1 }], chips: [{ t: 'softmax(logits)', x: 45, y: 340, tone: 'pink', mono: true }], caption: 'الاحتمالات تحوّل الأرقام إلى ثقة: أي كلمة أقرب؟' }),

  14: L({ motif: 'ml', bg: 'night', accent: C.teal, chars: [{ pose: 'point', x: 70, y: 175, s: 0.95, shirt: C.teal }], props: [{ p: 'target', x: 290, y: 140, s: 0.95 }], chips: [{ t: 'features → label', x: 45, y: 340, tone: 'teal', mono: true }], caption: 'تعلم الآلة: أمثلة كثيرة، والنموذج يستخرج القاعدة' }),
  15: L({ motif: 'ml', bg: 'dusk', accent: C.amber, chars: [{ pose: 'sit', x: 80, y: 180, s: 0.92, shirt: C.amber }], props: [{ p: 'gear', x: 290, y: 140, s: 1 }, { p: 'arrow', x: 250, y: 300, s: 1 }], chips: [{ t: 'w = w - lr*grad', x: 40, y: 340, tone: 'amber', mono: true }], caption: 'أول نموذج: نبدأ بأوزان عشوائية ونصححها خطوة بخطوة' }),
  16: L({ motif: 'ml', bg: 'sea', accent: C.violet, chars: [{ pose: 'cheer', x: 85, y: 180, s: 0.95, shirt: C.violet }], props: [{ p: 'check', x: 0, y: 0, s: 0 }].filter((p) => p.s), chips: [{ t: 'accuracy = 0.91', x: 45, y: 340, tone: 'violet', mono: true }], caption: 'Scikit-learn يعطيك نموذجًا جاهزًا، والمهم أن تعرف لماذا نجح' }),

  17: L({ motif: 'torch', bg: 'night', accent: C.amber, chars: [{ pose: 'point', x: 75, y: 180, s: 0.95, shirt: C.amber }], props: [{ p: 'chip', x: 290, y: 140, s: 1 }], chips: [{ t: 'torch.tensor(...)', x: 40, y: 340, tone: 'amber', mono: true }], caption: 'Tensor: مصفوفة تعرف شكلها وتعمل على CPU أو GPU' }),
  18: L({ motif: 'torch', bg: 'dusk', accent: C.pink, chars: [{ pose: 'think', x: 75, y: 180, s: 0.95, shirt: C.pink }], props: [{ p: 'gear', x: 290, y: 145, s: 1.05 }], chips: [{ t: 'loss.backward()', x: 45, y: 340, tone: 'pink', mono: true }], caption: 'Autograd يحسب المشتقات تلقائيًا خلف الكواليس' }),
  19: L({ motif: 'torch', bg: 'sea', accent: C.violet, chars: [{ pose: 'point', x: 75, y: 180, s: 0.95, shirt: C.violet }], props: [{ p: 'brain', x: 280, y: 140, s: 1.15 }], chips: [{ t: 'ReLU(Wx + b)', x: 40, y: 340, tone: 'violet', mono: true }], caption: 'طبقات وعصبونات: كل طبقة ترى شيئًا مختلفًا في البيانات' }),
  20: L({ motif: 'torch', bg: 'night', accent: C.teal, chars: [{ pose: 'cheer', x: 80, y: 180, s: 0.95, shirt: C.teal }], props: [{ p: 'star', x: 290, y: 140, s: 1.1 }], chips: [{ t: 'MNIST 98%', x: 45, y: 340, tone: 'teal', mono: true }], caption: 'شبكة تتعرّف على أرقام مكتوبة بخط اليد' }),

  21: L({ motif: 'nlp', bg: 'night', accent: C.teal, chars: [{ pose: 'point', x: 70, y: 180, s: 0.95, shirt: C.teal }], props: [{ p: 'note', x: 280, y: 150, s: 1.1 }], chips: [{ t: 'token → id', x: 50, y: 340, tone: 'teal', mono: true }], caption: 'قبل أي ذكاء: الكلام يتحول إلى أرقام' }),
  22: L({ motif: 'nlp', bg: 'dusk', accent: C.violet, chars: [{ pose: 'think', x: 75, y: 180, s: 0.95, shirt: C.violet }], props: [{ p: 'cloud', x: 280, y: 150, s: 1.2 }], chips: [{ t: 'vec[king] - vec[man]', x: 30, y: 340, tone: 'violet', mono: true }], caption: 'Embeddings: كل كلمة تصبح نقطة في فضاء المعنى' }),
  23: L({ motif: 'nlp', bg: 'sea', accent: C.amber, chars: [{ pose: 'point', x: 75, y: 180, s: 0.95, shirt: C.amber }], props: [{ p: 'sparkle', x: 280, y: 140, s: 1.2 }], chips: [{ t: 'P(next | context)', x: 40, y: 340, tone: 'amber', mono: true }], caption: 'النموذج اللغوي يجيب على سؤال واحد: ما الرمز التالي؟' }),

  24: L({ motif: 'transformer', bg: 'night', accent: C.violet, chars: [{ pose: 'point', x: 70, y: 180, s: 0.95, shirt: C.violet }], props: [{ p: 'brain', x: 300, y: 130, s: 1.05 }], chips: [{ t: 'attention(Q,K,V)', x: 30, y: 340, tone: 'violet', mono: true }], caption: 'Attention: كل كلمة تنظر إلى الكلمات المهمة حولها' }),
  25: L({ motif: 'transformer', bg: 'dusk', accent: C.teal, chars: [{ pose: 'sit', x: 75, y: 180, s: 0.92, shirt: C.teal }], props: [{ p: 'layers', x: 0, y: 0, s: 0 }].filter((p) => p.s), chips: [{ t: 'Block = Attn + FFN', x: 25, y: 340, tone: 'teal', mono: true }], caption: 'نبني البلوك: انتباه + شبكة تغذية + اتصالات متبقية' }),
  26: L({ motif: 'transformer', bg: 'sea', accent: C.amber, chars: [{ pose: 'cheer', x: 80, y: 180, s: 0.95, shirt: C.amber }], props: [{ p: 'gear', x: 300, y: 130, s: 1.1 }], chips: [{ t: 'Mini GPT', x: 45, y: 340, tone: 'amber', mono: true }], caption: 'نموذج GPT كامل بحجم صغير، من أوزان عشوائية' }),
  27: L({ motif: 'transformer', bg: 'night', accent: C.pink, chars: [{ pose: 'think', x: 75, y: 180, s: 0.95, shirt: C.pink }], props: [{ p: 'clock', x: 290, y: 140, s: 1.15 }], chips: [{ t: 'perplexity', x: 50, y: 340, tone: 'pink', mono: true }], caption: 'التدريب والتوليد: نقيس الحيرة ثم نولّد حرفًا بعد حرف' }),

  28: L({ motif: 'custom', bg: 'night', accent: C.teal, chars: [{ pose: 'sit', x: 70, y: 180, s: 0.92, shirt: C.teal }], props: [{ p: 'folder', x: 280, y: 150, s: 1.1 }, { p: 'note', x: 250, y: 300, s: 1 }], chips: [{ t: 'documents → chunks', x: 25, y: 340, tone: 'teal', mono: true }], caption: 'بياناتك أنت: جمع وتنظيف وتقسيم' }),
  29: L({ motif: 'custom', bg: 'dusk', accent: C.violet, chars: [{ pose: 'point', x: 75, y: 180, s: 0.95, shirt: C.violet }], props: [{ p: 'key', x: 290, y: 140, s: 1.2 }], chips: [{ t: 'LoRA rank=8', x: 40, y: 340, tone: 'violet', mono: true }], caption: 'Fine-tuning يعدّل الأوزان لتتخصص في مجالك' }),
  30: L({ motif: 'custom', bg: 'sea', accent: C.amber, chars: [{ pose: 'point', x: 75, y: 180, s: 0.95, shirt: C.amber }], props: [{ p: 'cloud', x: 280, y: 140, s: 1.1 }], chips: [{ t: 'retrieve → answer', x: 25, y: 340, tone: 'amber', mono: true }], caption: 'RAG: ابحث أولًا، ثم أجب من المصدر' }),

  31: L({ motif: 'voice', bg: 'night', accent: C.teal, chars: [{ pose: 'point', x: 70, y: 180, s: 0.95, shirt: C.teal }], props: [{ p: 'mic', x: 280, y: 140, s: 1.15 }], chips: [{ t: 'sample_rate=16000', x: 20, y: 340, tone: 'teal', mono: true }], caption: 'الصوت موجة، والكمبيوتر يقرأها كأرقام' }),
  32: L({ motif: 'voice', bg: 'dusk', accent: C.violet, chars: [{ pose: 'think', x: 75, y: 180, s: 0.95, shirt: C.violet }], props: [{ p: 'mic', x: 280, y: 140, s: 1.05 }], chips: [{ t: 'audio → text', x: 40, y: 340, tone: 'violet', mono: true }], caption: 'STT: الأذن التي تحوّل الكلام إلى نص' }),
  33: L({ motif: 'voice', bg: 'sea', accent: C.pink, chars: [{ pose: 'cheer', x: 80, y: 180, s: 0.95, shirt: C.pink }], props: [{ p: 'speaker', x: 285, y: 140, s: 1.2 }], chips: [{ t: 'text → audio', x: 40, y: 340, tone: 'pink', mono: true }], caption: 'TTS: الفم الذي يقرأ الرد بصوت مسموع' }),
  34: L({ motif: 'voice', bg: 'night', accent: C.amber, chars: [{ pose: 'wave', x: 80, y: 180, s: 0.95, shirt: C.amber }], props: [{ p: 'mic', x: 270, y: 130, s: 1 }, { p: 'speaker', x: 310, y: 230, s: 1 }], chips: [{ t: 'listen → think → speak', x: 15, y: 340, tone: 'amber', mono: true }], caption: 'المساعد الصوتي: حلقة كاملة من الميكروفون إلى السماعة' }),

  35: L({ motif: 'rocket', bg: 'dawn', accent: C.amber, chars: [{ pose: 'cheer', x: 80, y: 175, s: 0.95, shirt: C.amber }], props: [{ p: 'star', x: 60, y: 90, s: 1.2 }, { p: 'sparkle', x: 300, y: 320, s: 1.1 }], chips: [{ t: 'My First AI', x: 40, y: 340, tone: 'amber', mono: true }], caption: 'المشروع النهائي: مساعدك الذكي يعمل من أوله لآخره' }),
}

export const phaseScenes = {
  p1: { motif: 'python', bg: 'night', accent: C.amber, chars: [{ pose: 'wave', x: 90, y: 180, s: 1, shirt: C.amber }], props: [{ p: 'laptop', x: 280, y: 300, s: 1.1 }, { p: 'book', x: 300, y: 160, s: 1.1 }], chips: [{ t: 'print()', x: 55, y: 335, tone: 'teal', mono: true }, { t: 'store.json', x: 210, y: 335, tone: 'amber', mono: true }], caption: 'المرحلة 1: تعلّم التفكير البرمجي ببايثون' },
  p2: { motif: 'data', bg: 'sea', accent: C.teal, chars: [{ pose: 'point', x: 80, y: 180, s: 1, shirt: C.teal }], props: [{ p: 'chip', x: 290, y: 140, s: 1.1 }], chips: [{ t: 'NumPy', x: 60, y: 335, tone: 'teal', mono: true }, { t: 'Pandas', x: 170, y: 335, tone: 'violet', mono: true }, { t: 'Matplotlib', x: 280, y: 335, tone: 'pink', mono: true }], caption: 'المرحلة 2: البيانات في جداول ومصفوفات ورسوم' },
  p3: { motif: 'math', bg: 'dusk', accent: C.violet, chars: [{ pose: 'think', x: 85, y: 180, s: 1, shirt: C.violet }], props: [{ p: 'bulb', x: 290, y: 130, s: 1 }], chips: [{ t: 'y = wx + b', x: 55, y: 335, tone: 'violet', mono: true }], caption: 'المرحلة 3: الرياضيات التي تحتاجها فعلًا' },
  p4: { motif: 'ml', bg: 'night', accent: C.teal, chars: [{ pose: 'point', x: 85, y: 180, s: 1, shirt: C.teal }], props: [{ p: 'target', x: 290, y: 140, s: 1.1 }], chips: [{ t: 'train / test', x: 45, y: 335, tone: 'teal', mono: true }], caption: 'المرحلة 4: كيف تتعلم البرامج من البيانات' },
  p5: { motif: 'torch', bg: 'dusk', accent: C.amber, chars: [{ pose: 'cheer', x: 90, y: 180, s: 1, shirt: C.amber }], props: [{ p: 'brain', x: 300, y: 130, s: 1.1 }], chips: [{ t: 'nn.Module', x: 50, y: 335, tone: 'amber', mono: true }], caption: 'المرحلة 5: الشبكات العصبية مع PyTorch' },
  p6: { motif: 'nlp', bg: 'sea', accent: C.violet, chars: [{ pose: 'point', x: 80, y: 180, s: 1, shirt: C.violet }], props: [{ p: 'note', x: 285, y: 150, s: 1.15 }], chips: [{ t: 'token', x: 60, y: 335, tone: 'violet', mono: true }, { t: 'embedding', x: 170, y: 335, tone: 'teal', mono: true }], caption: 'المرحلة 6: كيف يفهم الكمبيوتر اللغة' },
  p7: { motif: 'transformer', bg: 'night', accent: C.pink, chars: [{ pose: 'think', x: 85, y: 180, s: 1, shirt: C.pink }], props: [{ p: 'gear', x: 295, y: 135, s: 1.1 }], chips: [{ t: 'GPT', x: 60, y: 335, tone: 'pink', mono: true }, { t: 'attention', x: 160, y: 335, tone: 'violet', mono: true }], caption: 'المرحلة 7: نبني LLM صغير من الصفر' },
  p8: { motif: 'custom', bg: 'dusk', accent: C.teal, chars: [{ pose: 'point', x: 85, y: 180, s: 1, shirt: C.teal }], props: [{ p: 'folder', x: 285, y: 150, s: 1.15 }], chips: [{ t: 'RAG', x: 70, y: 335, tone: 'teal', mono: true }, { t: 'fine-tuning', x: 160, y: 335, tone: 'violet', mono: true }], caption: 'المرحلة 8: اربط النموذج بمعلوماتك' },
  p9: { motif: 'voice', bg: 'sea', accent: C.amber, chars: [{ pose: 'wave', x: 90, y: 180, s: 1, shirt: C.amber }], props: [{ p: 'mic', x: 280, y: 135, s: 1.1 }, { p: 'speaker', x: 320, y: 250, s: 1 }], chips: [{ t: 'STT', x: 70, y: 335, tone: 'teal', mono: true }, { t: 'TTS', x: 170, y: 335, tone: 'pink', mono: true }], caption: 'المرحلة 9: أضف الصوت إلى مساعدك' },
  p10: { motif: 'rocket', bg: 'dawn', accent: C.amber, chars: [{ pose: 'cheer', x: 90, y: 175, s: 1, shirt: C.amber }], props: [{ p: 'star', x: 60, y: 90, s: 1.2 }], chips: [{ t: 'My First AI', x: 45, y: 335, tone: 'amber', mono: true }], caption: 'المرحلة 10: المشروع النهائي كامل' },
}

export function sceneForLesson(num) {
  return lessonScenes[num] || homeScene
}
export function sceneForPhase(id) {
  return phaseScenes[id] || homeScene
}
