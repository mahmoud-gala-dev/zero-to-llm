# تحميل النموذج مرة واحدة وإعادة استخدامه
loads = []
class FakeLLM:
    def __init__(self):
        loads.append(1)
        self.ready = True
    def answer(self, q):
        return f"جواب مختصر عن: {q}"
_inst = None
def get_llm():
    global _inst
    if _inst is None:
        _inst = FakeLLM()
    return _inst
for q in ["س1", "س2", "س3"]:
    m = get_llm()
    print(q, "->", m.answer(q))
print("عدد مرات التحميل:", len(loads))
print("هل المثيل واحد؟", get_llm() is get_llm())
