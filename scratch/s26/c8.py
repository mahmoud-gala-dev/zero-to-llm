import torch, torch.nn as nn, torch.nn.functional as F
torch.manual_seed(0)
V, D, T, B = 30, 32, 8, 4
model = nn.Sequential(nn.Embedding(V, D), nn.Flatten(1), nn.Linear(D * T, V))
opt = torch.optim.AdamW(model.parameters(), lr=3e-3)
x = torch.randint(0, V, (B, T))
y = torch.randint(0, V, (B,))
for step in range(31):
    logits = model(x)
    loss = F.cross_entropy(logits, y)
    opt.zero_grad(); loss.backward(); opt.step()
    if step % 10 == 0:
        print("step", step, "loss", round(float(loss.detach()), 3))
