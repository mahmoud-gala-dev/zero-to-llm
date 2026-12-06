# ZERO TO LLM — الدرس 33: تحويل النص إلى كلام TTS
# المرحلة: إضافة الصوت Voice AI
# التشغيل: python lesson.py
# الاختبار: python test_lesson.py

# ===== نطق نص عربي =====
# لم يُنفَّذ في بيئة التوثيق: يحتاج محرك نطق مثبتًا على الجهاز (eSpeak على لينكس، أو أصوات النظام على ماك). المحرك غير موجود في بيئة التوثيق.
# import pyttsx3
# 
# engine = pyttsx3.init()
# engine.setProperty("rate", 150)
# 
# for v in engine.getProperty("voices"):
#     print(v.id, v.name, v.languages)
# 
# engine.save_to_file("مرحبا بك في كورس من الصفر إلى نموذج ذكاء اصطناعي", "out.wav")
# engine.runAndWait()
# print("تم إنشاء out.wav")
