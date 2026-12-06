import os, torch, torch.nn as nn
torch.manual_seed(0)
V, D, T = 30, 16, 8
model = nn.Sequential(nn.Embedding(V, D), nn.Flatten(1), nn.Linear(D * T, V))
x = torch.randint(0, V, (2, T))
before = model(x).detach()
torch.save(model.state_dict(), "/tmp/mini.pt")
fresh = nn.Sequential(nn.Embedding(V, D), nn.Flatten(1), nn.Linear(D * T, V))
fresh.load_state_dict(torch.load("/tmp/mini.pt"))
after = fresh(x).detach()
print("same output", bool(torch.allclose(before, after)))
print("file bytes", os.path.getsize("/tmp/mini.pt"))
print("params", sum(p.numel() for p in model.parameters()))
