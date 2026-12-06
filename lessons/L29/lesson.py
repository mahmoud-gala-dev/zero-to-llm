# ZERO TO LLM — الدرس 29: التخصيص باستخدام Fine-Tuning
# المرحلة: تخصيص النموذج بمعلوماتك
# التشغيل: python lesson.py
# الاختبار: python test_lesson.py

# ===== تخصيص مصغر بـ PyTorch =====
import torch
from torch import nn
torch.manual_seed(0)

model = nn.Sequential(nn.Linear(16, 32), nn.ReLU(), nn.Linear(32, 1))

# تجميد كل الأوزان
for p in model.parameters():
    p.requires_grad = False

# إضافة طبقة صغيرة قابلة للتدريب
head = nn.Linear(1, 1)

print("معاملات قابلة للتدريب:", sum(p.numel() for p in model.parameters() if p.requires_grad))
print("معاملات head:", sum(p.numel() for p in head.parameters()))
