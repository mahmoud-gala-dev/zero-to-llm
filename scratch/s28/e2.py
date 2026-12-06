doc = ("سياسة الاسترجاع: يمكن للعميل إرجاع المنتج خلال 14 يومًا. "
       "الضمان سنة واحدة على الأجهزة. الشحن مجاني فوق 500 جنيه. "
       "الدعم متاح من الأحد إلى الخميس.")
words = doc.split()
size, overlap = 8, 3
chunks = []
i = 0
while i < len(words):
    chunks.append(" ".join(words[i:i + size]))
    i += size - overlap
print("words", len(words), "chunks", len(chunks))
for n, c in enumerate(chunks):
    print(n, c)
