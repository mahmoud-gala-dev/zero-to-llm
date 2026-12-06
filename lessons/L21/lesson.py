# ZERO TO LLM — الدرس 21: معالجة النصوص
# المرحلة: فهم اللغة داخل الكمبيوتر — NLP
# التشغيل: python lesson.py
# الاختبار: python test_lesson.py

# ===== تنظيف وتقطيع بسيط =====
import re

text = "  أنا أحب   تعلم الذكاء الاصطناعي!  "

text = text.strip()
text = re.sub(r"\s+", " ", text)
tokens = text.split(" ")
print(tokens)
print("عدد الرموز:", len(tokens))

# ===== مفردات وتحويل ذهاب وعودة =====
tokens = ["أنا", "أحب", "تعلم", "الذكاء"]

vocab = {word: i for i, word in enumerate(sorted(set(tokens)))}
vocab["<UNK>"] = len(vocab)
print(vocab)

ids = [vocab.get(w, vocab["<UNK>"]) for w in tokens]
print("أرقام:", ids)

inv = {i: w for w, i in vocab.items()}
print("النص:", " ".join(inv[i] for i in ids))
