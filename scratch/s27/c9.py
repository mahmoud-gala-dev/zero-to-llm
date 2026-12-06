import torch
from common import corpus, build, train, gen
torch.manual_seed(0)
text = corpus()
model, ids, stoi, itos, V, T = build(text)
torch.manual_seed(3)
print("before", gen(model, stoi, itos, "الذكاء", n=16, temp=0.8))
train(model, ids, T, steps=150)
torch.manual_seed(3)
print("after ", gen(model, stoi, itos, "الذكاء", n=16, temp=0.8))
