"""اختبار بسيط للدرس 27. شغّله بـ: python test_lesson.py"""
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
    assert 'step 0 loss 3.199' in out, "سطر ناقص من المخرجات: " + 'step 0 loss 3.199'


if __name__ == "__main__":
    test_lesson()
    print("الاختبار نجح")
