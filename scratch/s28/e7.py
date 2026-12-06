context = "الضمان سنة واحدة على الأجهزة الإلكترونية"
question = "كم مدة الضمان؟"
prompt = f"""أنت مساعد خدمة عملاء. أجب من المعلومات التالية فقط.
المعلومات:
{context}
السؤال: {question}
الجواب:"""
print(prompt)
print("----")
print("lines", len(prompt.splitlines()), "words", len(prompt.split()))
