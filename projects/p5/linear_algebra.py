"""مشروع المرحلة 5 — كل العمليات الرياضية بالكود.
نفس الحساب مرتين: مرة بـ NumPy ومرة بـ PyTorch، ثم مشتقة بسيطة.
التشغيل: python linear_algebra.py
"""
import numpy as np
import torch


def numpy_part():
    a = np.array([[1.0, 2.0], [3.0, 4.0]])
    b = np.array([5.0, 6.0])
    print("=== NumPy ===")
    print("a =")
    print(a)
    print("b =", b)
    print("a @ b =", a @ b)
    print("ضرب نقطي b·b =", float(b @ b))
    print("مصفوفة 3x2 @ 2x4:")
    print(np.arange(6).reshape(3, 2) @ np.ones((2, 4)))


def torch_part():
    a = torch.tensor([[1.0, 2.0], [3.0, 4.0]])
    b = torch.tensor([5.0, 6.0])
    print("\n=== PyTorch ===")
    print("a @ b =", (a @ b).tolist())
    print("b·b =", float(b.dot(b)))

    torch.manual_seed(0)
    X = torch.randn(4, 3)
    W = torch.randn(3, 2)
    bias = torch.zeros(2)
    y = X @ W + bias
    print("X.shape =", tuple(X.shape), "W.shape =", tuple(W.shape), "y.shape =", tuple(y.shape))
    print("أول صف من التوقعات:", [round(v, 3) for v in y[0].tolist()])


def gradient_part():
    print("\n=== مشتقة بسيطة ===")
    x = torch.tensor(3.0, requires_grad=True)
    y = x ** 2 + 4 * x
    y.backward()
    print("y = x^2 + 4x عند x=3 -> y =", y.item(), "| dy/dx =", x.grad.item(), "(المتوقع 10)")


if __name__ == "__main__":
    numpy_part()
    torch_part()
    gradient_part()
