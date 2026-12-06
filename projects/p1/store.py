"""مشروع المرحلة 1 — برنامج إدارة متجر.
يحفظ المنتجات والمبيعات في ملفات JSON ويحسب تقارير بسيطة.
التشغيل: python store.py
"""
import json
import os

DATA_DIR = os.path.join(os.path.dirname(__file__), "data")
PRODUCTS = os.path.join(DATA_DIR, "products.json")
SALES = os.path.join(DATA_DIR, "sales.json")

SEED_PRODUCTS = [
    {"name": "شاحن", "price": 150.0, "qty": 20},
    {"name": "سماعة", "price": 320.0, "qty": 8},
    {"name": "كابل USB", "price": 45.0, "qty": 50},
]


def _ensure_files():
    os.makedirs(DATA_DIR, exist_ok=True)
    if not os.path.exists(PRODUCTS):
        save_json(PRODUCTS, SEED_PRODUCTS)
    if not os.path.exists(SALES):
        save_json(SALES, [])


def load_json(path, default):
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        return default


def save_json(path, data):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)


def find(products, name):
    for p in products:
        if p["name"] == name:
            return p
    return None


def add_product(name, price, qty):
    products = load_json(PRODUCTS, [])
    if find(products, name):
        raise ValueError(f"المنتج موجود بالفعل: {name}")
    products.append({"name": name, "price": float(price), "qty": int(qty)})
    save_json(PRODUCTS, products)
    return products


def sell(name, count):
    products = load_json(PRODUCTS, [])
    product = find(products, name)
    if product is None:
        raise KeyError(f"لا يوجد منتج بهذا الاسم: {name}")
    if product["qty"] < count:
        raise ValueError(f"المخزون لا يكفي: متاح {product['qty']} فقط")
    product["qty"] -= count
    save_json(PRODUCTS, products)

    sales = load_json(SALES, [])
    sales.append({"name": name, "count": count, "unit_price": product["price"],
                  "total": round(product["price"] * count, 2)})
    save_json(SALES, sales)
    return product["price"] * count


def total_revenue():
    return round(sum(s["total"] for s in load_json(SALES, [])), 2)


def top_sellers(n=3):
    totals = {}
    for s in load_json(SALES, []):
        totals[s["name"]] = totals.get(s["name"], 0) + s["count"]
    return sorted(totals.items(), key=lambda kv: kv[1], reverse=True)[:n]


def report():
    products = load_json(PRODUCTS, [])
    print("=== تقرير المتجر ===")
    print(f"عدد المنتجات: {len(products)}")
    print(f"إجمالي الإيرادات: {total_revenue()} جنيه")
    print("أعلى 3 منتجات مبيعًا:")
    for i, (name, count) in enumerate(top_sellers(3), start=1):
        print(f"  {i}. {name}: {count} قطعة")
    print("المخزون المتبقي:")
    for p in products:
        flag = "  (كمية قليلة)" if p["qty"] <= 5 else ""
        print(f"  - {p['name']}: {p['qty']} قطعة{flag}")


if __name__ == "__main__":
    _ensure_files()
    sell("شاحن", 3)
    sell("كابل USB", 12)
    sell("سماعة", 2)
    add_product("بطارية", 90.0, 15)
    sell("بطارية", 4)
    report()
