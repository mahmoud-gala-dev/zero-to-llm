# ZERO TO LLM — الدرس 11: الجبر الخطي Linear Algebra
# المرحلة: الرياضيات للذكاء الاصطناعي
# التشغيل: python lesson.py
# الاختبار: python test_lesson.py

# ===== متجهات وضرب نقطي =====
import numpy as np

a = np.array([1, 2, 3])
b = np.array([4, 5, 6])

print("الضرب النقطي:", np.dot(a, b))
print("يدويًا:", 1*4 + 2*5 + 3*6)
print("الطول:", np.linalg.norm(a))

# ===== توقع نموذج بمصفوفة =====
import numpy as np

# 3 عينات، كل عينة لها ميزتان
X = np.array([
    [1, 2],
    [3, 4],
    [5, 6],
])

W = np.array([0.5, 1.5])
b = 2

predictions = X @ W + b
print(predictions)
