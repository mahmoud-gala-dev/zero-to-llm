import numpy as np, wave
sr = 16000
def tts(text):
    # مدة تقديرية: 14 حرفًا في الثانية
    sec = max(0.4, len(text) / 14)
    n = int(sr * sec)
    t = np.arange(n) / sr
    f = 180 + (len(text) % 7) * 12   # نغمة تتغير مع طول النص (توضيحي فقط)
    sig = 0.3 * np.sin(2 * np.pi * f * t) * np.hanning(n)
    return sig
for txt in ["الساعة الآن خمسة وسبعة وأربعين.", "الجو في طنطا تسعة عشر درجة وصافٍ."]:
    sig = tts(txt)
    print(f"«{txt}» -> {round(len(sig)/sr, 2)}s، {len(sig)} عينة")
sig = np.concatenate([tts("الساعة الآن خمسة وسبعة وأربعين."), np.zeros(int(sr*0.2)), tts("الجو في طنطا تسعة عشر درجة وصافٍ.")])
pcm = (sig / max(1e-9, np.abs(sig).max()) * 0.9 * 32767).astype("<i2")
with wave.open("reply.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(pcm.tobytes())
print("الملف الكامل:", round(len(sig)/sr, 2), "ثانية،", len(pcm.tobytes())//1024, "كيلوبايت")
