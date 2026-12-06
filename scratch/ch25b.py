import torch, torch.nn as nn
torch.manual_seed(0)
torch.set_printoptions(precision=2, sci_mode=False)

print("== 25.3 residual ==")
D = 8
x = torch.randn(2, 4, D)
sub = nn.Linear(D, D)
h = sub(x).detach()
print("input std", round(float(x.std()), 2))
print("sublayer std", round(float(h.std()), 2))
print("with residual std", round(float((x + h).std()), 2))
print("no residual std", round(float(h.std()), 2))

print("== 25.4 layer norm ==")
ln = nn.LayerNorm(D)
n = ln(x).detach()
print("before row0 mean", round(float(x[0, 0].mean()), 2), "std", round(float(x[0, 0].std()), 2))
print("after  row0 mean", round(float(n[0, 0].mean()), 2), "std", round(float(n[0, 0].std()), 2))
print("after  row1 mean", round(float(n[0, 1].mean()), 2), "std", round(float(n[0, 1].std()), 2))

print("== 25.6 output projection ==")
o = torch.randn(2, 4, D)
head = nn.Linear(D, 12)
logits = head(o).detach()
print("logits shape", tuple(logits.shape))
print("row0", [round(float(v), 2) for v in logits[0, 0]])
print("argmax", int(logits[0, 0].argmax()))

print("== 25.7 softmax ==")
p = torch.softmax(logits[0, 0], dim=-1)
print("sum", round(float(p.sum()), 3), "max", round(float(p.max()), 3))
for t in (0.5, 1.0, 2.0):
    q = torch.softmax(logits[0, 0] / t, dim=-1)
    print("temp", t, "max prob", round(float(q.max()), 3))
