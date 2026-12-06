for sr in (8000, 16000, 44100):
    print("rate", sr, "samples per second", sr, "max freq (nyquist)", sr // 2)
print("size 10s at 16k (16-bit)", 16000 * 10 * 2, "bytes")
