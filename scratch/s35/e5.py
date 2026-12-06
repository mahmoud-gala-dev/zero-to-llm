# مخرجات نصية وصوتية من نفس الرد
import numpy as np
sr = 16000
def tts_stub(text):
    sec = max(0.3, len(text) / 14)
    return np.zeros(int(sr * sec))
def respond(text):
    reply = f"الرد: {text}"
    audio = tts_stub(reply)
    return {"text": reply, "audio_seconds": round(len(audio) / sr, 2), "samples": len(audio)}
for q in ["إيه هو الـ LLM؟", "شكرًا"]:
    r = respond(q)
    print(f"سؤال: {q}\n  نص: {r['text']}\n  صوت: {r['audio_seconds']}s ({r['samples']} عينة)")
print("نسبة الصوت للنص:", round(16000 / 14))
