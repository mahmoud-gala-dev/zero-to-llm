# ZERO TO LLM — الدرس 14: مدخل إلى تعلم الآلة
# المرحلة: أساسيات Machine Learning
# التشغيل: python lesson.py
# الاختبار: python test_lesson.py

# ===== تقسيم البيانات =====
from sklearn.model_selection import train_test_split

X = [[50, 2], [70, 3], [90, 3], [110, 4], [130, 4], [60, 2]]
y = [200, 280, 350, 430, 520, 240]

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.33, random_state=42
)

print("تدريب:", len(X_train), "اختبار:", len(X_test))
