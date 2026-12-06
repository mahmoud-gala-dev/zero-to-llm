import numpy as np, wave
sr = 16000
# "نطق" آلي: كل مقطع نغمة بتردد مختلف، بينها صمت قصير
specs = [(300, 0.18), (450, 0.15), (380, 0.22), (520, 0.20)]
parts = []
for f, dur in specs:
    n = int(sr * dur)
    t = np.arange(n) / sr
    parts.append(0.4 * np.sin(2 * np.pi * f * t))
    parts.append(np.zeros(int(sr * 0.05)))
sig = np.concatenate(parts)
pcm = (sig * 32767).astype("<i2")
with wave.open("tts_demo.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
    w.writeframes(pcm.tobytes())
print("مقاطع:", len(specs))
print("مدة الصوت:", round(len(sig) / sr, 2), "ثانية")
print("عدد العينات:", len(sig))
print("ترددات مستخدمة:", [f for f, _ in specs])
print("حجم الملف:", len(pcm.tobytes()) // 1024, "كيلوبايت")
