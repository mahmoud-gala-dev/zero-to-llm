# ZERO TO LLM — الدرس 34: بناء المساعد الصوتي
# المرحلة: إضافة الصوت Voice AI
# التشغيل: python lesson.py
# الاختبار: python test_lesson.py

# ===== الحلقة الكاملة =====
# لم يُنفَّذ في بيئة التوثيق: يجمع الميكروفون وWhisper ومحرك النطق، وكلها غير متاحة في بيئة التوثيق.
# import time, whisper, pyttsx3, sounddevice as sd
# from scipy.io.wavfile import write
# 
# sr = 16000
# stt = whisper.load_model("small")
# 
# def listen(seconds=4):
#     audio = sd.rec(int(seconds * sr), samplerate=sr, channels=1, dtype="int16")
#     sd.wait()
#     write("in.wav", sr, audio)
#     return stt.transcribe("in.wav", language="ar")["text"].strip()
# 
# def think(text):
#     return "قلت لي: " + text + ". هذا رد تجريبي من المساعد."
# 
# def speak(text):
#     e = pyttsx3.init()
#     e.setProperty("rate", 150)
#     e.save_to_file(text, "out.wav")
#     e.runAndWait()
# 
# start = time.time()
# user_text = listen()
# reply = think(user_text)
# speak(reply)
# print("النص:", user_text)
# print("الرد:", reply)
# print("الزمن الكلي:", round(time.time() - start, 2), "ثانية")
