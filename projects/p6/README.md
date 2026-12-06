# مشروع المرحلة 6 — شبكة عصبية تتعرف على شكلين

مشروع يعمل بلا إنترنت: يولّد صور 8x8 لشكلين (صفر وواحد) مع ضجيج، يدرّب شبكة صغيرة، ويقيس الدقة على بيانات لم يرها.

## التشغيل
```bash
cd projects/p6
pip install -r requirements.txt
python train_nn.py
```

## ما يثبته
- nn.Module وforward وCrossEntropyLoss.
- حلقة تدريب كاملة: zero_grad، forward، loss، backward، step.
- حفظ الأوزان واستخدام eval قبل القياس.

## لو أردت MNIST الحقيقي
```python
from torchvision import datasets, transforms
data = datasets.MNIST("data", train=True, download=True, transform=transforms.ToTensor())
```
يحتاج torchvision وإنترنت. المشروع الأساسي لا يحتاجه.
