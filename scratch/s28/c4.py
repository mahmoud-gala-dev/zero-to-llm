import random
docs = [f"وثيقة رقم {i} عن سياسة الشركة." for i in range(1, 11)]
random.seed(0)
random.shuffle(docs)
cut = int(len(docs) * 0.8)
train, test = docs[:cut], docs[cut:]
print("total", len(docs), "train", len(train), "test", len(test))
print("overlap", len(set(train) & set(test)))
print("first train", train[0])
print("first test ", test[0])
