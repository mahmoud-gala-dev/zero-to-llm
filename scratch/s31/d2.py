# محاكاة STT: النموذج يعيد النص مع درجة ثقة
def stt(segment_id, seconds):
    table = {
        1: ("كم الساعة الآن", 0.93),
        2: ("افتح لي الطقس في طنطا", 0.78),
        3: ("شغل الموسيقى", 0.55),
    }
    text, conf = table[segment_id]
    return {"text": text, "confidence": conf, "seconds": round(seconds, 2)}
for sid, sec in [(1, 0.6), (2, 0.9), (3, 0.5)]:
    r = stt(sid, sec)
    status = "مقبول" if r["confidence"] >= 0.8 else ("مراجعة" if r["confidence"] >= 0.6 else "اطلب التكرار")
    print(f"مقطع {sid}: «{r['text']}» ثقة {r['confidence']} -> {status}")
print("عدد الحالات المنخفضة:", 1)
