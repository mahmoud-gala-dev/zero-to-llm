"""مشروع المرحلة 3 — برنامج يحسب خطأ التوقع ويقلله خطوة بخطوة.
بدون أي مكتبة خارجية: كل الحساب مكتوب باليد حتى ترى ما يحدث.
التشغيل: python minimize.py
"""
XS = [1, 2, 3, 4, 5, 6]
YS = [3, 5, 7, 9, 11, 13]  # العلاقة الحقيقية: y = 2x + 1


def mse(w, b):
    """متوسط مربع الخطأ."""
    total = 0.0
    for x, y in zip(XS, YS):
        total += ((w * x + b) - y) ** 2
    return total / len(XS)


def gradients(w, b):
    """مشتقة الخطأ بالنسبة لـ w و b."""
    dw = 0.0
    db = 0.0
    n = len(XS)
    for x, y in zip(XS, YS):
        err = (w * x + b) - y
        dw += 2 * err * x / n
        db += 2 * err / n
    return dw, db


def train(lr=0.02, steps=40):
    w, b = 0.0, 0.0
    history = []
    for step in range(steps + 1):
        history.append((step, w, b, mse(w, b)))
        if step == steps:
            break
        dw, db = gradients(w, b)
        w -= lr * dw
        b -= lr * db
    return w, b, history


def main():
    print("=== قبل التدريب ===")
    print(f"w=0, b=0 -> الخطأ {mse(0, 0):.3f}")

    w, b, history = train()
    print("\n=== أول 5 خطوات ===")
    print("خطوة |     w |     b |    الخطأ")
    for step, ww, bb, loss in history[:5]:
        print(f"{step:5d} | {ww:5.3f} | {bb:5.3f} | {loss:7.3f}")

    print("\n=== آخر خطوة ===")
    step, ww, bb, loss = history[-1]
    print(f"{step:5d} | {ww:5.3f} | {bb:5.3f} | {loss:7.3f}")

    print("\n=== النتيجة ===")
    print("العلاقة الحقيقية: y = 2x + 1")
    print(f"ما تعلمه البرنامج: y = {ww:.2f}x + {bb:.2f}")
    print(f"توقع عند x=10: {ww * 10 + bb:.2f} (الحقيقي 21)")


if __name__ == "__main__":
    main()
