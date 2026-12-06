# ZERO TO LLM — الدرس 12: التفاضل والمشتقات
# المرحلة: الرياضيات للذكاء الاصطناعي
# التشغيل: python lesson.py
# الاختبار: python test_lesson.py

# ===== مشتقة عددية =====
def f(x):
    return x ** 2

x = 3
h = 0.0001
slope = (f(x + h) - f(x)) / h
print("المشتقة التقريبية عند 3:", round(slope, 3))
print("القيمة الحقيقية 2x =", 2 * x)

# ===== تعديل وزن يدويًا =====
w = 0.0
x, y_true = 2, 10
lr = 0.05

for step in range(5):
    y_pred = w * x
    loss = (y_pred - y_true) ** 2
    grad = 2 * (y_pred - y_true) * x
    w = w - lr * grad
    print("خطوة", step, "w =", round(w, 3), "loss =", round(loss, 2))

print("الوزن النهائي:", round(w, 3))
