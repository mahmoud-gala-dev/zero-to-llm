import torch, torch.nn as nn
torch.manual_seed(0)
D = 8
x = torch.randn(2, 4, D)
ffn = nn.Sequential(nn.Linear(D, 4 * D), nn.ReLU(), nn.Linear(4 * D, D))
y = ffn(x)
print("shape", tuple(y.shape))
print("params", sum(p.numel() for p in ffn.parameters()))
