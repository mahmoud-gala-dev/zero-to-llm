# ZERO TO LLM — الدرس 4: القوائم والقواميس
# المرحلة: تعلّم Python من الصفر
# التشغيل: python lesson.py
# الاختبار: python test_lesson.py

# ===== قائمة أسماء =====
names = ["أحمد", "سارة", "علي"]
names.append("منى")
print(names)
print("أول اسم:", names[0])
print("عدد الأسماء:", len(names))

# ===== بيانات عملاء: قائمة من قواميس =====
customers = [
    {"name": "أحمد", "city": "القاهرة", "balance": 1200},
    {"name": "سارة", "city": "طنطا", "balance": 800},
]

for c in customers:
    print(c["name"], "من", c["city"], "رصيده", c["balance"])

total = sum(c["balance"] for c in customers)
print("إجمالي الأرصدة:", total)
