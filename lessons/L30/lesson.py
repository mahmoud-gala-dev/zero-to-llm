# ZERO TO LLM — الدرس 30: بناء RAG
# المرحلة: تخصيص النموذج بمعلوماتك
# التشغيل: python lesson.py
# الاختبار: python test_lesson.py

# ===== RAG بسيط بلا مكتبات خارجية =====
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

docs = [
    "سياسة الإجازة: 15 يومًا سنويًا وتحتاج موافقة المدير.",
    "ساعات العمل من 9 صباحًا إلى 5 مساءً من الأحد للخميس.",
    "التأمين الصحي يغطي الموظف وأسرته بعد ثلاثة أشهر.",
]

vec = TfidfVectorizer()
X = vec.fit_transform(docs)

def retrieve(question, k=1):
    q = vec.transform([question])
    scores = cosine_similarity(q, X)[0]
    best = scores.argsort()[::-1][:k]
    return [(docs[i], round(float(scores[i]), 3)) for i in best]

for text, score in retrieve("كم يوم إجازة؟"):
    print(score, "→", text)

for text, score in retrieve("هل يوجد تأمين؟"):
    print(score, "→", text)
