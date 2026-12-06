import numpy as np
words = ["كتاب", "شمس", "قلم"]
centroids = {"كتاب": [0.8, 0.2], "شمس": [0.1, 0.9], "قلم": [0.5, 0.5]}
tests = [([0.75, 0.25], "كتاب"), ([0.15, 0.85], "شمس"), ([0.45, 0.6], "قلم")]
correct = 0
for feats, truth in tests:
    dists = {w: float(np.linalg.norm(np.array(feats) - np.array(c))) for w, c in centroids.items()}
    pred = min(dists, key=dists.get)
    correct += pred == truth
    print("features", feats, "-> pred", pred, "true", truth)
print("accuracy", round(correct / len(tests), 2))
