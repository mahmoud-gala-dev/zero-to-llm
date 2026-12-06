# ZERO TO LLM — الدرس 35: تجميع النظام بالكامل
# المرحلة: المشروع النهائي — My First AI
# التشغيل: python lesson.py
# الاختبار: python test_lesson.py

# ===== تطبيق Gradio كامل =====
# لم يُنفَّذ في بيئة التوثيق: يشغّل سيرفر Gradio دائمًا ويعتمد على دالة retrieve من المرحلة 8 ومفتاح API. لم يُنفَّذ هنا.
# import os, logging
# import gradio as gr
# from dotenv import load_dotenv
# 
# load_dotenv()
# logging.basicConfig(filename="app.log", level=logging.INFO)
# 
# def answer(message, history):
#     try:
#         docs = retrieve(message)          # RAG من المرحلة 8
#         context = "\n".join(d for d, _ in docs)
#         prompt = "أجب من السياق فقط:\n" + context + "\n\nالسؤال: " + message
#         reply = call_model(prompt)          # نموذجك أو نموذج جاهز
#         logging.info("Q=%s | docs=%d", message, len(docs))
#         return reply
#     except Exception as e:
#         logging.exception("failed")
#         return "حدث خطأ، حاول مرة أخرى. التفاصيل في app.log"
# 
# demo = gr.ChatInterface(fn=answer, title="My First AI")
# demo.launch()
