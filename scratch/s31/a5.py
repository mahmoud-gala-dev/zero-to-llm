import numpy as np
sr = 8000
t = np.linspace(0, 0.5, sr // 2, endpoint=False)
sig = np.sin(2 * np.pi * 500 * t) + 0.5 * np.sin(2 * np.pi * 1500 * t)
frame, hop = 256, 128
spec = []
for i in range(0, len(sig) - frame, hop):
    win = sig[i:i + frame] * np.hanning(frame)
    mag = np.abs(np.fft.rfft(win))
    spec.append(int(np.argmax(mag)))
freqs = [b * sr / frame for b in spec]
print("frames", len(spec))
print("bins", sorted(set(spec))[:5])
print("top freq", round(max(freqs), 0))
