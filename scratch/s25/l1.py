import torch, torch.nn as nn
torch.manual_seed(0)
B, T, D, heads = 2, 4, 8, 2
x = torch.randn(B, T, D)
q, k, v = (nn.Linear(D, D)(x) for _ in range(3))
def split(t):
    return t.view(B, T, heads, D // heads).transpose(1, 2)
qh, kh, vh = split(q), split(k), split(v)
print("q", tuple(q.shape), "-> heads", tuple(qh.shape))
scores = qh @ kh.transpose(-1, -2) / ((D // heads) ** 0.5)
att = torch.softmax(scores, dim=-1)
out = att @ vh
print("scores head shape", tuple(scores.shape))
print("merged", tuple(out.transpose(1, 2).contiguous().view(B, T, D).shape))
