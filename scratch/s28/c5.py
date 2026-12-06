clean = ["الضمان سنة واحدة على الأجهزة الإلكترونية.", "الشحن مجاني فوق 500 جنيه.", "الاسترجاع خلال 14 يومًا."]
noisy = clean + ["الضمان سنة واحدة على الأجهزة الإلكترونية.", "الضمان سنة واحدة على الأجهزة الإلكترونية.", "؟؟؟ ؟؟؟"]
def stats(rows):
    toks = [w for r in rows for w in r.split()]
    return len(rows), len(toks), len(set(toks))
for name, rows in (("clean", clean), ("noisy", noisy)):
    n, total, uniq = stats(rows)
    print(name, "rows", n, "tokens", total, "unique", uniq, "ratio", round(uniq / total, 2))
