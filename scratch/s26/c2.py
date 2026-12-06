text = "الذكاء الاصطناعي يتعلم من البيانات. البيانات كثيرة ومتنوعة."
chars = sorted(set(text))
stoi = {c: i for i, c in enumerate(chars)}
ids = [stoi[c] for c in text]
block = 8
xs, ys = [], []
for i in range(0, len(ids) - block - 1, block):
    xs.append(ids[i:i + block])
    ys.append(ids[i + 1:i + block + 1])
print("pairs", len(xs))
print("x0", xs[0])
print("y0", ys[0])
