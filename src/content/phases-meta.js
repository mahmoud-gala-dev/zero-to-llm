// بيانات مشاريع المراحل: مسار المشروع في المستودع، ملفاته، أمر التشغيل، وما لا يشمله.
export const REPO = 'https://github.com/mahmoud-gala-dev/zero-to-llm'
export const BRANCH = 'main'

export const phaseMeta = {
  p1: {
    repoPath: 'projects/p1',
    files: ['store.py', 'data/products.json', 'data/sales.json', 'expected_output.txt', 'README.md', 'requirements.txt'],
    run: ['cd projects/p1', 'python store.py'],
    libs: 'بدون مكتبات خارجية (Python 3.8+)',
    notIncluded: [
      'لا توجد واجهة رسومية — كل التعامل من الطرفية.',
      'لا توجد قاعدة بيانات حقيقية — التخزين في ملفات JSON.',
      'لا يوجد تسجيل مستخدمين ولا صلاحيات.',
      'لا توجد اختبارات آلية في هذه المرحلة (تبدأ من المرحلة 4).',
    ],
  },
  p2: {
    repoPath: 'projects/p2',
    files: ['analysis.py', 'data/sales.csv', 'chart.png', 'expected_output.txt', 'README.md', 'requirements.txt'],
    run: ['cd projects/p2', 'pip install -r requirements.txt', 'python analysis.py'],
    libs: 'pandas + matplotlib',
    notIncluded: [
      'لا يوجد تنظيف متقدم للبيانات (نصوص عربية، تواريخ، قيم شاذة معقدة).',
      'لا توجد لوحة تفاعلية — الرسم صورة PNG ثابتة.',
      'لا يوجد اتصال بقاعدة بيانات حقيقية.',
      'لا يوجد نموذج تعلم آلي هنا — التحليل وصفي فقط.',
    ],
  },
  p3: {
    repoPath: 'projects/p3',
    files: ['minimize.py', 'expected_output.txt', 'README.md', 'requirements.txt'],
    run: ['cd projects/p3', 'python minimize.py'],
    libs: 'بدون مكتبات خارجية',
    notIncluded: [
      'لا يوجد تدريب على بيانات حقيقية — بيانات المثال صغيرة ومثالية.',
      'لا توجد مكتبات تعلم آلي — كل الحساب مكتوب باليد.',
      'لا يوجد تحقق على بيانات منفصلة.',
      'لا يوجد تعامل مع أكثر من ميزة واحدة.',
    ],
  },
  p4: {
    repoPath: 'projects/p4',
    files: ['train_model.py', 'expected_output.txt', 'README.md', 'requirements.txt'],
    run: ['cd projects/p4', 'pip install -r requirements.txt', 'python train_model.py'],
    libs: 'scikit-learn + numpy',
    notIncluded: [
      'لا يوجد ضبط معاملات (grid search) ولا تحقق متقاطع متقدم.',
      'لا توجد معالجة نصوص أو صور — البيانات رقمية جاهزة.',
      'لا يوجد نشر للنموذج كخدمة.',
      'لا يوجد تحليل عميق للأخطاء أو تحيز البيانات.',
    ],
  },
  p5: {
    repoPath: 'projects/p5',
    files: ['linear_algebra.py', 'expected_output.txt', 'README.md', 'requirements.txt'],
    run: ['cd projects/p5', 'pip install -r requirements.txt', 'python linear_algebra.py'],
    libs: 'numpy + torch',
    notIncluded: [
      'لا يوجد تدريب شبكة عصبية — العمليات الرياضية فقط.',
      'لا يوجد تعامل مع أبعاد كبيرة أو بيانات حقيقية.',
      'لا توجد مقارنة أداء بين المعالج وكرت الرسوميات.',
      'لا يوجد اشتقاق يدوي لكل حالة — الاعتماد على autograd.',
    ],
  },
  p6: {
    repoPath: 'projects/p6',
    files: ['train_nn.py', 'model.pt', 'expected_output.txt', 'README.md', 'requirements.txt'],
    run: ['cd projects/p6', 'pip install -r requirements.txt', 'python train_nn.py'],
    libs: 'torch',
    notIncluded: [
      'لا يستخدم MNIST الحقيقي (يحتاج تنزيل) — يولّد صورًا بسيطة بدلًا منه.',
      'لا توجد شبكة تلافيفية (CNN) — شبكة خطية بسيطة.',
      'لا يوجد ضبط معاملات ولا مقارنة بين معماريات.',
      'لا يوجد تحويل النموذج ليعمل على الهاتف أو في المتصفح.',
    ],
  },
  p7: {
    repoPath: 'projects/p7',
    files: ['language_model.py', 'expected_output.txt', 'README.md', 'requirements.txt'],
    run: ['cd projects/p7', 'python language_model.py'],
    libs: 'بدون مكتبات خارجية',
    notIncluded: [
      'النموذج يعرف الحرف السابق فقط (Bigram) — لا يفهم معنى بعيد المدى.',
      'لا يوجد Embedding ولا Attention ولا تدريب عصبي.',
      'لا توجد مفردات على مستوى الكلمات أو المقاطع الفرعية.',
      'لا يوجد تقييم بمعيار قياسي مثل perplexity.',
    ],
  },
  p8: {
    repoPath: 'projects/p8',
    files: ['mini_gpt.py', 'mini_gpt.pt', 'expected_output.txt', 'README.md', 'requirements.txt'],
    run: ['cd projects/p8', 'pip install -r requirements.txt', 'python mini_gpt.py'],
    libs: 'torch',
    notIncluded: [
      'النموذج صغير جدًا (42 ألف معامل) — ينتج جملًا قصيرة لا حوارًا.',
      'لا يوجد ترميز BPE — الترميز حرفي فقط.',
      'لا يوجد ضبط دقيق ولا تعليمات (instruction tuning).',
      'لا يوجد تقييم آلي للجودة ولا مجموعة تحقق منفصلة.',
    ],
  },
  p9: {
    repoPath: 'projects/p9',
    files: ['rag.py', 'expected_output.txt', 'README.md', 'requirements.txt'],
    run: ['cd projects/p9', 'python rag.py'],
    libs: 'بدون مكتبات خارجية (TF-IDF مكتوب باليد)',
    notIncluded: [
      'لا توجد متجهات دلالية حقيقية — البحث بكلمات مشتركة (TF-IDF).',
      'لا يوجد نموذج لغوي يولّد الإجابة — الإجابة مقطع مسترجع مع مصدره.',
      'لا توجد قاعدة متجهات ولا فهرسة على نطاق كبير.',
      'لا يوجد تقييم كمي للاسترجاع ولا معالجة ملفات PDF.',
    ],
  },
  p10: {
    repoPath: 'projects/p10',
    files: ['assistant.py', 'expected_output.txt', 'README.md', 'requirements.txt'],
    run: ['cd projects/p10', 'python assistant.py', "python assistant.py 'الكورس فيه كام مرحلة؟'"],
    libs: 'بدون مكتبات إلزامية — pyttsx3 اختياري للصوت',
    notIncluded: [
      'لا يوجد إدخال صوتي حقيقي (STT) — الإدخال نصي.',
      'الصوت اختياري ويعتمد على pyttsx3 فقط.',
      'لا يوجد نموذج لغوي حقيقي — الاسترجاع من مستندات صغيرة.',
      'لا توجد واجهة ويب ولا حفظ للمحادثات في هذه النسخة.',
    ],
  },
}
