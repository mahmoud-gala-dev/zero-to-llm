# ZERO TO LLM — الدرس 31: فهم الصوت رقميًا
# المرحلة: إضافة الصوت Voice AI
# التشغيل: python lesson.py
# الاختبار: python test_lesson.py

# ===== تسجيل وحفظ =====
# لم يُنفَّذ في بيئة التوثيق: يحتاج ميكروفونًا حقيقيًا. بيئة التوثيق سيرفر بلا جهاز صوت (PortAudio غير متاح)، فالتسجيل لا يمكن أن يعمل هنا.
# import sounddevice as sd
# from scipy.io.wavfile import write
# 
# sr = 16000
# seconds = 3
# print("تحدث الآن...")
# audio = sd.rec(int(seconds * sr), samplerate=sr, channels=1, dtype="int16")
# sd.wait()
# write("voice.wav", sr, audio)
# print("تم الحفظ:", audio.shape)

# ===== سبكتروجرام =====
import matplotlib.pyplot as plt
from scipy.io.wavfile import read

sr, data = read("voice.wav")
plt.specgram(data, Fs=sr, cmap="magma")
plt.title("Spectrogram")
plt.xlabel("الزمن")
plt.ylabel("التردد")
plt.savefig("spec.png", dpi=150)
