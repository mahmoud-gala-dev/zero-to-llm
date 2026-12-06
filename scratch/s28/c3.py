lines = [
    "الضمان سنة واحدة على الأجهزة.",
    "الضمان سنة واحدة على الاجهزة.",
    "الضمان سنة واحدة على الأجهزة.",
    "الشحن مجاني فوق 500 جنيه.",
    "الشحن مجاني فوق ٥٠٠ جنيه.",
]
def norm(t):
    t = t.replace("أ", "ا").replace("ة", "ه").replace("ى", "ي")
    t = t.translate(str.maketrans("٠١٢٣٤٥٦٧٨٩", "0123456789"))
    return " ".join(t.split())
seen, kept = set(), []
for l in lines:
    k = norm(l)
    if k in seen:
        continue
    seen.add(k)
    kept.append(l)
print("before", len(lines), "after", len(kept), "removed", len(lines) - len(kept))
print("kept", kept)
