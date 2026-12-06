import torch, torch.nn as nn
torch.manual_seed(0)
model = nn.Sequential(nn.Linear(64, 128), nn.ReLU(), nn.Linear(128, 32), nn.ReLU(), nn.Linear(32, 4))
total = sum(p.numel() for p in model.parameters())
head = sum(p.numel() for p in model[-1].parameters())
print("all params", total)
print("head only", head)
print("ratio", round(head / total, 3))
