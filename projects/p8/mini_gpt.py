"""مشروع المرحلة 8 — Mini GPT يتدرب على نص صغير ويولّد نصًا بأسلوبه.
import warnings
warnings.filterwarnings("ignore")
حرفي (character-level) + Transformer صغير + قناع سببي + توليد.
التشغيل: python mini_gpt.py   (يعمل على CPU في أقل من دقيقة)
"""
import torch
import torch.nn as nn
import torch.nn.functional as F

torch.manual_seed(0)

CORPUS = (
    "الذكاء الاصطناعي يتعلم من البيانات. "
    "النموذج اللغوي يتوقع الرمز التالي. "
    "النموذج يتعلم من البيانات أنماطًا كثيرة. "
    "كلما كانت البيانات أنظف كان النموذج أفضل. "
    "التدريب يحتاج وقتًا وبيانات جيدة. "
) * 6

BLOCK = 32
D_MODEL = 48
N_HEAD = 4
N_LAYER = 2
STEPS = 300


class MiniGPT(nn.Module):
    def __init__(self, vocab_size):
        super().__init__()
        self.tok = nn.Embedding(vocab_size, D_MODEL)
        self.pos = nn.Embedding(BLOCK, D_MODEL)
        layer = nn.TransformerEncoderLayer(
            d_model=D_MODEL, nhead=N_HEAD, dim_feedforward=96,
            dropout=0.0, batch_first=True, norm_first=True)
        self.blocks = nn.TransformerEncoder(layer, num_layers=N_LAYER)
        self.norm = nn.LayerNorm(D_MODEL)
        self.head = nn.Linear(D_MODEL, vocab_size)

    def forward(self, idx):
        b, t = idx.shape
        pos = torch.arange(t, device=idx.device).unsqueeze(0)
        x = self.tok(idx) + self.pos(pos)
        mask = torch.triu(torch.ones(t, t, device=idx.device), diagonal=1).bool()
        x = self.blocks(x, mask=mask)
        return self.head(self.norm(x))


def main():
    chars = sorted(set(CORPUS))
    stoi = {c: i for i, c in enumerate(chars)}
    itos = {i: c for c, i in stoi.items()}
    data = torch.tensor([stoi[c] for c in CORPUS])

    def batch(n=16):
        ix = torch.randint(0, len(data) - BLOCK - 1, (n,))
        x = torch.stack([data[i:i + BLOCK] for i in ix])
        y = torch.stack([data[i + 1:i + BLOCK + 1] for i in ix])
        return x, y

    model = MiniGPT(len(chars))
    opt = torch.optim.AdamW(model.parameters(), lr=3e-3)
    print(f"عدد الرموز: {len(chars)} | المعاملات: {sum(p.numel() for p in model.parameters())}")

    for step in range(1, STEPS + 1):
        x, y = batch()
        logits = model(x)
        loss = F.cross_entropy(logits.reshape(-1, len(chars)), y.reshape(-1))
        opt.zero_grad()
        loss.backward()
        opt.step()
        if step % 50 == 0 or step == 1:
            print(f"step {step:3d} | loss {loss.item():.4f}")

    model.eval()
    start = "النموذج"
    idx = torch.tensor([[stoi.get(c, 0) for c in start]])
    out = list(start)
    with torch.no_grad():
        for _ in range(80):
            logits = model(idx[:, -BLOCK:])[:, -1, :] / 0.8
            probs = F.softmax(logits, dim=-1)
            nxt = torch.multinomial(probs, 1)
            out.append(itos[int(nxt)])
            idx = torch.cat([idx, nxt], dim=1)
    print("\n=== نص مولّد ===")
    print("".join(out))

    torch.save(model.state_dict(), "mini_gpt.pt")
    print("\nتم حفظ الأوزان في mini_gpt.pt")


if __name__ == "__main__":
    main()
