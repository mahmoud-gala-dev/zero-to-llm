def decide(domain_shift, data_size, budget_gpu, task_style):
    if not domain_shift and task_style == "عام":
        return "استخدم نموذجًا جاهزًا بلا تدريب"
    if data_size < 500 or not budget_gpu:
        return "ابدأ بـ RAG أو prompt engineering"
    if domain_shift and data_size >= 500:
        return "Fine-Tuning كامل أو LoRA"
    return "LoRA"
cases = [
    (False, 100, False, "عام"),
    (True, 200, False, "متخصص"),
    (True, 5000, True, "متخصص"),
    (True, 1000, False, "متخصص"),
]
for c in cases:
    print(c, "->", decide(*c))
