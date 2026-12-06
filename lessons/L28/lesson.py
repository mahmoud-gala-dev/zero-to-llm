# ZERO TO LLM — الدرس 28: إعداد بيانات المجال
# المرحلة: تخصيص النموذج بمعلوماتك
# التشغيل: python lesson.py
# الاختبار: python test_lesson.py

# ===== تنظيف وإزالة تكرار =====
import re, hashlib

raw_docs = [
    "  سياسة الإجازة: 15 يومًا سنويًا.  ",
    "سياسة الإجازة: 15 يومًا سنويًا.",
    "سياسة الإجازة: 15 يومًا سنويًا.\n\n",
    "المواعيد: من 9 صباحًا إلى 5 مساءً.",
]

def clean(t):
    t = re.sub(r"\s+", " ", t).strip()
    return t

seen, docs = set(), []
for d in raw_docs:
    c = clean(d)
    h = hashlib.md5(c.encode()).hexdigest()
    if h not in seen:
        seen.add(h)
        docs.append(c)

print(len(raw_docs), "→", len(docs))
print(docs)
