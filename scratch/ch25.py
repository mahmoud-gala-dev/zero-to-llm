import torch, torch.nn as nn
torch.manual_seed(0)
torch.set_printoptions(precision=2, sci_mode=False)
B, T, D = 2, 4, 8
x = torch.randn(B, T, D)
print("== 25.1 multi-head ==")
heads = 2
dh = D // heads
q = nn.Linear(D, D)(x)
k = nn.Linear(D, D)(x)
v = nn.Linear(D, D)(x)
def split(t):
    return t.view(B, T, heads, dh).transpose(1, 2)
qh, kh, vh = split(q), split(k), split(v)
print("q", tuple(q.shape), "-> heads", tuple(qh.shape))
scores = qh @ kh.transpose(-1, -2) / (dh ** 0.5)
att = torch.softmax(scores, dim=-1)
out = att @ vh
print("scores head shape", tuple(scores.shape))
print("out head shape", tuple(out.shape))
merged = out.transpose(1, 2).contiguous().view(B, T, D)
print("merged", tuple(merged.shape))
print("== 25.2 ffn ==")
ffn = nn.Sequential(nn.Linear(D, 4 * D), nn.ReLU(), nn.Linear(4 * D, D))
y = ffn(x)
print("shape", tuple(y.shape))
print("params", sum(p.numel() for p in ffn.parameters()))
print("== 25.3 residual ==")
sub = nn.Linear(D, D)
h = sub(x)
print("sub out std", round(float(h.std()), 2))
print("x std", round(float(x.std()), 2))
print("with residual std", round(float((x + h).std()), 2))
print("== 25.4 layer norm ==")
ln = nn.LayerNorm(D)
print("before mean/std row0", round(float(x[0, 0].mean()), 2), round(float(x[0, 0].std()), 2))
n = ln(x)
print("after  mean/std row0", round(float(n[0, 0].mean()), 2), round(float(n[0, 0].std()), 2))
print("== 25.5 block ==")
class Block(nn.Module):
    def __init__(self):
        super().__init__()
        self.ln1 = nn.LayerNorm(D)
        self.att = nn.MultiheadAttention(D, heads, batch_first=True)
        self.ln2 = nn.LayerNorm(D)
        self.ff = nn.Sequential(nn.Linear(D, 4 * D), nn.ReLU(), nn.Linear(4 * D, D))
    def forward(self, x):
        a, _ = self.att(self.ln1(x), self.ln1(x), self.ln1(x), need_weights=False)
        x = x + a
        x = x + self.ff(self.ln2(x))
        return x
blk = Block()
o = blk(x)
print("in", tuple(x.shape), "out", tuple(o.shape))
print("params", sum(p.numel() for p in blk.parameters()))
print("== 25.6 output projection ==")
V = 12
head = nn.Linear(D, V)
logits = head(o)
print("logits", tuple(logits.shape))
print("row0 logits", logits[0, 0])
print("argmax", int(logits[0, 0].argmax()))
print("== 25.7 softmax ==")
for temp in (1.0, 0.5, 2.0):
    p = torch.softmax(logits[0, 0] / temp, dim=-1)
    print("temp", temp, "max prob", round(float(p.max()), 3), "entropy-ish sum", round(float(p.sum()), 3))
p1 = torch.softmax(logits[0, 0], dim=-1)
print("top3", torch.topk(p1, 3).indices.tolist(), [round(float(v), 3) for v in torch.topk(p1, 3).values])
