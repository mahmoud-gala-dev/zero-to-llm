"""اختبار بسيط للدرس 30. شغّله بـ: python test_lesson.py"""
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))


def run_lesson():
    return subprocess.run(
        [sys.executable, os.path.join(HERE, "lesson.py")],
        input="", capture_output=True, text=True, timeout=200, cwd=HERE,
    )


def test_lesson():
    p = run_lesson()
    assert p.returncode == 0, "البرنامج خرج بخطأ:\n" + p.stderr[-800:]
    out = p.stdout
    assert out.strip(), "البرنامج لم يطبع أي شيء"
    assert '0.354 → سياسة الإجازة: 15 يومًا سنويًا وتحتاج موافقة المدير.' in out, "سطر ناقص من المخرجات: " + '0.354 → سياسة الإجازة: 15 يومًا سنويًا وتحتاج موافقة المدير.'


if __name__ == "__main__":
    test_lesson()
    print("الاختبار نجح")
