import torch, torch.nn as nn
torch.manual_seed(0)
D, V = 8, 12
o = torch.randn(2, 4, D)
head = nn.Linear(D, V)
logits = head(o).detach()
print("logits shape", tuple(logits.shape))
print("row0", [round(float(v), 2) for v in logits[0, 0]])
print("argmax", int(logits[0, 0].argmax()))
