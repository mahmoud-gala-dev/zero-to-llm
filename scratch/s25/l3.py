import torch, torch.nn as nn
torch.manual_seed(0)
D = 8
x = torch.randn(2, 4, D)
sub = nn.Linear(D, D)
h = sub(x).detach()
print("input std", round(float(x.std()), 2))
print("sublayer std", round(float(h.std()), 2))
print("with residual std", round(float((x + h).std()), 2))
