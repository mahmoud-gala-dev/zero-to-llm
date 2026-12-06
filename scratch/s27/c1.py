import torch
from common import corpus, build, batch, train
torch.manual_seed(0)
text = corpus()
model, ids, stoi, itos, V, T = build(text)
loss = train(model, ids, T, steps=100)
print("vocab", V, "params", sum(p.numel() for p in model.parameters()))
print("loss after 100 steps", round(loss, 3))
