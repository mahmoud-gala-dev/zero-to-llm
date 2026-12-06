# تجهيز الرد للنطق: جمل قصيرة، بلا رموز، بحد أقصى للطول
raw = "الساعة الآن 5:47 مساءً. هل تريد أن أضبط منبهًا؟ الجو 19 درجة."
def for_speech(t, max_chars=60):
    t = t.replace("؟", ".").replace("5:47", "خمسة وسبعة وأربعين")
    parts = [p.strip() for p in t.split(".") if p.strip()]
    out, cur = [], ""
    for p in parts:
        if len(cur) + len(p) + 2 <= max_chars:
            cur = (cur + ". " + p).strip(". ")
        else:
            out.append(cur + "."); cur = p
    if cur: out.append(cur + ".")
    return out
chunks = for_speech(raw)
print("نص أصلي:", len(raw), "حرفًا")
print("جمل للنطق:", len(chunks))
for i, c in enumerate(chunks, 1):
    print(f"  {i}. {c} ({len(c)} حرفًا)")
print("تقدير مدة النطق:", round(sum(len(c) for c in chunks) / 14, 2), "ثانية")
