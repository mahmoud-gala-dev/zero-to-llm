# ZERO TO LLM — الدرس 2: المتغيرات وأنواع البيانات
# المرحلة: تعلّم Python من الصفر
# التشغيل: python lesson.py
# الاختبار: python test_lesson.py
# ملاحظة: البرنامج يطلب إدخالًا منك. جرّب القيم: 250، 20،

# ===== متغيرات من كل نوع =====
name = "محمود"
age = 38
height = 1.75
is_programmer = True

print(name, age, height, is_programmer)
print(type(age))
print(type(height))

# ===== حاسبة سعر بعد الخصم =====
price = float(input("سعر المنتج: "))
discount = float(input("نسبة الخصم %: "))

final_price = price - (price * discount / 100)
print("السعر بعد الخصم:", final_price)
