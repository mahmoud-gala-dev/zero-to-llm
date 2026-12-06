# ZERO TO LLM — الدرس 3: الشروط والحلقات
# المرحلة: تعلّم Python من الصفر
# التشغيل: python lesson.py
# الاختبار: python test_lesson.py
# ملاحظة: البرنامج يطلب إدخالًا منك. جرّب القيم: 82،

# ===== درجة الطالب =====
score = int(input("اكتب درجتك: "))

if score >= 90:
    print("ممتاز")
elif score >= 70:
    print("جيد جدًا")
elif score >= 50:
    print("ناجح")
else:
    print("راسب، راجع وحاول مرة أخرى")

# ===== حلقة for ومجموع =====
total = 0
for i in range(1, 6):
    total = total + i
    print("الخطوة", i, "المجموع", total)

print("الناتج النهائي:", total)
