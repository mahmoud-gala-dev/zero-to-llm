context = "الضمان سنة واحدة على الأجهزة الإلكترونية. الشحن مجاني فوق 500 جنيه."
answer = "الضمان سنة واحدة على الأجهزة الإلكترونية."
unsupported = "الضمان سنتان مع استبدال فوري."
def grounded(sentence, ctx):
    words = [w for w in sentence.split() if len(w) > 2]
    hit = sum(1 for w in words if w in ctx)
    return round(hit / len(words), 2)
print("supported score", grounded(answer, context))
print("unsupported score", grounded(unsupported, context))
print("decision", "أجب" if grounded(answer, context) > 0.7 else "قل لا أعرف")
