import torch, torch.nn as nn
torch.manual_seed(0)
V, D, T, B = 30, 16, 8, 4
emb = nn.Embedding(V, D)
x = torch.randint(0, V, (B, T))
e = emb(x)
print("ids", tuple(x.shape))
print("embed", tuple(e.shape))
print("params", sum(p.numel() for p in emb.parameters()))
