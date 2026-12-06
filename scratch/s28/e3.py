from sklearn.feature_extraction.text import TfidfVectorizer
chunks = [
    "سياسة الاسترجاع يمكن للعميل إرجاع المنتج خلال 14 يومًا",
    "الضمان سنة واحدة على الأجهزة الإلكترونية",
    "الشحن مجاني للطلبات فوق 500 جنيه",
]
vec = TfidfVectorizer()
X = vec.fit_transform(chunks)
print("matrix", X.shape)
print("vocab", len(vec.vocabulary_))
print("row0 non zero", X[0].nnz)
terms = vec.get_feature_names_out()
print("terms", list(terms[:6]))
