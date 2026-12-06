import torch
from common import corpus, build, train, gen
torch.manual_seed(0)
text = corpus()
model, ids, stoi, itos, V, T = build(text)
train(model, ids, T, steps=150)
for t in (0.3, 1.0, 1.8):
    torch.manual_seed(5)
    print("temp", t, gen(model, stoi, itos, "من", n=16, temp=t))
