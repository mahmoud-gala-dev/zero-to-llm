# ZERO TO LLM — الدرس 6: الملفات والبرمجة الكائنية
# المرحلة: تعلّم Python من الصفر
# التشغيل: python lesson.py
# الاختبار: python test_lesson.py

# ===== حفظ وقراءة JSON =====
import json

products = [{"name": "لابتوب", "price": 9000}]

with open("products.json", "w", encoding="utf-8") as f:
    json.dump(products, f, ensure_ascii=False, indent=2)

with open("products.json", "r", encoding="utf-8") as f:
    loaded = json.load(f)

print(loaded[0]["name"])

# ===== صنف Customer =====
class Customer:
    def __init__(self, name, balance=0):
        self.name = name
        self.balance = balance

    def deposit(self, amount):
        self.balance += amount
        return self.balance

c = Customer("أحمد", 500)
print(c.name, c.balance)
print(c.deposit(250))
