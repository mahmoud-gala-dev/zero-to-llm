import torch, torch.nn as nn, torch.nn.functional as F

def corpus():
    return "الذكاء الاصطناعي يتعلم من البيانات. البيانات كثيرة ومتنوعة. " * 8

def build(text, D=32, T=12):
    chars = sorted(set(text))
    stoi = {c: i for i, c in enumerate(chars)}
    itos = {i: c for c, i in stoi.items()}
    ids = torch.tensor([stoi[c] for c in text])
    V = len(chars)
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
    return Mini(), ids, stoi, itos, V, T

def batch(ids, T, n=8):
    i = torch.randint(0, len(ids) - T - 1, (n,))
    return torch.stack([ids[j:j + T] for j in i]), torch.stack([ids[j + 1:j + T + 1] for j in i])

def train(model, ids, T, steps=150, lr=3e-3):
    opt = torch.optim.AdamW(model.parameters(), lr=lr)
    last = None
    for _ in range(steps):
        x, y = batch(ids, T)
        logits = model(x)
        loss = F.cross_entropy(logits.reshape(-1, len(set(ids.tolist()))), y.reshape(-1))
        opt.zero_grad(); loss.backward(); opt.step()
        last = float(loss.detach())
    return last

def gen(model, stoi, itos, prompt, n=20, temp=1.0, topk=None):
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
        idx = torch.cat([idx, torch.tensor([[nxt]])], dim=1)[:, -12:]
    return "".join(out)
