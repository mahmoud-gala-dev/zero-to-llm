import torch, torch.nn as nn
torch.manual_seed(0)
V, D, T, B = 30, 16, 8, 2
class Block(nn.Module):
    def __init__(self):
        super().__init__()
        self.ln1 = nn.LayerNorm(D)
        self.att = nn.MultiheadAttention(D, 2, batch_first=True)
        self.ln2 = nn.LayerNorm(D)
        self.ff = nn.Sequential(nn.Linear(D, 4 * D), nn.ReLU(), nn.Linear(4 * D, D))
    def forward(self, x, mask):
        h = self.ln1(x)
        a, _ = self.att(h, h, h, attn_mask=mask, need_weights=False)
        x = x + a
        return x + self.ff(self.ln2(x))
blocks = nn.Sequential(Block(), Block())
mask = nn.Transformer.generate_square_subsequent_mask(T)
x = torch.randn(B, T, D)
print("in", tuple(x.shape), "out", tuple(blocks[0](x, mask).shape))
print("params per block", sum(p.numel() for p in blocks[0].parameters()))
