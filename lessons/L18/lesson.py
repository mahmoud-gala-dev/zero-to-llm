# ZERO TO LLM — الدرس 18: Autograd
# المرحلة: PyTorch والشبكات العصبية
# التشغيل: python lesson.py
# الاختبار: python test_lesson.py

# ===== تدرج بسيط =====
import torch
torch.manual_seed(0)

x = torch.tensor(2.0, requires_grad=True)
y = x ** 3 + 2 * x

y.backward()
print("y =", y.item())
print("dy/dx =", x.grad.item())
print("المشتقة يدويًا: 3x² + 2 =", 3 * 2 ** 2 + 2)

# ===== نموذج يتعلم وزنًا وانحيازًا =====
import torch
torch.manual_seed(0)

X = torch.tensor([1., 2., 3., 4.])
y = torch.tensor([3., 5., 7., 9.])

w = torch.tensor(0.0, requires_grad=True)
b = torch.tensor(0.0, requires_grad=True)
lr = 0.01

for step in range(300):
    pred = w * X + b
    loss = ((pred - y) ** 2).mean()
    loss.backward()
    with torch.no_grad():
        w -= lr * w.grad
        b -= lr * b.grad
    w.grad.zero_()
    b.grad.zero_()

print("w =", round(w.item(), 2), "b =", round(b.item(), 2))
