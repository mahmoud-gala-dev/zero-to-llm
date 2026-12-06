# توثيق طريقة التشغيل من إعدادات المشروع
project = {
    "name": "My First AI",
    "python": "3.11",
    "install": ["pip install -r requirements.txt"],
    "run": "streamlit run app.py",
    "env": ["LLM_API_KEY", "MODEL_NAME"],
    "port": 8501,
}
lines = [f"# {project['name']}", "", f"يتطلب Python {project['python']}.", "", "## التثبيت", "```"]
lines += project["install"] + ["```", "", "## التشغيل", "```", project["run"], "```", "", "## المتغيرات"]
lines += [f"- {e}" for e in project["env"]]
lines += ["", f"ثم افتح http://localhost:{project['port']}"]
readme = "\n".join(lines)
print(readme)
print("----")
print("عدد أسطر التوثيق:", len(lines))
print("متغيرات مطلوبة:", len(project["env"]))
