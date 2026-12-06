import torch, torch.nn as nn
torch.manual_seed(0)
V, D, T, B = 30, 16, 8, 2
h = torch.randn(B, T, D)
head = nn.Linear(D, V, bias=False)
logits = head(h).detach()
print("hidden", tuple(h.shape))
print("logits", tuple(logits.shape))
print("next token guesses", logits[0, -1].argmax().item())
