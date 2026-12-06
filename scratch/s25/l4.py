import torch, torch.nn as nn
torch.manual_seed(0)
D = 8
x = torch.randn(2, 4, D)
ln = nn.LayerNorm(D)
n = ln(x).detach()
print("before mean", round(float(x[0, 0].mean()), 2), "std", round(float(x[0, 0].std()), 2))
print("after  mean", round(float(n[0, 0].mean()), 2), "std", round(float(n[0, 0].std()), 2))
print("row1 mean", round(float(n[0, 1].mean()), 2))
