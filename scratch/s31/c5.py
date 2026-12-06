import wave, struct
sr = 8000
frames = b"".join(struct.pack("<h", int(8000 * __import__("math").sin(2 * 3.14159 * 440 * i / sr))) for i in range(sr // 4))
with wave.open("play_demo.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
    w.writeframes(frames)
with wave.open("play_demo.wav", "rb") as w:
    print("قنوات:", w.getnchannels())
    print("معدل:", w.getframerate())
    print("إطارات:", w.getnframes())
    print("مدة:", round(w.getnframes() / w.getframerate(), 2), "ثانية")
print("حجم الملف:", len(frames) + 44, "بايت تقريبًا")
print("للتشغيل على سطح المكتب: afplay play_demo.wav (ماك) أو aplay play_demo.wav (لينكس)")
print("داخل المتصفح: new Audio('/play_demo.wav').play()")
