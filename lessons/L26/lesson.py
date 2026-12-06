# ZERO TO LLM — الدرس 26: بناء Mini GPT من الصفر
# المرحلة: Transformers وبناء LLM من الصفر
# التشغيل: python lesson.py
# الاختبار: python test_lesson.py

# ===== نموذج Mini GPT كامل =====
import torch, torch.nn as nn, torch.nn.functional as F
torch.manual_seed(0)

text = "الذكاء الاصطناعي يتعلم من البيانات. البيانات تصنع الفرق. التعلم رحلة."
chars = sorted(set(text))
stoi = {c: i for i, c in enumerate(chars)}
itos = {i: c for c, i in stoi.items()}

data = torch.tensor([stoi[c] for c in text])
block_size, n_embd, n_head, n_layer = 32, 64, 4, 2

class MiniGPT(nn.Module):
    def __init__(self, vocab):
        super().__init__()
        self.tok = nn.Embedding(vocab, n_embd)
        self.pos = nn.Embedding(block_size, n_embd)
        layer = nn.TransformerEncoderLayer(n_embd, n_head, n_embd * 4, batch_first=True, norm_first=True)
        self.blocks = nn.TransformerEncoder(layer, n_layer)
        self.ln = nn.LayerNorm(n_embd)
        self.head = nn.Linear(n_embd, vocab)

    def forward(self, idx):
        T = idx.shape[1]
        x = self.tok(idx) + self.pos(torch.arange(T, device=idx.device))
        mask = torch.triu(torch.ones(T, T, device=idx.device), diagonal=1).bool()
        x = self.blocks(x, mask=mask)
        return self.head(self.ln(x))

model = MiniGPT(len(chars))
opt = torch.optim.AdamW(model.parameters(), lr=3e-3)

for step in range(300):
    i = torch.randint(0, len(data) - block_size - 1, (16,))
    xb = torch.stack([data[j:j + block_size] for j in i])
    yb = torch.stack([data[j + 1:j + block_size + 1] for j in i])
    logits = model(xb)
    loss = F.cross_entropy(logits.view(-1, len(chars)), yb.view(-1))
    opt.zero_grad(); loss.backward(); opt.step()
    if step % 60 == 0:
        print("step", step, "loss", round(loss.item(), 3))

torch.save({"model": model.state_dict(), "stoi": stoi}, "mini_gpt.pt")
