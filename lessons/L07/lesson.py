# ZERO TO LLM — الدرس 7: NumPy
# المرحلة: مكتبات البيانات
# التشغيل: python lesson.py
# الاختبار: python test_lesson.py

# ===== مصفوفة وعمليات =====
import numpy as np

a = np.array([1, 2, 3])
b = np.array([10, 20, 30])

print(a + b)
print(a * 2)
print(a.shape)

m = np.array([[1, 2, 3], [4, 5, 6]])
print(m.shape)
print(m.mean())

# ===== ضرب المصفوفات =====
import numpy as np

W = np.array([[2, 0], [0, 3]])  # أوزان
x = np.array([5, 4])            # مدخلات

y = W @ x
print(y)

# نفس النتيجة يدويًا
print([2*5 + 0*4, 0*5 + 3*4])
