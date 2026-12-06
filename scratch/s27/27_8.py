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
with torch.no_grad():
    x, y = batch(32)
    pred = model(x).argmax(dim=-1)
    acc = (pred == y).float().mean().item()
print("top-1 accuracy", round(acc, 3))
print("random baseline", round(1 / V, 3))
