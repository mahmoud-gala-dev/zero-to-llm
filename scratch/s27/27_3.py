import math
for loss in (3.4, 2.0, 1.0):
    print("loss", loss, "perplexity", round(math.exp(loss), 2))
