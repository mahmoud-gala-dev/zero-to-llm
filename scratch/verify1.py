import numpy as np
np.set_printoptions(precision=2, suppress=True)
ids = [3, 11, 7, 2, 9]
d = 4
rng = np.random.default_rng(0)
E = rng.normal(size=(12, d))
X = E[ids]
print("shape", X.shape)
print(X)
print("similarity 0-1", round(float(X[0] @ X[1]), 2))
