# ZERO TO LLM — الدرس 15: أول نموذج من الصفر
# المرحلة: أساسيات Machine Learning
# التشغيل: python lesson.py
# الاختبار: python test_lesson.py

# ===== نموذج كامل يدويًا =====
import numpy as np

# بيانات: ساعات الدراسة → الدرجة
X = np.array([1, 2, 3, 4, 5], dtype=float)
y = np.array([50, 55, 65, 70, 80], dtype=float)

w, b = 0.0, 0.0
lr = 0.01

for epoch in range(2000):
    pred = w * X + b
    error = pred - y
    loss = (error ** 2).mean()
    grad_w = 2 * (error * X).mean()
    grad_b = 2 * error.mean()
    w -= lr * grad_w
    b -= lr * grad_b
    if epoch % 400 == 0:
        print("epoch", epoch, "loss", round(loss, 2))

print("w =", round(w, 2), "b =", round(b, 2))
print("توقع 6 ساعات:", round(w * 6 + b, 1))
