# من النص إلى وحدات النطق
text = "السلام عليكم ورحمة الله"
words = text.split()
# كل كلمة عربية تقريبًا 2-3 مقاطع؛ نقدّرها بعدد الحركات والحروف الساكنة
def syllables(w):
    return max(1, sum(1 for ch in w if ch in "اأإآوىي") + len(w) // 3)
units = [(w, syllables(w)) for w in words]
print("الكلمات:", len(words))
print("الوحدات الصوتية (تقدير):", sum(u[1] for u in units))
for w, s in units:
    print(f"  {w} -> {s} مقطع")
print("الحروف:", len(text.replace(" ", "")))
