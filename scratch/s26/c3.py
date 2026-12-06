text = "الذكاء الاصطناعي يتعلم من البيانات."
chars = sorted(set(text))
vocab = ["<unk>"] + chars
stoi = {c: i for i, c in enumerate(vocab)}
print("size", len(vocab))
print("first", vocab[:6])
print("id of space", stoi[" "])
print("unknown ->", stoi.get("z", stoi["<unk>"]))
