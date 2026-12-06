"""مشروع المرحلة 9 — RAG بسيط يعمل بلا أي خدمة خارجية.
مستندات صغيرة + تقسيم + تمثيل متجهي (TF-IDF) + بحث بالتشابه + إجابة مع مصدر.
التشغيل: python rag.py
"""
import math
import re
from collections import Counter

DOCS = {
    "سياسة الاسترجاع": "يمكن للعميل استرجاع أي منتج خلال 14 يومًا من تاريخ الشراء، بشرط أن يكون المنتج في حالته الأصلية مع الفاتورة.",
    "الشحن": "الشحن داخل مصر يستغرق من يومين إلى أربعة أيام عمل. الشحن مجاني للطلبات فوق 500 جنيه.",
    "الدفع": "نقبل الدفع عند الاستلام، والبطاقات البنكية، والمحافظ الإلكترونية. لا نقبل الشيكات.",
    "الضمان": "جميع الأجهزة الإلكترونية لها ضمان سنة واحدة ضد عيوب الصناعة، ولا يشمل الضمان الكسر أو دخول الماء.",
    "الدعم": "فريق الدعم يعمل من السبت إلى الخميس، من 9 صباحًا حتى 6 مساءً، على الرقم 19999.",
}

CHUNK_WORDS = 18


def clean(text):
    text = re.sub(r"[^\w\s]", " ", text)
    return re.sub(r"\s+", " ", text).strip()


def tokenize(text):
    return clean(text).split()


def chunk_docs(docs):
    chunks = []
    for title, body in docs.items():
        words = tokenize(body)
        for i in range(0, len(words), CHUNK_WORDS):
            part = words[i:i + CHUNK_WORDS]
            if len(part) < 4:
                continue
            chunks.append({"source": title, "text": " ".join(part)})
    return chunks


def build_index(chunks):
    df = Counter()
    for c in chunks:
        for w in set(tokenize(c["text"])):
            df[w] += 1
    n = len(chunks)
    idf = {w: math.log((n + 1) / (d + 1)) + 1 for w, d in df.items()}

    def vector(text):
        tf = Counter(tokenize(text))
        vec = {w: (1 + math.log(f)) * idf.get(w, 1.0) for w, f in tf.items()}
        norm = math.sqrt(sum(v * v for v in vec.values())) or 1.0
        return {w: v / norm for w, v in vec.items()}

    for c in chunks:
        c["vec"] = vector(c["text"])
    return chunks, vector


def cosine(a, b):
    if len(a) > len(b):
        a, b = b, a
    return sum(v * b.get(w, 0.0) for w, v in a.items())


def retrieve(question, chunks, vector, k=2, min_score=0.05):
    qv = vector(question)
    scored = [(cosine(qv, c["vec"]), c) for c in chunks]
    scored.sort(key=lambda t: t[0], reverse=True)
    return [(s, c) for s, c in scored[:k] if s >= min_score]


def answer(question, chunks, vector):
    hits = retrieve(question, chunks, vector)
    if not hits:
        return "لا أعرف — لا توجد معلومة في المستندات المتاحة.", None
    best_score, best = hits[0]
    return f"حسب «{best['source']}»: {best['text']}", best["source"]


def main():
    chunks = chunk_docs(DOCS)
    chunks, vector = build_index(chunks)
    print(f"عدد المستندات: {len(DOCS)} | عدد المقاطع: {len(chunks)}")

    questions = [
        "كم يومًا يستغرق الشحن داخل مصر؟",
        "هل الضمان يشمل كسر الشاشة؟",
        "ما هي مواعيد فريق الدعم؟",
        "هل تبيعون سيارات؟",
    ]
    for q in questions:
        text, source = answer(q, chunks, vector)
        print(f"\nسؤال: {q}")
        print(f"إجابة: {text}")
        if source:
            print(f"المصدر: {source}")


if __name__ == "__main__":
    main()
