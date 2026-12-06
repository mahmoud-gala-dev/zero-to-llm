def transcribe_stub(path):
    return "السلام عليكم كيف حالك"
def whisper_style_pipeline(path):
    text = transcribe_stub(path)
    return {"text": text.strip(), "chars": len(text.strip())}
print(whisper_style_pipeline("/tmp/voice.wav"))
print("real model call is one line: model.transcribe(path)")
