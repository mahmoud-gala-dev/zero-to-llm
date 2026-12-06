// درس دليل: توصيل Groq وCloudflare Workers AI خطوة بخطوة.
export const guideLesson = {
  num: 269,
  label: 'دليل',
  title: 'دليل توصيل Groq وCloudflare Workers AI',
  tagline: 'من إنشاء الحساب لحد ما زرار الاختبار يقول إن المفتاح شغال.',
  goal: 'أن تنشئ مفتاح Groq وتوصله بصفحة الإعدادات، وأن تعرف إن Cloudflare محتاج Worker وسيط وتقدر تجهزه.',
  minutes: 20,
  chapterNum: 268,
  isExpansion: true,
  figures: ['groq-keys', 'cloudflare-worker', 'settings-paste'],
  explain: [
    'قبل ما تبدأ: المفاتيح دي بتتحفظ في متصفحك بس، على جهازك، ومش بتتبعت لأي سيرفر بتاعنا. متحطهاش في أي ملف جوه المشروع ولا في رسالة، ولو حسيت إنها اتكشفت امسحها من لوحة المزوّد واعمل غيرها.',
    'Groq بيديك استدعاء سريع جدًا للموديلات المفتوحة، وفيه طبقة مجانية تكفي التعلم. الخطوات: افتح console.groq.com، سجّل دخول بحساب Google أو GitHub، من القائمة الجانبية اختار API Keys، اضغط Create API Key، اكتب اسم زي ztl-course، واضغط Submit. الشكل ١ بيوضح مكان الزرار.',
    'المفتاح بيظهر مرة واحدة بس، وشكله بيبدأ بـ gsk_ وبعده حروف وأرقام. انسخه فورًا؛ لو قفلت النافذة هتحتاج تعمل مفتاح جديد. متحطش المفتاح الحقيقي في أي مكان عام.',
    'بعد كده افتح صفحة الإعدادات في الكورس، كارت Groq، الصق المفتاح في خانة المفتاح، اختار الموديل llama-3.1-8b-instant، واضغط اختبر المفتاح. النداء بيجيب قائمة الموديلات المتاحة عندك، مش بس بيتأكد من شكل المفتاح. الشكل ٣ بيوضح الخانات.',
    'النتيجة اللي المفروض تشوفها: رسالة خضراء فيها «المفتاح شغال» وعدد الموديلات المتاحة. بعدها اضغط حفظ، وهتلاقي الكارت اتعلّم عليه «محفوظ على جهازك».',
    'لو ظهرت رسالة 401 أو Invalid API Key: المفتاح غلط أو فيه مسافة زيادة في الأول أو الآخر. امسح الخانة والصق تاني من غير مسافات. لو ظهرت رسالة إن المتصفح منع الطلب: اتأكد إنك فاتح الموقع على https، وإن مفيش إضافة متصفح بتحجب الطلبات.',
    'Cloudflare Workers AI مختلف: الخدمة نفسها بتشتغل، لكن سيرفرها مش بيبعت هيادر CORS، فالمتصفح بيرفض الطلب قبل ما يوصله. ده مش مشكلة في مفتاحك ولا في إعداداتك، وده ممنوع يتخطى من جوه الصفحة.',
    'الحل هو Worker وسيط: دالة صغيرة بتشتغل على سيرفرات Cloudflare، هي اللي بتنادي Workers AI، والصفحة بتنادي الـWorker. الـWorker بترجع الهيادر الصح، فالمتصفح يقبل الرد. الشكل ٢ بيوضح الخطوات.',
    'خطوات الـWorker: افتح dash.cloudflare.com وسجّل حساب مجاني، من القائمة اختار Workers & Pages، اعمل Worker جديد باسم ztl-ai-proxy، الصق الكود اللي تحت، واضغط Deploy. بعدين من إعدادات الـWorker اضغط Settings ثم Bindings، ضيف Binding من نوع Workers AI واسمه AI، وبعدها انسخ الرابط اللي شكله ztl-ai-proxy.اسمك.workers.dev.',
    'آخر خطوة: في صفحة الإعدادات، كارت Cloudflare، حط رابط الـWorker في خانة العنوان، واضغط اختبر المفتاح. النداء بيروح للـWorker وهو اللي بينادي Cloudflare. لو ظهر «الطلب عدى» فالتوصيل تمام. لو ظهر 404 راجع مسار الـWorker، ولو ظهر 500 راجع الـBinding اسمه AI بالظبط.',
    'قاعدة أمان للـWorker: خليه يقبل الطلبات من دومين موقعك بس، ولو حبيت تحميه زوّد توكن بسيط وتقارنه في الكود. الـWorker العام المفتوح يعني أي حد يقدر يستهلك حصتك.',
  ],
  code: [
    {
      title: 'كود الـWorker الوسيط (الصقه في محرر الـWorker)',
      lang: 'javascript',
      code: `export default {
  async fetch(request, env) {
    const cors = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'content-type',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
    };
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (request.method !== 'POST') return new Response('POST only', { status: 405, headers: cors });

    let body = {};
    try { body = await request.json(); } catch (e) {}
    const model = body.model || '@cf/meta/llama-3-8b-instruct';
    const prompt = body.prompt || '';

    const out = await env.AI.run(model, { prompt });
    return new Response(JSON.stringify(out), {
      headers: { ...cors, 'content-type': 'application/json' },
    });
  },
};`,
    },
  ],
  terms: [
    { ar: 'مفتاح API', en: 'API Key', def: 'نص سري بيعرّف الخدمة مين صاحب الحساب، وبيتحسب عليه الاستخدام.' },
    { ar: 'وسيط', en: 'Proxy', def: 'خدمة صغيرة بتستقبل الطلب من صفحتك وتمرره لخدمة تانية بدالك.' },
    { ar: 'هيادر CORS', en: 'CORS headers', def: 'هيادر بيرجعها السيرفر بتقول للمتصفح: مسموح للصفحة دي تقرا الرد.' },
  ],
  quiz: [
    {
      q: 'إيه أول حاجة تعملها لو زرار اختبار Cloudflare رجّع «المتصفح منع الطلب»؟',
      options: ['أغيّر المفتاح', 'أعمل Worker وسيط وأستخدم رابطه', 'أعيد تشغيل المتصفح'],
      answer: 1,
      why: 'المنع من المتصفح بسبب غياب هيادر CORS، والحل الوحيد وسيط بيضيفها.',
    },
    {
      q: 'مفتاح Groq شكله بيبدأ بإيه؟',
      options: ['gsk_', 'AIza', 'hf_'],
      answer: 0,
      why: 'gsk_ هي بادئة مفاتيح Groq، وAIza لـGoogle، وhf_ لـHugging Face.',
    },
  ],
  exercise: {
    task: 'جهّز مفتاح Groq، وصله بصفحة الإعدادات، وشغّل زرار الاختبار، واكتب النتيجة اللي ظهرت لك.',
    hint: 'لو ظهر 401 راجع المسافات في المفتاح. لو ظهر إن المتصفح منع الطلب راجع إن الموقع على https.',
    solution: 'المفروض تشوف رسالة «المفتاح شغال» وعدد الموديلات، وبعد الحفظ «محفوظ على جهازك».',
  },
  summary: [
    'Groq بيشتغل من المتصفح مباشرة: مفتاح gsk_ وخانة المفتاح واختبار.',
    'Cloudflare محتاج Worker وسيط لأن سيرفره مش بيبعت هيادر CORS.',
    'المفاتيح بتتحفظ في متصفحك بس، ومتحطهاش في الكود ولا في أي مكان عام.',
  ],
}
