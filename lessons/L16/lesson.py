# ZERO TO LLM — الدرس 16: استخدام Scikit-learn
# المرحلة: أساسيات Machine Learning
# التشغيل: python lesson.py
# الاختبار: python test_lesson.py

# ===== تصنيف زهور Iris =====
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, precision_score, recall_score

X, y = load_iris(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

model = LogisticRegression(max_iter=500)
model.fit(X_train, y_train)
pred = model.predict(X_test)

print("Accuracy:", round(accuracy_score(y_test, pred), 3))
print("Precision:", round(precision_score(y_test, pred, average="macro"), 3))
print("Recall:", round(recall_score(y_test, pred, average="macro"), 3))
