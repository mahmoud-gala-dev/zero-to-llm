# ZERO TO LLM — الدرس 8: Pandas
# المرحلة: مكتبات البيانات
# التشغيل: python lesson.py
# الاختبار: python test_lesson.py

# ===== قراءة وتحليل مبيعات =====
import pandas as pd

df = pd.read_csv("sales.csv")
print(df.head())
print(df.shape)

# تنظيف
df = df.dropna()
df = df.drop_duplicates()

# أعلى المنتجات مبيعًا
best = df.groupby("product")["qty"].sum().sort_values(ascending=False)
print(best.head(3))

# ===== تصفية وإحصاءات =====
import pandas as pd

df = pd.DataFrame({
    "product": ["لابتوب", "ماوس", "كيبورد", "شاشة"],
    "price": [9000, 150, 300, 2500],
    "qty": [2, 5, 3, 1],
})

expensive = df[df["price"] > 1000]
print(expensive[["product", "price"]])
print("متوسط السعر:", df["price"].mean())
print("إجمالي الإيراد:", (df["price"] * df["qty"]).sum())
