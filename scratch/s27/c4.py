import torch
from common import corpus, build, train, gen
torch.manual_seed(0)
text = corpus()
model, ids, stoi, itos, V, T = build(text)
train(model, ids, T, steps=150)
print(gen(model, stoi, itos, "الذكاء", n=18, temp=0.8))
