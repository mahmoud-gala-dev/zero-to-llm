// إصلاحات محتوى مؤكدة بعد مراجعة تشغيل كل أمثلة الكود. كل تعديل هنا له سبب مكتوب.
// الشكل: { رقم الدرس: { code: { رقم البلوك: { code, output } }, inlineCode: { رقم الفقرة: رقم البلوك }, note } }
export const contentFixes = {
  8: {
    code: {
      0: {
        code: "import pandas as pd\n\n# نجهّز ملف المبيعات الأول عشان المثال يشتغل لوحده\nwith open(\"sales.csv\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"product,qty,price\\n\")\n    f.write(\"لابتوب,2,9000\\n\")\n    f.write(\"ماوس,5,150\\n\")\n    f.write(\"كيبورد,3,300\\n\")\n    f.write(\"ماوس,5,150\\n\")\n    f.write(\"شاشة,,2500\\n\")\n\ndf = pd.read_csv(\"sales.csv\")\nprint(df.head())\nprint(df.shape)\n\n# تنظيف: نشيل الصفوف الفاضية والمكررة\ndf = df.dropna()\ndf = df.drop_duplicates()\n\n# أعلى المنتجات مبيعًا\nbest = df.groupby(\"product\")[\"qty\"].sum().sort_values(ascending=False)\nprint(best.head(3))",
        output: "product  qty  price\n0  لابتوب  2.0   9000\n1    ماوس  5.0    150\n2  كيبورد  3.0    300\n3    ماوس  5.0    150\n4    شاشة  NaN   2500\n(5, 3)\nproduct\nماوس      5.0\nكيبورد    3.0\nلابتوب    2.0\nName: qty, dtype: float64",
      },
    },
    note: "المثال كان بيقرأ ملف sales.csv مش موجود، فالكود كان بيفشل. بقى بينشئ الملف الأول.",
  },
  27: {
    code: {
      0: {
        code: "import torch, torch.nn.functional as F\n\n# احتمالات خام من نموذج وهمي لخمس كلمات محتملة\nlogits = torch.tensor([4.0, 3.0, 1.5, 0.5, 0.0])\nwords = [\"الذكاء\", \"البيانات\", \"التعلم\", \"النموذج\", \"الكود\"]\n\nprint(\"الحرارة 0.5 — التوزيع يبقى حاد:\")\np = F.softmax(logits / 0.5, dim=-1)\nprint([round(float(v), 3) for v in p])\n\nprint(\"الحرارة 1.5 — التوزيع يبقى أوسع:\")\np = F.softmax(logits / 1.5, dim=-1)\nprint([round(float(v), 3) for v in p])\n\n# top-k: نشيل الكلمات اللي احتمالها ضعيف قبل السحب\ntop_k = 3\ntopv, topi = torch.topk(logits, top_k)\nprobs = F.softmax(topv, dim=-1)\nprint(\"أول\", top_k, \"كلمات:\", [words[i] for i in topi.tolist()])\nprint(\"احتمالها بعد top-k:\", [round(float(v), 3) for v in probs])\n\ntorch.manual_seed(0)\npicks = torch.multinomial(probs, 10, replacement=True)\nprint(\"عشر سحبات:\", [words[topi[i].item()] for i in picks])",
        output: "الحرارة 0.5 — التوزيع يبقى حاد:\n[0.875, 0.118, 0.006, 0.001, 0.0]\nالحرارة 1.5 — التوزيع يبقى أوسع:\n[0.535, 0.275, 0.101, 0.052, 0.037]\nأول 3 كلمات: ['الذكاء', 'البيانات', 'التعلم']\nاحتمالها بعد top-k: [0.69, 0.254, 0.057]\nعشر سحبات: ['التعلم', 'البيانات', 'الذكاء', 'البيانات', 'الذكاء', 'البيانات', 'الذكاء', 'الذكاء', 'الذكاء', 'الذكاء']",
      },
    },
    note: "المثال كان بيعتمد على متغير model من الدرس اللي قبله فكان بيطلع NameError لوحده. بقى مثال قايم بذاته ومخرجاته ثابتة.",
  },
  128: {
    code: {
      0: {
        notes: [{ line: 'acc', note: 'الأرقام بتفرق شوية بين إصدارات sklearn. الشكل هو المهم، والقيم دي من تشغيل حقيقي.' }],
        output: "acc: 1.0 prec: 1.0 rec: 1.0",
      },
    },
    note: "الأرقام كانت مسجلة من إصدار أقدم من sklearn. اتحدثت من تشغيل حقيقي، ومكتوب إن الأرقام بتفرق شوية بين الإصدارات.",
  },
  129: {
    code: {
      0: {
        notes: [{ line: 'acc', note: 'الأرقام بتفرق شوية بين إصدارات sklearn. الشكل هو المهم، والقيم دي من تشغيل حقيقي.' }],
        output: "train: (60, 2) test: (20, 2) pos in test: 9",
      },
    },
    note: "نفس سبب 16.3: رقم pos in test كان مسجل من إصدار تاني.",
  },
  156: {
    code: {
      0: {
        code: "import torch\nimport torch.nn as nn\n\nlin = nn.Linear(3, 2)\nprint(\"weight\", lin.weight.shape, \"bias\", lin.bias.shape)\n\n# نثبت الأوزان عشان الناتج يبقى ثابت في كل مرة\nwith torch.no_grad():\n    lin.weight.copy_(torch.tensor([[1.0, 0.0, 0.0], [0.0, 1.0, 0.0]]))\n    lin.bias.zero_()\n\nprint(\"out\", lin(torch.tensor([[1.0, 2.0, 3.0]])).detach().numpy().round(3))",
        output: "weight torch.Size([2, 3]) bias torch.Size([2])\nout [[1. 2.]]",
      },
    },
    note: "الأوزان كانت عشوائية فالمخرج بيختلف كل مرة. اتثبتت الأوزان عشان المثال يبقى ثابت.",
  },
  158: {
    code: {
      0: {
        code: "import torch\nimport torch.nn as nn\nimport torch.optim as optim\n\nX = torch.tensor([[1.0], [2.0], [3.0], [4.0]])\ny = torch.tensor([[3.0], [5.0], [7.0], [9.0]])\n\ndef run(kind, lr, steps=200):\n    torch.manual_seed(0)\n    model = nn.Linear(1, 1)\n    opt = optim.SGD(model.parameters(), lr=lr) if kind == \"sgd\" else optim.Adam(model.parameters(), lr=lr)\n    for _ in range(steps):\n        opt.zero_grad()\n        loss = ((model(X) - y) ** 2).mean()\n        loss.backward()\n        opt.step()\n    return round(float(model.weight.item()), 3), round(float(model.bias.item()), 3)\n\nprint(\"sgd  w b:\", run(\"sgd\", 0.05))\nprint(\"adam w b:\", run(\"adam\", 0.05))\nprint(\"العلاقة الصحيحة: y = 2x + 1\")",
        output: "sgd  w b: (1.997, 1.01)\nadam w b: (1.785, 1.614)\nالعلاقة الصحيحة: y = 2x + 1",
      },
    },
    note: "قيمة loss كانت بتفرق في آخر رقم بين إصدارات torch. بقت المقارنة على الوزن والثابت.",
  },
  161: {
    code: {
      0: {
        code: "import torch\nimport torch.nn as nn\n\nmodel = nn.Linear(1, 1)\nwith torch.no_grad():\n    model.weight.fill_(2.0)\n    model.bias.fill_(1.0)\n\ntorch.save(model.state_dict(), \"model.pt\")\n\nm2 = nn.Linear(1, 1)\nm2.load_state_dict(torch.load(\"model.pt\"))\nprint(\"same weights\", torch.allclose(model.weight, m2.weight))\nprint(\"w\", round(float(m2.weight.item()), 3), \"b\", round(float(m2.bias.item()), 3))\nprint(\"توقع عند x=3:\", round(float(m2(torch.tensor([[3.0]]))), 3))",
        output: "same weights True\nw 2.0 b 1.0\nتوقع عند x=3: 7.0",
      },
    },
    note: "المخرج كان بيوري أوزان عشوائية. اتثبتت عشان الحفظ والتحميل يبان أثره بوضوح.",
  },
  175: {
    code: {
      0: {
        output: "words ['سيارة', 'طريق', 'قط', 'كلب', 'هرة', 'وقود']\nemb [[0.1, 0.14], [0.1, 0.14], [0.09, -0.02], [0.09, -0.02], [0.09, -0.02], [0.1, 0.14]]",
      },
    },
    note: "المخرج المسجل كان من نسخة قديمة من الكود. اتحدث من تشغيل حقيقي.",
  },
  40: {
    inlineCode: {"2": 0},
    note: "الفقرة كانت بتقول «جرّب الكود في المثال التالي» ومفيش كود بعدها. بقى المثال بيتعرض جوه الشرح مكانه.",
  },
}
