import numpy as np
sr = 16000
dur = 1.0
t = np.linspace(0, dur, int(sr * dur), endpoint=False)
sig = 0.5 * np.sin(2 * np.pi * 440 * t)
print("samples", len(sig), "duration s", round(len(sig) / sr, 2))
print("first 5", [round(float(x), 3) for x in sig[:5]])
print("min", round(float(sig.min()), 3), "max", round(float(sig.max()), 3))
