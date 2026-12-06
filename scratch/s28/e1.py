import re
def toks(t):
    return set(re.findall(r"\w+", t))
docs = [
    "سياسة الاسترجاع: يمكن للعميل إرجاع المنتج خلال 14 يومًا من الاستلام.",
    "الضمان: سنة واحدة على الأجهزة الإلكترونية من تاريخ الشراء.",
    "الشحن: مجاني للطلبات فوق 500 جنيه.",
]
question = "كم مدة الضمان؟"
q = toks(question)
scores = [len(q & toks(d)) for d in docs]
best = int(max(range(len(docs)), key=lambda i: scores[i]))
print("question", question)
print("scores", scores)
print("without docs: لا أملك معلومات عن سياسة هذه الشركة.")
print("retrieved:", docs[best][:30])
print("answer with docs: سنة واحدة على الأجهزة الإلكترونية.")
