from faster_whisper import WhisperModel

model_types = {
    0: "base",
    1: "small",
    2: "medium",
    3: "turbo",
}

# เก็บโมเดลล่าสุดไว้ใช้ซ้ำ (เก็บตัวเดียวเพื่อประหยัด RAM)
_cache = {"size": None, "model": None}


def modelSizeSelector(data):
    try:
        key = int(data["model_temp"])
    except (KeyError, ValueError, TypeError):
        raise ValueError("model_temp must be a number from 0 to 3")

    model_size = model_types.get(key)
    if model_size is None:
        raise ValueError("Invalid model selection")
    return model_size


def getModel(model_size):
    if _cache["size"] != model_size:
        _cache["model"] = WhisperModel(
            model_size, device="cpu", compute_type="int8"
        )
        _cache["size"] = model_size
        print("model loaded:", model_size)
    return _cache["model"]


def verification(data, info):
    expected = str(data["languages"])
    return expected == info.language.lower()


def transcripting(model_size, file, data):
    model = getModel(model_size)
    segments, info = model.transcribe(file)
    print("language detected:", info.language)

    if not verification(data, info):
        return False, "unmatched language"

    segments = list(segments)

    return True, (segments, info)


def transcriptProcess(file, data):
    model_size = modelSizeSelector(data)
    state, value = transcripting(model_size, file, data)
    if not state:
        return False, value

    return True, value