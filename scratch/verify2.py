import numpy as np
np.set_printoptions(precision=2, suppress=True)
rng = np.random.default_rng(0)
H = rng.normal(size=(5, 4))
Wq, Wk = rng.normal(size=(4, 4)), rng.normal(size=(4, 4))
raw = (H @ Wq) @ (H @ Wk).T
for name, s in (("raw", raw), ("scaled", raw / np.sqrt(4))):
    e = np.exp(s - s.max(axis=1, keepdims=True))
    w = e / e.sum(axis=1, keepdims=True)
    print(name, "max weight row0", round(float(w[0].max()), 2))
