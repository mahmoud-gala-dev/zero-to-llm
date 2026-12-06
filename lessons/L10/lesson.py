# ZERO TO LLM — الدرس 10: أساسيات الرياضيات
# المرحلة: الرياضيات للذكاء الاصطناعي
# التشغيل: python lesson.py
# الاختبار: python test_lesson.py

# ===== دالة بسيطة بلغة Python =====
def y(x):
    w = 2
    b = 1
    return w * x + b

for x in [0, 1, 2, 3, 10]:
    print("x =", x, "→ y =", y(x))

# ===== المتوسط والانحراف =====
import numpy as np

scores = np.array([60, 70, 75, 80, 95])

print("المتوسط:", scores.mean())
print("الانحراف المعياري:", round(scores.std(), 2))
print("أعلى درجة:", scores.max())
