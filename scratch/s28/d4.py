import torch, torch.nn as nn
torch.manual_seed(0)
D, r = 512, 8
base = nn.Linear(D, D, bias=False)
for p in base.parameters():
    p.requires_grad = False
A = nn.Linear(D, r, bias=False)
B = nn.Linear(r, D, bias=False)
nn.init.zeros_(B.weight)
full = sum(p.numel() for p in base.parameters())
lora = sum(p.numel() for p in list(A.parameters()) + list(B.parameters()))
x = torch.randn(2, D)
print("full params", full)
print("lora params", lora)
print("ratio", round(lora / full, 3))
print("same at init", bool(torch.allclose(base(x) + B(A(x)), base(x))))
