# تسجيل الأخطاء بدل إخفائها
import logging, io
buf = io.StringIO()
logging.basicConfig(stream=buf, level=logging.INFO, format="%(levelname)s: %(message)s")
log = logging.getLogger("app")
def safe_answer(q):
    try:
        if not q.strip():
            raise ValueError("سؤال فارغ")
        return f"جواب: {q}"
    except Exception as e:
        log.error("فشل الرد على السؤال: %s", e)
        return "حدث خطأ، جرّب تاني."
print(safe_answer("إيه هو الـ LLM؟"))
print(safe_answer("   "))
print("---- السجل ----")
print(buf.getvalue().strip())
print("عدد أسطر السجل:", len(buf.getvalue().strip().splitlines()))
