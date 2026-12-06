# ZERO TO LLM — الدرس 13: الاحتمالات والإحصاء
# المرحلة: الرياضيات للذكاء الاصطناعي
# التشغيل: python lesson.py
# الاختبار: python test_lesson.py

# ===== Softmax بخطوات =====
import numpy as np

logits = np.array([2.0, 1.0, 0.1])
exp = np.exp(logits)
probs = exp / exp.sum()

print("الاحتمالات:", np.round(probs, 3))
print("المجموع:", probs.sum())

# ===== Cross-Entropy =====
import numpy as np

def cross_entropy(probs, true_index):
    return -np.log(probs[true_index])

confident_right = np.array([0.9, 0.07, 0.03])
confident_wrong = np.array([0.03, 0.07, 0.9])

print("ثقة صحيحة:", round(cross_entropy(confident_right, 0), 3))
print("ثقة خاطئة:", round(cross_entropy(confident_wrong, 0), 3))
