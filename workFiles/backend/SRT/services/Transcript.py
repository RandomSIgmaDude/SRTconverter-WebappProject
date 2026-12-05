from faster_whisper import WhisperModel

model_types = {
    0: "base",
    1: "small",
    2: "medium",
    3: "turbo"
}

def modelTemperatureSelector(data):
    model_temp = data["model_temp"]

    
    

def transcripting()

def transcriptProcess(file, data):
    

    modelTemperatureSelector(data)


    model = WhisperModel("small", device="cpu", compute_type="int8")

segments, info = model.transcribe("audio.mp3")

for segment in segments:
    print(segment.text)