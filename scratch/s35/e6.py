# حفظ المحادثات في ملف JSONL
import json, os
path = "chat_log.jsonl"
if os.path.exists(path): os.remove(path)
def save(turn):
    with open(path, "a", encoding="utf-8") as f:
        f.write(json.dumps(turn, ensure_ascii=False) + "\n")
save({"role": "user", "text": "أهلاً"})
save({"role": "assistant", "text": "أهلاً بك"})
save({"role": "user", "text": "إيه هو الـ LLM؟"})
with open(path, encoding="utf-8") as f:
    lines = [json.loads(l) for l in f if l.strip()]
print("عدد الأدوار المحفوظة:", len(lines))
print("آخر دور:", lines[-1]["text"])
print("حجم الملف:", os.path.getsize(path), "بايت")
print("الأدوار:", [l["role"] for l in lines])
