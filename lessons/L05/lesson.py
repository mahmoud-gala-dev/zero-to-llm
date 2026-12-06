# ZERO TO LLM — الدرس 5: الدوال وتنظيم الكود
# المرحلة: تعلّم Python من الصفر
# التشغيل: python lesson.py
# الاختبار: python test_lesson.py

# ===== دالة بحساب وإرجاع =====
def price_after_discount(price, percent):
    discount = price * percent / 100
    return price - discount

print(price_after_discount(250, 20))
print(price_after_discount(1000, 15))

# ===== استخدام مكتبة جاهزة =====
import math

radius = 5
area = math.pi * radius ** 2
print("مساحة الدائرة:", round(area, 2))
print("الجذر التربيعي لـ 81:", math.sqrt(81))
