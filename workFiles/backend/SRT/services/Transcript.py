
from faster_whisper import WhisperModel

model_types = {
    0: "base",
    1: "small",
    2: "medium",
    3: "turbo"
}


def modelSizeSelector(data):
    model_size = model_types.get(int(data["model_temp"]))

    if model_size is None:
        raise ValueError("Invalid model selection")

    return model_size


def transcripting(model_size, file):
    model = WhisperModel(
        model_size,
        device="cpu",
        compute_type="int8"
    )

    print("model seltected")

    segments, info = model.transcribe(file)

    print("transcripted")

    return segments, info


# Main
def transcriptProcess(file, data):
    model_size = modelSizeSelector(data)

    segments, info = transcripting(model_size, file)

    return segments, info

