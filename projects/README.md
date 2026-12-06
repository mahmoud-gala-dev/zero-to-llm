# مشاريع المراحل — كود قابل للتشغيل

كل مرحلة في الكورس لها مشروع كامل يعمل فعليًا. كل مجلد فيه: الكود، `requirements.txt`، `README.md` بخطوات التشغيل، و`expected_output.txt` وهو الناتج الحقيقي من تشغيل الكود (مش مكتوب باليد).

| المرحلة | المشروع | التشغيل | المكتبات |
|---|---|---|---|
| 1 | إدارة متجر بملفات JSON | `cd p1 && python store.py` | بدون |
| 2 | لوحة تحليل بيانات | `cd p2 && pip install -r requirements.txt && python analysis.py` | pandas, matplotlib |
| 3 | تقليل الخطأ خطوة بخطوة | `cd p3 && python minimize.py` | بدون |
| 4 | نموذج يتوقع من بيانات صغيرة | `cd p4 && pip install -r requirements.txt && python train_model.py` | scikit-learn |
| 5 | الرياضيات بالكود | `cd p5 && pip install -r requirements.txt && python linear_algebra.py` | numpy, torch |
| 6 | شبكة عصبية تتعرف على شكلين | `cd p6 && pip install -r requirements.txt && python train_nn.py` | torch |
| 7 | نموذج لغوي صغير يولّد نصًا | `cd p7 && python language_model.py` | بدون |
| 8 | Mini GPT من الصفر | `cd p8 && pip install -r requirements.txt && python mini_gpt.py` | torch |
| 9 | RAG على مستنداتك | `cd p9 && python rag.py` | بدون |
| 10 | المساعد النهائي | `cd p10 && python assistant.py` | pyttsx3 (اختياري) |

## نسخ التشغيل التي استُخدمت
Python 3.10، numpy 2.2.6، pandas 2.3.3، matplotlib 3.10.9، scikit-learn 1.7.2، torch 2.14.1 (CPU).
