def params(d_model, layers, vocab):
    per_layer = 12 * d_model ** 2
    return layers * per_layer + vocab * d_model

def flops_per_token(d_model, layers):
    return 2 * 12 * d_model ** 2 * layers

for name, d, l, v in (("tiny", 128, 4, 8000), ("small", 768, 12, 50000)):
    p = params(d, l, v)
    print(name, "params", p, "flops/token", flops_per_token(d, l))
print("ratio params", round(params(768, 12, 50000) / params(128, 4, 8000), 1))
