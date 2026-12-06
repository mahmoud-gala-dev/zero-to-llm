import numpy as np
np.set_printoptions(precision=2, suppress=True, linewidth=120)
tokens = ["ال", "ذكاء", "يتعلم", "من", "البيانات"]
ids = [3, 11, 7, 2, 9]
d = 4
rng = np.random.default_rng(0)
E = rng.normal(size=(12, d))
X = E[ids]
def pos_enc(n, d):
    pe = np.zeros((n, d))
    for p in range(n):
        for i in range(0, d, 2):
            pe[p, i] = np.sin(p / 10000 ** (i / d))
            if i + 1 < d:
                pe[p, i + 1] = np.cos(p / 10000 ** (i / d))
    return pe
H = X + pos_enc(5, d)
Wq, Wk, Wv = (rng.normal(size=(d, d)) for _ in range(3))
Q, K, V = H @ Wq, H @ Wk, H @ Wv
scores = Q @ K.T / np.sqrt(d)
print("== causal mask ==")
mask = np.triu(np.ones((5, 5)), 1).astype(bool)
print(mask)
sm = np.where(mask, -1e9, scores * 0.25)
w2 = np.exp(sm - sm.max(axis=-1, keepdims=True))
w2 = w2 / w2.sum(axis=-1, keepdims=True)
print("== causal weights (softer scale) ==")
print(w2)
print("row sums", w2.sum(axis=1))
print("== context window ==")
long = [f"tok{i}" for i in range(1, 13)]
print("all", len(long), long)
print("window 6", long[-6:])
print("== parallel vs loop ==")
n = 5
print("pairs scored at once", scores.shape, "=", scores.size)
print("sequential steps a loop would take", n)
