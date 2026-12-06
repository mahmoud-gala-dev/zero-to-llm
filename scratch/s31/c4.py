base_sr = 16000
text = "هذه جملة تجريبية لقياس سرعة الكلام"
chars = len(text)
# متوسط 14 حرفًا في الثانية في القراءة العادية
base_sec = chars / 14
for rate in (0.75, 1.0, 1.25, 1.5, 2.0):
    sec = base_sec / rate
    print(f"سرعة {rate}x -> {round(sec, 2)} ثانية، عينات {int(sec * base_sr)}")
# تحذير: تغيير السرعة بضرب العينات يغير النغمة أيضًا
samples = 32000
for r in (0.5, 2.0):
    print(f"إعادة تشغيل {r}x لملف 32000 عينة -> {int(samples / r)} عينة مسموعة")
