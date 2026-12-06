# ZERO TO LLM — الدرس 24: فهم Transformer
# المرحلة: Transformers وبناء LLM من الصفر
# التشغيل: python lesson.py
# الاختبار: python test_lesson.py

# ===== Self-Attention صغيرة =====
import torch, math

torch.manual_seed(0)
T, d = 4, 8  # 4 رموز، بعد 8

Q = torch.randn(T, d)
K = torch.randn(T, d)
V = torch.randn(T, d)

scores = Q @ K.T / math.sqrt(d)
mask = torch.triu(torch.ones(T, T), diagonal=1).bool()
scores = scores.masked_fill(mask, float("-inf"))
weights = torch.softmax(scores, dim=-1)
out = weights @ V

print("أوزان الانتباه:")
print(torch.round(weights, decimals=2))
print("الشكل الناتج:", out.shape)
