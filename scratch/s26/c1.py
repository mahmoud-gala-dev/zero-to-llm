text = "الذكاء الاصطناعي يتعلم من البيانات. البيانات كثيرة ومتنوعة."
chars = sorted(set(text))
stoi = {c: i for i, c in enumerate(chars)}
itos = {i: c for c, i in stoi.items()}
ids = [stoi[c] for c in text[:12]]
print("chars", len(chars))
print("ids", ids)
print("back", "".join(itos[i] for i in ids))
