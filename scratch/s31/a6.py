import wave, numpy as np
sr = 8000
t = np.linspace(0, 0.25, sr // 4, endpoint=False)
sig = (0.5 * np.sin(2 * np.pi * 440 * t) * 32767).astype(np.int16)
with wave.open("/tmp/tone.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
    w.writeframes(sig.tobytes())
with wave.open("/tmp/tone.wav", "rb") as r:
    print("channels", r.getnchannels(), "rate", r.getframerate(), "frames", r.getnframes())
    data = np.frombuffer(r.readframes(r.getnframes()), dtype=np.int16)
print("read samples", len(data), "peak", int(np.abs(data).max()))
print("downsample x2 ->", len(data[::2]), "samples")
