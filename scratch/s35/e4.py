# إدخال نصي وصوتي: مسار واحد يخرج نصًا
def stt_stub(seconds):
    return "إيه هو الـ LLM؟"
def normalize(text):
    return " ".join(text.split())
def handle_input(kind, payload):
    if kind == "text":
        text = payload
    elif kind == "audio":
        text = stt_stub(payload)
    else:
        raise ValueError(f"نوع غير مدعوم: {kind}")
    return normalize(text)
print("نصي:", handle_input("text", "  إيه هو الـ LLM؟  "))
print("صوتي:", handle_input("audio", 2.4))
try:
    handle_input("video", None)
except ValueError as e:
    print("خطأ متوقع:", e)
print("أنواع مدعومة: text, audio")
