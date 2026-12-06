import re
raw = "السَّلامُ عَلَيكُم، كَيفَ حالُك؟"
def normalize(t):
    t = re.sub(r"[\u064B-\u0652]", "", t)
    t = t.replace("أ", "ا").replace("إ", "ا").replace("آ", "ا")
    t = t.replace("؟", "?").replace("،", ",")
    return t
print("raw  ", raw)
print("clean", normalize(raw))
print("words", len(normalize(raw).split()))
