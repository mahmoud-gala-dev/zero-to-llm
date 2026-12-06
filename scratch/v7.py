import numpy as np
np.set_printoptions(precision=2, suppress=True)
for d in (4, 16, 64):
    rng = np.random.default_rng(0)
    H = rng.normal(size=(5, d))
    Wq, Wk = rng.normal(size=(d, d)), rng.normal(size=(d, d))
    raw = (H @ Wq) @ (H @ Wk).T
    row=[]
    for name, s in (("raw", raw), ("scaled", raw / np.sqrt(d))):
        e = np.exp(s - s.max(axis=1, keepdims=True))
        w = e / e.sum(axis=1, keepdims=True)
        row.append((name, round(float(w[0].max()), 3)))
    print(d, row)
