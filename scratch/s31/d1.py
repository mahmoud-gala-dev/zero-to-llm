import numpy as np
sr = 16000
frame, hop = 400, 160
# تسجيل فيه صمت ثم كلام ثم صمت ثم كلام
def tone(f, dur): 
    t = np.arange(int(sr * dur)) / sr
    return 0.4 * np.sin(2 * np.pi * f * t)
sig = np.concatenate([np.zeros(int(sr * 0.5)), tone(300, 0.6), np.zeros(int(sr * 0.4)), tone(420, 0.5), np.zeros(int(sr * 0.3))])
n = 1 + (len(sig) - frame) // hop
energy = np.array([np.sqrt((sig[i*hop:i*hop+frame] ** 2).mean()) for i in range(n)])
thr = 0.02
voiced = energy > thr
# ابحث عن بدايات ونهايات الكلام
segs, start = [], None
for i, v in enumerate(voiced):
    if v and start is None: start = i
    if not v and start is not None:
        if i - start >= 3: segs.append((start, i))
        start = None
if start is not None: segs.append((start, len(voiced)))
print("إطارات:", n, "حد الطاقة:", thr)
print("مقاطع كلام مكتشفة:", len(segs))
for a, b in segs:
    print(f"  من {round(a*hop/sr,2)}s إلى {round((b*hop)/sr,2)}s بطول {round((b-a)*hop/sr,2)}s")
print("نسبة الإطارات الصوتية:", round(voiced.mean(), 2))
