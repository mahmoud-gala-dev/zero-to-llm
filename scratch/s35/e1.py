# واجهة محادثة بسيطة: نفس المنطق اللي Streamlit أو Gradio بتحتاجه
session = {"messages": [], "count": 0}
def chat_ui(state, user_text):
    state["messages"].append({"role": "user", "text": user_text})
    reply = f"رد على: {user_text}"
    state["messages"].append({"role": "assistant", "text": reply})
    state["count"] += 1
    return reply
print("بداية المحادثة، الرسائل:", len(session["messages"]))
for t in ["أهلاً", "إيه هو الـ LLM؟"]:
    r = chat_ui(session, t)
    print(f"المستخدم: {t}\n  البوت: {r}")
print("عدد الرسائل بعد دورتين:", len(session["messages"]))
print("عدد الدورات:", session["count"])
print("ترتيب الأدوار:", [m["role"] for m in session["messages"]])
