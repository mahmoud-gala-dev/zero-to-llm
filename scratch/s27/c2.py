import torch
from common import corpus, build, batch, train
torch.manual_seed(0)
text = corpus()
cut = int(len(text) * 0.8)
tr, va = text[:cut], text[cut:]
model, ids, stoi, itos, V, T = build(text)
train(model, ids, T, steps=150)
import torch.nn.functional as F
def loss_on(s):
    i = torch.tensor([stoi[c] for c in s])
    x, y = batch(i, T, n=16)
    return round(float(F.cross_entropy(model(x).reshape(-1, V), y.reshape(-1))), 3)
print("train loss", loss_on(tr))
print("val loss", loss_on(va))
