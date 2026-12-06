# حماية المفاتيح: من متغيرات البيئة، ولا تُطبع أبدًا
import os
os.environ["LLM_API_KEY"] = "sk-test-1234567890abcdef"
def get_key(name):
    v = os.environ.get(name)
    if not v:
        raise RuntimeError(f"المفتاح {name} غير موجود")
    return v
def mask(k):
    return k[:4] + "*" * (len(k) - 8) + k[-4:]
key = get_key("LLM_API_KEY")
print("المفتاح موجود؟", bool(key))
print("الشكل المقنّع:", mask(key))
print("طوله:", len(key))
print("هل نطبعه كامل؟ لا. لو ظهر في السجل، اعتبره مسروقًا.")
print("المتغيرات المطلوبة:", ["LLM_API_KEY"])
