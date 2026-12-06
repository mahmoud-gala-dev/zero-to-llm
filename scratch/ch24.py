import numpy as np
np.set_printoptions(precision=2, suppress=True, linewidth=120)
tokens = ["ال", "ذكاء", "يتعلم", "من", "البيانات"]
ids = [3, 11, 7, 2, 9]
d = 4
rng = np.random.default_rng(0)
E = rng.normal(size=(12, d))
X = E[ids]
print("== embeddings ==")
print("shape", X.shape)
print(X)
def pos_enc(n, d):
    pe = np.zeros((n, d))
    for p in range(n):
        for i in range(0, d, 2):
            pe[p, i] = np.sin(p / 10000 ** (i / d))
            if i + 1 < d:
                pe[p, i + 1] = np.cos(p / 10000 ** (i / d))
    return pe
PE = pos_enc(5, d)
print("== positional ==")
print(PE)
H = X + PE
print("== H = X + PE (first row) ==")
print(H[0])
Wq, Wk, Wv = (rng.normal(size=(d, d)) for _ in range(3))
Q, K, V = H @ Wq, H @ Wk, H @ Wv
print("== Q (first row) ==", Q[0])
scores = Q @ K.T / np.sqrt(d)
print("== raw scores ==")
print(scores)
w = np.exp(scores - scores.max(axis=-1, keepdims=True))
w = w / w.sum(axis=-1, keepdims=True)
print("== attention weights row0 ==", w[0], "sum", w[0].sum())
out = w @ V
print("== output row0 ==", out[0])
mask = np.triu(np.ones((5, 5)), 1).astype(bool)
sm = np.where(mask, -1e9, scores)
w2 = np.exp(sm - sm.max(axis=-1, keepdims=True))
w2 = w2 / w2.sum(axis=-1, keepdims=True)
print("== causal weights ==")
print(w2)
print("== causal row0 ==", w2[0])
