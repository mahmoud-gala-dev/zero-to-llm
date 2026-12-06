# ZERO TO LLM — الدرس 9: Matplotlib
# المرحلة: مكتبات البيانات
# التشغيل: python lesson.py
# الاختبار: python test_lesson.py

# ===== خط وأعمدة =====
import matplotlib.pyplot as plt

months = ["يناير", "فبراير", "مارس", "أبريل"]
sales = [120, 150, 130, 180]

plt.plot(months, sales, marker="o")
plt.title("المبيعات خلال الأشهر")
plt.xlabel("الشهر")
plt.ylabel("عدد القطع")
plt.savefig("line.png", dpi=150)
plt.show()

# ===== علاقة بين متغيرين =====
import matplotlib.pyplot as plt

ad_spend = [10, 20, 30, 40, 50, 60]
revenue = [100, 190, 280, 410, 480, 590]

plt.scatter(ad_spend, revenue)
plt.title("العلاقة بين الإعلان والإيراد")
plt.xlabel("الإنفاق على الإعلان")
plt.ylabel("الإيراد")
plt.savefig("scatter.png", dpi=150)
