"""مشروع المرحلة 7 — نموذج صغير يتعلم من نص ويولّد نصًا جديدًا.
بدون مكتبات: ترميز حرفي + نموذج Bigram + توليد مع Temperature.
التشغيل: python language_model.py
"""
import random
from collections import defaultdict

CORPUS = (
    "الذكاء الاصطناعي يتعلم من البيانات. "
    "النموذج يتعلم من البيانات أنماطًا. "
    "البيانات الجيدة تعطي نموذجًا جيدًا. "
    "النموذج يتوقع الرمز التالي في النص. "
    "كل تدريب يحتاج بيانات نظيفة. "
)


def build_vocab(text):
    chars = sorted(set(text))
    stoi = {c: i for i, c in enumerate(chars)}
    itos = {i: c for c, i in stoi.items()}
    return stoi, itos


def build_bigram(text):
    counts = defaultdict(lambda: defaultdict(int))
    for a, b in zip(text, text[1:]):
        counts[a][b] += 1
    return counts


def sample_next(counts, ch, temperature=1.0):
    nxt = counts.get(ch)
    if not nxt:
        return " "
    items = list(nxt.items())
    chars = [c for c, _ in items]
    weights = [n ** (1.0 / max(temperature, 0.01)) for _, n in items]
    return random.choices(chars, weights=weights, k=1)[0]


def generate(counts, start, length=80, temperature=1.0, seed=0):
    random.seed(seed)
    out = [start]
    ch = start
    for _ in range(length):
        ch = sample_next(counts, ch, temperature)
        out.append(ch)
    return "".join(out)


def main():
    stoi, itos = build_vocab(CORPUS)
    print("=== المفردات ===")
    print(f"عدد الرموز المختلفة: {len(stoi)}")
    print(f"عدد حروف النص: {len(CORPUS)}")

    counts = build_bigram(CORPUS)
    print(f"عدد الأزواج (bigrams) المختلفة: {sum(len(v) for v in counts.values())}")

    print("\n=== توليد بـ temperature = 0.5 (متحفظ) ===")
    print(generate(counts, "ا", 70, 0.5, seed=1))

    print("\n=== توليد بـ temperature = 1.5 (عشوائي أكثر) ===")
    print(generate(counts, "ا", 70, 1.5, seed=1))

    print("\nملاحظة: النموذج يعرف الحرف التالي فقط، ولهذا النص يشبه اللغة شكلاً ولا يحمل معنى بعيدًا.")


if __name__ == "__main__":
    main()
