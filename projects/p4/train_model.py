"""مشروع المرحلة 4 — نموذج يتوقع نتائج من بيانات صغيرة.
انحدار خطي على بيانات مبيعات + تصنيف على بيانات زهور (iris).
التشغيل: python train_model.py
"""
import numpy as np
from sklearn.datasets import load_iris
from sklearn.linear_model import LinearRegression, LogisticRegression
from sklearn.metrics import accuracy_score, confusion_matrix
from sklearn.model_selection import train_test_split


def regression_demo():
    # مبيعات حسب عدد الإعلانات (بيانات صغيرة واضحة)
    ads = np.array([[1], [2], [3], [4], [5], [6], [7], [8]], dtype=float)
    sales = np.array([52, 58, 71, 78, 92, 96, 110, 118], dtype=float)

    x_train, x_test, y_train, y_test = train_test_split(ads, sales, test_size=0.25, random_state=0)
    model = LinearRegression().fit(x_train, y_train)
    pred = model.predict(x_test)

    print("=== انحدار خطي: المبيعات حسب الإعلانات ===")
    print(f"الميل (w): {model.coef_[0]:.2f} | نقطة البداية (b): {model.intercept_:.2f}")
    print(f"توقع عند 10 وحدات إعلان: {model.predict([[10]])[0]:.1f}")
    for x, y, p in zip(x_test.ravel(), y_test, pred):
        print(f"  إعلانات {x:.0f} -> الحقيقي {y:.0f} | التوقع {p:.1f}")


def classification_demo():
    data = load_iris()
    x_train, x_test, y_train, y_test = train_test_split(
        data.data, data.target, test_size=0.3, random_state=0, stratify=data.target)
    clf = LogisticRegression(max_iter=500).fit(x_train, y_train)
    pred = clf.predict(x_test)

    print("\n=== تصنيف: أنواع زهرة iris ===")
    print(f"دقة الاختبار: {accuracy_score(y_test, pred) * 100:.1f}%")
    print("مصفوفة الالتباس:")
    print(confusion_matrix(y_test, pred))
    print("أسماء الفئات:", list(data.target_names))


if __name__ == "__main__":
    regression_demo()
    classification_demo()
