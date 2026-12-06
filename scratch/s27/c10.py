import torch, torch.nn.functional as F
from common import corpus, build, train, gen, batch
torch.manual_seed(0)
text = corpus()
model, ids, stoi, itos, V, T = build(text)
train(model, ids, T, steps=150)
torch.manual_seed(7)
print("seen text  ", gen(model, stoi, itos, "البيانات كثيرة", n=16, temp=0.5))
new = "الطقس اليوم جميل جدا في المدينة"
i = torch.tensor([stoi.get(c, 0) for c in new])
x, y = batch(i, min(T, len(new) - 2), n=4)
print("unseen loss", round(float(F.cross_entropy(model(x).reshape(-1, V), y.reshape(-1))), 3))
