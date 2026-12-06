import torch, torch.nn as nn
torch.manual_seed(0)
D = 8
x = torch.randn(2, 4, D)
class Block(nn.Module):
    def __init__(self):
        super().__init__()
        self.ln1 = nn.LayerNorm(D)
        self.att = nn.MultiheadAttention(D, 2, batch_first=True)
        self.ln2 = nn.LayerNorm(D)
        self.ff = nn.Sequential(nn.Linear(D, 4 * D), nn.ReLU(), nn.Linear(4 * D, D))
    def forward(self, x):
        h = self.ln1(x)
        a, _ = self.att(h, h, h, need_weights=False)
        x = x + a
        return x + self.ff(self.ln2(x))
blk = Block()
print("in", tuple(x.shape), "out", tuple(blk(x).shape))
print("params", sum(p.numel() for p in blk.parameters()))
