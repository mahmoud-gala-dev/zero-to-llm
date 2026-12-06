import numpy as np
sr = 16000
t = np.linspace(0, 0.4, int(sr * 0.4), endpoint=False)
sig = np.where(t < 0.2, 0.0, 0.6 * np.sin(2 * np.pi * 300 * t))
frame, hop = 400, 160
feats = []
for i in range(0, len(sig) - frame, hop):
    f = sig[i:i + frame]
    energy = float(np.sqrt(np.mean(f ** 2)))
    zcr = float(np.mean(np.abs(np.diff(np.sign(f))) > 0))
    feats.append((round(energy, 3), round(zcr, 3)))
print("frames", len(feats))
print("silent frame", feats[0])
print("voiced frame", feats[-1])
