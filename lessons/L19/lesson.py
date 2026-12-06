# ZERO TO LLM — الدرس 19: الشبكات العصبية Neural Networks
# المرحلة: PyTorch والشبكات العصبية
# التشغيل: python lesson.py
# الاختبار: python test_lesson.py

# ===== شبكة صغيرة بـ NumPy =====
import numpy as np
np.random.seed(0)

# علاقة غير خطية: y = x²
X = np.array([[1], [2], [3], [4]], dtype=float)
y = np.array([[1], [4], [9], [16]], dtype=float)

W1 = np.random.randn(1, 8) * 0.5
b1 = np.zeros((1, 8))
W2 = np.random.randn(8, 1) * 0.5
b2 = np.zeros((1, 1))
lr = 0.01

def relu(z):
    return np.maximum(0, z)

for epoch in range(5000):
    h = relu(X @ W1 + b1)
    pred = h @ W2 + b2
    loss = ((pred - y) ** 2).mean()

    d_pred = 2 * (pred - y) / len(X)
    dW2 = h.T @ d_pred
    db2 = d_pred.sum(axis=0, keepdims=True)
    d_h = d_pred @ W2.T
    d_h[h <= 0] = 0
    dW1 = X.T @ d_h
    db1 = d_h.sum(axis=0, keepdims=True)

    W1 -= lr * dW1; b1 -= lr * db1
    W2 -= lr * dW2; b2 -= lr * db2

print("loss:", round(loss, 3))
print("توقع x=5:", round((relu(np.array([[5]]) @ W1 + b1) @ W2 + b2)[0][0], 1))
