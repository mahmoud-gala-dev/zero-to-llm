import torch, torch.nn as nn
torch.manual_seed(0)
model = nn.Sequential(nn.Linear(16, 32), nn.ReLU(), nn.Linear(32, 4))
before = [p.detach().clone() for p in model.parameters()]
x = torch.randn(64, 16)
y = torch.randint(0, 4, (64,))
opt = torch.optim.AdamW(model.parameters(), lr=1e-2)
for _ in range(20):
    loss = nn.functional.cross_entropy(model(x), y)
    opt.zero_grad(); loss.backward(); opt.step()
print("final loss", round(float(loss.detach()), 3))
for i, (b, p) in enumerate(zip(before, model.parameters())):
    print("param", i, "change", round(float((p.detach() - b).norm()), 4))
