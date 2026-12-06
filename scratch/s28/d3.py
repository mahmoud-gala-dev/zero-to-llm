import torch
pairs = [
    ("ما مدة الضمان؟", "سنة واحدة."),
    ("هل الشحن مجاني؟", "نعم فوق 500 جنيه."),
]
ids = []
labels = []
for q, a in pairs:
    qids = [1] * len(q.split())
    aids = [2] * len(a.split())
    ids.append(qids + aids)
    labels.append([-100] * len(qids) + aids)
flat_ids = torch.tensor([i for row in ids for i in row])
flat_lab = torch.tensor([i for row in labels for i in row])
supervised = int((flat_lab != -100).sum())
print("total tokens", flat_ids.numel())
print("supervised tokens", supervised)
print("ignored tokens", flat_ids.numel() - supervised)
