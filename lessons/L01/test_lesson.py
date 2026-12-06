"""اختبار بسيط للدرس 1. شغّله بـ: python test_lesson.py"""
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))


def run_lesson():
    return subprocess.run(
        [sys.executable, os.path.join(HERE, "lesson.py")],
        input="محمود\n", capture_output=True, text=True, timeout=200, cwd=HERE,
    )


def test_lesson():
    p = run_lesson()
    assert p.returncode == 0, "البرنامج خرج بخطأ:\n" + p.stderr[-800:]
    out = p.stdout
    assert out.strip(), "البرنامج لم يطبع أي شيء"
    assert 'مرحبا يا محمود' in out, "سطر ناقص من المخرجات: " + 'مرحبا يا محمود'
    assert 'أول سطر كود في حياتي' in out, "سطر ناقص من المخرجات: " + 'أول سطر كود في حياتي'


if __name__ == "__main__":
    test_lesson()
    print("الاختبار نجح")
