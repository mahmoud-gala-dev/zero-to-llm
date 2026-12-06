import torch
torch.manual_seed(0)
logits = torch.randn(12)
p = torch.softmax(logits, dim=-1)
print("sum", round(float(p.sum()), 3), "max", round(float(p.max()), 3))
for t in (0.5, 1.0, 2.0):
    q = torch.softmax(logits / t, dim=-1)
    print("temp", t, "max prob", round(float(q.max()), 3))
