"""مشروع المرحلة 6 — نموذج يتعرف على أرقام/أشكال مكتوبة بخط اليد (نسخة تعمل بلا تنزيل).
بدل تنزيل MNIST (يحتاج إنترنت)، نولّد بيانات 8x8 تشبه رقمين: 0 و1، ثم ندرّب شبكة صغيرة.
التشغيل: python train_nn.py
"""
import torch
import torch.nn as nn

torch.manual_seed(0)


def make_digit(zero=True, noise=0.15):
    """رسم 8x8: صفر = إطار دائري، واحد = خط رأسي."""
    img = torch.zeros(8, 8)
    if zero:
        img[1:7, 2:6] = 1.0
        img[2:6, 3:5] = 0.0
    else:
        img[1:7, 3:5] = 1.0
    img = img + torch.randn(8, 8) * noise
    return img.clamp(0, 1).flatten()


def make_dataset(n=400):
    xs, ys = [], []
    for i in range(n):
        label = i % 2
        xs.append(make_digit(zero=(label == 0)))
        ys.append(label)
    return torch.stack(xs), torch.tensor(ys)


class Net(nn.Module):
    def __init__(self):
        super().__init__()
        self.layers = nn.Sequential(
            nn.Linear(64, 32),
            nn.ReLU(),
            nn.Linear(32, 2),
        )

    def forward(self, x):
        return self.layers(x)


def main():
    X, y = make_dataset()
    X_train, y_train = X[:320], y[:320]
    X_test, y_test = X[320:], y[320:]

    model = Net()
    loss_fn = nn.CrossEntropyLoss()
    opt = torch.optim.Adam(model.parameters(), lr=0.01)

    for epoch in range(1, 31):
        model.train()
        opt.zero_grad()
        out = model(X_train)
        loss = loss_fn(out, y_train)
        loss.backward()
        opt.step()
        if epoch % 10 == 0:
            model.eval()
            with torch.no_grad():
                acc = (model(X_test).argmax(1) == y_test).float().mean().item()
            print(f"epoch {epoch:2d} | loss {loss.item():.4f} | دقة الاختبار {acc * 100:.1f}%")

    model.eval()
    with torch.no_grad():
        pred = model(X_test).argmax(1)
        acc = (pred == y_test).float().mean().item()
    print(f"\nالدقة النهائية على بيانات لم يرها النموذج: {acc * 100:.1f}%")
    print(f"عدد المعاملات: {sum(p.numel() for p in model.parameters())}")

    torch.save(model.state_dict(), "model.pt")
    print("تم حفظ الأوزان في model.pt")


if __name__ == "__main__":
    main()
