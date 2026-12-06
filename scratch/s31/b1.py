import numpy as np
def frame_signal(sig, frame=400, hop=160):
    return [sig[i:i + frame] for i in range(0, len(sig) - frame, hop)]
def transcribe_stub(frames):
    voiced = sum(1 for f in frames if np.sqrt(np.mean(f ** 2)) > 0.05)
    return f"كلمات تقريبية: {voiced // 5 + 1}"
sig = np.concatenate([np.zeros(1600), 0.5 * np.sin(np.linspace(0, 40, 4800)), np.zeros(800)])
frames = frame_signal(sig)
print("audio samples", len(sig), "frames", len(frames))
print("transcript:", transcribe_stub(frames))
