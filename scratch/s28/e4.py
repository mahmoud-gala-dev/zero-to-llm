from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
chunks = [
    "سياسة الاسترجاع يمكن للعميل إرجاع المنتج خلال 14 يومًا",
    "الضمان سنة واحدة على الأجهزة الإلكترونية",
    "الشحن مجاني للطلبات فوق 500 جنيه",
]
query = "كم مدة الضمان على الجهاز؟"
vec = TfidfVectorizer()
X = vec.fit_transform(chunks)
q = vec.transform([query])
sims = cosine_similarity(q, X)[0]
for i, s in enumerate(sims):
    print(i, round(float(s), 3), chunks[i][:25])
print("best", int(sims.argmax()))
