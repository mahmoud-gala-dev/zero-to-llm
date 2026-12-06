import numpy as np
sr = 16000
t = np.linspace(0, 0.5, sr // 2, endpoint=False)
sig = 0.7 * np.sin(2 * np.pi * 220 * t) + 0.2 * np.sin(2 * np.pi * 660 * t)
peak = float(np.abs(sig).max())
rms = float(np.sqrt(np.mean(sig ** 2)))
print("peak", round(peak, 3), "rms", round(rms, 3))
print("crest factor", round(peak / rms, 2))
normalized = sig / peak * 0.9
print("after normalize peak", round(float(np.abs(normalized).max()), 2))
