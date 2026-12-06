from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
chunks = [
    "سياسة الاسترجاع يمكن للعميل إرجاع المنتج خلال 14 يومًا",
    "الضمان سنة واحدة على الأجهزة الإلكترونية",
    "الشحن مجاني للطلبات فوق 500 جنيه",
]
query = "هل الشحن مجاني؟"
vec = TfidfVectorizer()
X = vec.fit_transform(chunks)
sims = cosine_similarity(vec.transform([query]), X)[0]
order = sims.argsort()[::-1][:1]
for i in order:
    print("retrieved", int(i), round(float(sims[i]), 3))
    print("text", chunks[i])
