"""مشروع المرحلة 10 — المساعد النهائي (نسخة تعمل على أي جهاز).
المسار كامل: سؤال ← استرجاع من المستندات ← إجابة ← (صوت اختياري).
يعمل بلا إنترنت وبلا مكتبات. الصوت يعمل لو ثبّتت pyttsx3.
التشغيل: python assistant.py
"""
import os
import re
import sys

DOCS = {
    "الكورس": "كورس من الصفر إلى نموذج ذكاء اصطناعي فيه 10 مراحل و35 درسًا، يبدأ من Python وينتهي بمساعد صوتي.",
    "المرحلة 7": "المرحلة 7 تبني Transformer صغيرًا من الصفر وتدرّبه على نص صغير ثم تولّد نصًا.",
    "المرحلة 9": "المرحلة 9 تتعلم الصوت: تسجيل، سبكتروجرام، تحويل الكلام إلى نص، وتحويل النص إلى كلام.",
    "التشغيل": "لتشغيل أي مشروع: ادخل مجلد المشروع، ثم pip install -r requirements.txt، ثم python الملف الرئيسي.",
}


STOP = {"في", "من", "الى", "على", "ما", "هل", "ايه", "كام", "عن", "اي", "ازاي", "هو", "هي", "اللي", "و"}


def normalize(word):
    word = word.replace("أ", "ا").replace("إ", "ا").replace("آ", "ا")
    word = word.replace("ة", "ه").replace("ى", "ي").replace("ئ", "ي").replace("ؤ", "و")
    if word.startswith("ال") and len(word) > 3:
        word = word[2:]
    for suffix in ("ات", "ون", "ين", "ها", "هم"):
        if word.endswith(suffix) and len(word) - len(suffix) >= 3:
            word = word[: -len(suffix)]
            break
    return word


def tokens(text):
    text = re.sub(r"[^\w\s]", " ", text)
    return [normalize(w) for w in text.split()]


def score(question, doc):
    q = {w for w in tokens(question) if w not in STOP}
    if not q:
        return 0.0
    d = set(tokens(doc))
    numbers = {w for w in q if w.isdigit()}
    if numbers and not numbers <= d:
        return 0.0
    return len(q & d) / len(q)


def answer(question):
    best_title, best_score = None, 0.0
    for title, body in DOCS.items():
        s = score(question, body)
        if s > best_score:
            best_title, best_score = title, s
    if best_score < 0.3:
        return "لا أعرف الإجابة من المستندات المتاحة.", None
    return DOCS[best_title], best_title


def speak(text):
    """ينطق النص لو pyttsx3 متاح، وإلا يطبع تنبيهًا بسيطًا."""
    try:
        import pyttsx3
    except ImportError:
        print("(الصوت غير متاح: ثبّت pyttsx3 بـ pip install pyttsx3 لتسمع الإجابة)")
        return False
    engine = pyttsx3.init()
    engine.setProperty("rate", 150)
    engine.say(text)
    engine.runAndWait()
    return True


def ask(question, with_voice=False):
    print(f"\nسؤال: {question}")
    text, source = answer(question)
    print(f"إجابة: {text}")
    if source:
        print(f"المصدر: {source}")
    if with_voice:
        speak(text)


def main():
    voice = "--voice" in sys.argv
    print("مساعد الكورس — اكتب سؤالك، أو exit للخروج.")
    if len(sys.argv) > 1 and not sys.argv[1].startswith("--"):
        ask(" ".join(sys.argv[1:]), voice)
        return
    if not sys.stdin.isatty():
        for q in ["الكورس فيه كام مرحلة؟", "المرحلة 7 بتعمل إيه؟", "إزاي أشغل مشروع؟", "مين رئيس مصر؟"]:
            ask(q, voice)
        return
    while True:
        q = input("\n> ").strip()
        if q in {"exit", "خروج", ""}:
            break
        ask(q, voice)


if __name__ == "__main__":
    main()
