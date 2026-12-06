import torch, torch.nn as nn, torch.nn.functional as F
torch.manual_seed(0)
text = "الذكاء الاصطناعي يتعلم من البيانات. " * 6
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
        h = self.blk(h, src_mask=mask)
        return self.head(h)
def batch(n=8):
    i = torch.randint(0, len(ids) - T - 1, (n,))
    return torch.stack([ids[j:j + T] for j in i]), torch.stack([ids[j + 1:j + T + 1] for j in i])
model = Mini()
opt = torch.optim.AdamW(model.parameters(), lr=3e-3)
for step in range(121):
    x, y = batch()
    logits = model(x)
    loss = F.cross_entropy(logits.reshape(-1, V), y.reshape(-1))
    opt.zero_grad(); loss.backward(); opt.step()
    if step % 30 == 0:
        print("step", step, "loss", round(float(loss.detach()), 3))
x, _ = batch(1)
out = model(x)[0, -1].argmax().item()
print("next char guess", itos[out])
