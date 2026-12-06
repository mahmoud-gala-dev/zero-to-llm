# ZERO TO LLM — الدرس 22: Embeddings
# المرحلة: فهم اللغة داخل الكمبيوتر — NLP
# التشغيل: python lesson.py
# الاختبار: python test_lesson.py

# ===== تشابه بين متجهات =====
import numpy as np

king = np.array([0.8, 0.9, 0.1])
queen = np.array([0.8, 0.85, 0.9])
car = np.array([0.1, 0.2, 0.95])

def cos(a, b):
    return a @ b / (np.linalg.norm(a) * np.linalg.norm(b))

print("ملك/ملكة:", round(cos(king, queen), 3))
print("ملك/سيارة:", round(cos(king, car), 3))

# ===== طبقة Embedding في PyTorch =====
import torch
from torch import nn
torch.manual_seed(0)

emb = nn.Embedding(num_embeddings=10, embedding_dim=4)
ids = torch.tensor([1, 3, 7])

vectors = emb(ids)
print(vectors.shape)
print(vectors)
