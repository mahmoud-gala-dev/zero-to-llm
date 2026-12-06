import re
raw = "الذَّكاءُ الاصْطِنَاعِيّ   يتعلم\n\nمن البيانات .  "
def clean(t):
    t = re.sub(r"[\u064B-\u0652]", "", t)
    t = t.replace("أ", "ا").replace("إ", "ا").replace("آ", "ا")
    t = re.sub(r"\s+", " ", t)
    return t.strip()
print("before", repr(raw))
print("after ", repr(clean(raw)))
print("length", len(raw), "->", len(clean(raw)))
