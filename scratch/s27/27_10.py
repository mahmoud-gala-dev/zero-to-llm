import torch, torch.nn as nn, torch.nn.functional as F
torch.manual_seed(0)
text = "الذكاء الاصطناعي يتعلم من البيانات. البيانات كثيرة ومتنوعة. " * 8
chars = sorted(set(text))
stoi = {c: i for i, c in enumerate(chars)}
itos = {i: c for c, i in stoi.items()}
ids = torch.tensor([stoi[c] for c in text])
V, D, T = len(chars), 32, 12
class Mini(nn.Module):
    def __init__(self):
        super().__init__()
        self.emb = nn.Embedding(V, D)
        self.blk = nn.TransformerEncoderLayer(D, 2, 4 * D, batch_first=True)
        self.head = nn.Linear(D, V)
    def forward(self, x):
        h = self.emb(x)
        mask = nn.Transformer.generate_square_subsequent_mask(x.size(1))
        return self.head(self.blk(h, src_mask=mask))
def batch(n=8):
    i = torch.randint(0, len(ids) - T - 1, (n,))
    return torch.stack([ids[j:j + T] for j in i]), torch.stack([ids[j + 1:j + T + 1] for j in i])
model = Mini()
opt = torch.optim.AdamW(model.parameters(), lr=3e-3)
for _ in range(150):
    x, y = batch()
    loss = F.cross_entropy(model(x).reshape(-1, V), y.reshape(-1))
    opt.zero_grad(); loss.backward(); opt.step()
def gen(prompt, n=16, temp=1.0, topk=None):
    idx = torch.tensor([[stoi[c] for c in prompt]])
    out = list(prompt)
    for _ in range(n):
        logits = model(idx)[0, -1] / temp
        if topk:
            v, _ = torch.topk(logits, topk)
            logits[logits < v[-1]] = -float("inf")
        probs = torch.softmax(logits, dim=-1)
        nxt = torch.multinomial(probs, 1).item()
        out.append(itos[nxt])
        idx = torch.cat([idx, torch.tensor([[nxt]])], dim=1)[:, -T:]
    return "".join(out)
new = "الطقس اليوم جميل جدا في المدينة"
i = torch.tensor([stoi.get(c, 0) for c in new])
with torch.no_grad():
    xs = torch.stack([i[j:j + 8] for j in range(0, len(i) - 9)])
    ys = torch.stack([i[j + 1:j + 9] for j in range(0, len(i) - 9)])
    unseen = float(F.cross_entropy(model(xs).reshape(-1, V), ys.reshape(-1)))
torch.manual_seed(7)
print("seen text  ", gen("البيانات كثيرة", n=16, temp=0.5))
print("unseen loss", round(unseen, 3))
