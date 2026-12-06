import torch, torch.nn.functional as F
from common import corpus, build, train, batch
torch.manual_seed(0)
text = corpus()
model, ids, stoi, itos, V, T = build(text)
train(model, ids, T, steps=150)
x, y = batch(ids, T, n=32)
pred = model(x).argmax(dim=-1)
acc = (pred == y).float().mean().item()
print("top-1 accuracy", round(acc, 3))
print("random baseline", round(1 / V, 3))
