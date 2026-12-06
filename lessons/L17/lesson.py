# ZERO TO LLM — الدرس 17: بداية PyTorch
# المرحلة: PyTorch والشبكات العصبية
# التشغيل: python lesson.py
# الاختبار: python test_lesson.py

# ===== إنشاء Tensors والعمليات =====
import torch
torch.manual_seed(0)

x = torch.tensor([[1.0, 2.0], [3.0, 4.0]])
print(x.shape, x.dtype)
print(x * 2)
print(x.mean())

y = torch.zeros(2, 3)
z = torch.ones(2, 3)
print(y + z)

# ===== من NumPy إلى Tensor =====
import numpy as np
import torch
torch.manual_seed(0)

a = np.array([1, 2, 3], dtype=np.float32)
t = torch.from_numpy(a)
print(t)

b = t.numpy()
print(b + 1)

print(t.to("cpu").device)
