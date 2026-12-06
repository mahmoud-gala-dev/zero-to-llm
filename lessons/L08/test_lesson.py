"""اختبار بسيط للدرس 8. شغّله بـ: python test_lesson.py"""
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
    assert 'product  qty  price' in out, "سطر ناقص من المخرجات: " + 'product  qty  price'
    assert 'product' in out, "سطر ناقص من المخرجات: " + 'product'


if __name__ == "__main__":
    test_lesson()
    print("الاختبار نجح")
