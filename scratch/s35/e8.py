# اختبار الإجابات على مجموعة أسئلة معروفة
cases = [
    ("عاصمة مصر", "القاهرة"),
    ("إيه هو الـ LLM؟", "نموذج لغوي كبير"),
    ("كام يوم الشحن؟", "من يومين إلى خمسة أيام"),
]
def bot(q):
    return {"عاصمة مصر": "القاهرة", "إيه هو الـ LLM؟": "الـ LLM هو نموذج لغوي كبير", "كام يوم الشحن؟": "خمسة أيام"}[q]
def check(q, expected):
    got = bot(q)
    return expected in got, got
passed = 0
for q, exp in cases:
    ok, got = check(q, exp)
    passed += ok
    print(f"{'✓' if ok else '✗'} {q} -> {got}")
print(f"النتيجة: {passed}/{len(cases)} = {round(passed/len(cases)*100)}%")
