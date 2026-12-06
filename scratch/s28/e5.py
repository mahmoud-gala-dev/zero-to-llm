import numpy as np
index = {
    "doc1": np.array([0.9, 0.1, 0.0]),
    "doc2": np.array([0.0, 0.8, 0.2]),
    "doc3": np.array([0.1, 0.2, 0.9]),
}
query = np.array([0.85, 0.15, 0.05])
scores = {k: float(np.dot(v, query) / (np.linalg.norm(v) * np.linalg.norm(query))) for k, v in index.items()}
top = sorted(scores.items(), key=lambda kv: -kv[1])[:2]
print("scores", {k: round(v, 3) for k, v in scores.items()})
print("top", top)
print("stored vectors", len(index))
