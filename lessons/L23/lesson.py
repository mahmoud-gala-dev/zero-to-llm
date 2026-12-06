# ZERO TO LLM — الدرس 23: النماذج اللغوية الأولى
# المرحلة: فهم اللغة داخل الكمبيوتر — NLP
# التشغيل: python lesson.py
# الاختبار: python test_lesson.py

# ===== Bigram يتعلم ويولّد =====
import random
from collections import defaultdict, Counter
random.seed(0)

text = "الذكاء الاصطناعي يتعلم من البيانات. البيانات كثيرة. التعلم يحتاج بيانات."
chars = list(text)

model = defaultdict(Counter)
for a, b in zip(chars, chars[1:]):
    model[a][b] += 1

def generate(start, length=40, temperature=0.8):
    out = start
    cur = start[-1]
    for _ in range(length):
        options = model[cur]
        if not options:
            break
        chars_list = list(options)
        weights = [options[c] ** (1 / temperature) for c in chars_list]
        cur = random.choices(chars_list, weights=weights)[0]
        out += cur
    return out

print(generate("ال", 40, 0.5))
print(generate("ال", 40, 1.2))
