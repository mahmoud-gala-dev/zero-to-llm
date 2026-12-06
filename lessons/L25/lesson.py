# ZERO TO LLM — الدرس 25: بناء مكونات GPT
# المرحلة: Transformers وبناء LLM من الصفر
# التشغيل: python lesson.py
# الاختبار: python test_lesson.py

# ===== بلوك Transformer =====
import torch
from torch import nn
torch.manual_seed(0)

class Block(nn.Module):
    def __init__(self, d_model=64, n_heads=4):
        super().__init__()
        self.ln1 = nn.LayerNorm(d_model)
        self.attn = nn.MultiheadAttention(d_model, n_heads, batch_first=True)
        self.ln2 = nn.LayerNorm(d_model)
        self.ff = nn.Sequential(
            nn.Linear(d_model, d_model * 4),
            nn.GELU(),
            nn.Linear(d_model * 4, d_model),
        )

    def forward(self, x):
        a, _ = self.attn(self.ln1(x), self.ln1(x), self.ln1(x), need_weights=False)
        x = x + a
        x = x + self.ff(self.ln2(x))
        return x

x = torch.randn(2, 6, 64)  # دفعتان، 6 رموز، بعد 64
print(Block()(x).shape)
