# كتالوج أصوات: نختار صوتًا حسب اللغة والنوع
voices = [
    {"name": "Salma", "lang": "ar-EG", "gender": "female", "style": "neutral"},
    {"name": "Hamed", "lang": "ar-EG", "gender": "male", "style": "neutral"},
    {"name": "Layla", "lang": "ar-SA", "gender": "female", "style": "news"},
    {"name": "Daniel", "lang": "en-US", "gender": "male", "style": "neutral"},
    {"name": "Amira", "lang": "ar-EG", "gender": "female", "style": "cheerful"},
]
def pick(lang, gender=None, style=None):
    out = [v for v in voices if v["lang"] == lang]
    if gender: out = [v for v in out if v["gender"] == gender]
    if style: out = [v for v in out if v["style"] == style]
    return out
ar = pick("ar-EG")
print("أصوات مصرية:", len(ar), [v["name"] for v in ar])
print("مصرية أنثى:", [v["name"] for v in pick("ar-EG", "female")])
print("مصرية أنثى مرحة:", [v["name"] for v in pick("ar-EG", "female", "cheerful")])
print("إنجليزية:", [v["name"] for v in pick("en-US")])
print("لغة غير موجودة:", pick("fr-FR"))
print("إجمالي الأصوات:", len(voices))
