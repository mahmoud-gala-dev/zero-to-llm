"""مشروع المرحلة 2 — لوحة تحليل بيانات بسيطة.
يقرأ مبيعات من CSV، يحسب الإيرادات، ويطبع إحصاءات ويحفظ رسمًا بيانيًا.
التشغيل: python analysis.py
"""
import os
import random

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import pandas as pd

HERE = os.path.dirname(__file__)
DATA = os.path.join(HERE, "data", "sales.csv")
CHART = os.path.join(HERE, "chart.png")

CITIES = ["طنطا", "القاهرة", "الإسكندرية", "المنصورة"]
PRICES = {"شاحن": 150, "سماعة": 320, "كابل USB": 45, "بطارية": 90}


def make_data():
    os.makedirs(os.path.dirname(DATA), exist_ok=True)
    random.seed(7)
    rows = ["order_id,city,product,qty,unit_price"]
    for i in range(1, 61):
        city = random.choice(CITIES)
        product = random.choice(list(PRICES))
        qty = random.randint(1, 6)
        rows.append(f"{i},{city},{product},{qty},{PRICES[product]}")
    with open(DATA, "w", encoding="utf-8") as f:
        f.write("\n".join(rows) + "\n")


def main():
    if not os.path.exists(DATA):
        make_data()

    df = pd.read_csv(DATA)
    df["revenue"] = df["qty"] * df["unit_price"]

    print("=== شكل البيانات ===")
    print(f"عدد الصفوف: {len(df)} | عدد الأعمدة: {len(df.columns)}")
    print(f"قيم مفقودة: {int(df.isna().sum().sum())}")

    print("\n=== الإيراد لكل مدينة ===")
    by_city = df.groupby("city")["revenue"].sum().sort_values(ascending=False)
    for city, total in by_city.items():
        print(f"  {city}: {int(total)} جنيه")

    print("\n=== أعلى منتج مبيعًا ===")
    by_product = df.groupby("product")["revenue"].sum().sort_values(ascending=False)
    print(f"  {by_product.index[0]} بإيراد {int(by_product.iloc[0])} جنيه")

    print("\n=== إحصاءات سريعة ===")
    print(f"  متوسط الفاتورة: {df['revenue'].mean():.1f} جنيه")
    print(f"  وسيط الفاتورة: {df['revenue'].median():.1f} جنيه")
    print(f"  أكبر فاتورة: {int(df['revenue'].max())} جنيه")

    fig, ax = plt.subplots(figsize=(7, 4))
    by_city.plot(kind="bar", ax=ax, color="#f0a13a")
    ax.set_title("Revenue by city")
    ax.set_xlabel("City")
    ax.set_ylabel("Revenue (EGP)")
    fig.tight_layout()
    fig.savefig(CHART, dpi=120)
    print(f"\nتم حفظ الرسم في: {CHART}")


if __name__ == "__main__":
    main()
