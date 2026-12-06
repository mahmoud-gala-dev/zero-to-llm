import torch
torch.manual_seed(0)
logits = torch.randn(10)
for k in (1, 3):
    v, idx = torch.topk(logits, k)
    p = torch.softmax(v, dim=-1)
    print("k", k, "kept", idx.tolist(), "probs", [round(float(x), 2) for x in p])
