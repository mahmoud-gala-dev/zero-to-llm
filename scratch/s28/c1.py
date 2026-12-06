docs = [
    {"id": 1, "text": "سياسة الاسترجاع: يمكن للعميل إرجاع المنتج خلال 14 يومًا.", "source": "policy.md", "license": "internal"},
    {"id": 2, "text": "مواعيد العمل من الأحد إلى الخميس، من 9 صباحًا إلى 5 مساءً.", "source": "faq.md", "license": "internal"},
    {"id": 3, "text": "الضمان سنة واحدة على الأجهزة الإلكترونية.", "source": "warranty.md", "license": "internal"},
]
print("docs", len(docs))
print("chars total", sum(len(d["text"]) for d in docs))
print("licensed", [d["license"] for d in docs])
print("first source", docs[0]["source"], "|", docs[0]["text"][:25])
