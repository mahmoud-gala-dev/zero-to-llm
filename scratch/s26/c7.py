import torch, torch.nn.functional as F
torch.manual_seed(0)
V, T, B = 30, 8, 2
logits = torch.randn(B * T, V)
targets = torch.randint(0, V, (B * T,))
loss = F.cross_entropy(logits, targets)
print("loss", round(float(loss), 3))
print("uniform baseline", round(float(torch.log(torch.tensor(float(V)))), 3))
