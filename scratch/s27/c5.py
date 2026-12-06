import torch
from common import corpus, build, train, gen
torch.manual_seed(0)
text = corpus()
model, ids, stoi, itos, V, T = build(text)
train(model, ids, T, steps=150)
torch.manual_seed(1); a = gen(model, stoi, itos, "البيانات", n=14, temp=1.0)
torch.manual_seed(2); b = gen(model, stoi, itos, "البيانات", n=14, temp=1.0)
print("sample 1", a)
print("sample 2", b)
