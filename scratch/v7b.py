import numpy as np
np.set_printoptions(precision=2, suppress=True)
rng = np.random.default_rng(0)
Q = rng.normal(size=(5, 64))
K = rng.normal(size=(5, 64))
raw = Q @ K.T
for name, s in (("raw", raw), ("scaled", raw / np.sqrt(64))):
    e = np.exp(s - s.max(axis=1, keepdims=True))
    w = e / e.sum(axis=1, keepdims=True)
    print(name, "max weight row0", round(float(w[0].max()), 2), "spread", round(float(raw.max() - raw.min()), 1) if name == "raw" else round(float(s.max() - s.min()), 1))
