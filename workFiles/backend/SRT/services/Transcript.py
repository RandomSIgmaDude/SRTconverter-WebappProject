import av
from faster_whisper import WhisperModel

model_types = {
    0: "base",
    1: "small",
    2: "medium",
    3: "turbo",
}

# NEW: ONLY THESE LANGUAGES ARE SUPPORTED (WHISPER LANGUAGE CODES)
SUPPORTED_LANGUAGES = ("th", "en")

# keep the last loaded model for reuse (only one, to save ram)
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


# NEW: CHECK "languages" BEFORE ANY HEAVY WORK (LIKE modelSizeSelector DOES FOR
# NEW: model_temp). BEFORE, A MISSING KEY WAS ONLY FOUND AFTER LOADING THE MODEL AND
# NEW: DECODING THE WHOLE FILE, AND THEN CRASHED THE SERVER WITH KeyError
def languageSelector(data):
    language = data.get("languages")
    if not isinstance(language, str) or not language.strip():
        raise ValueError("languages is required, e.g. \"th\"")

    # NEW: NORMALIZE SO " TH " AND "th" BOTH MATCH
    language = language.strip().lower()
    if language not in SUPPORTED_LANGUAGES:
        raise ValueError(f"languages must be one of: {', '.join(SUPPORTED_LANGUAGES)}")
    return language


# CHANGED: TAKES THE ALREADY-CHECKED LANGUAGE INSTEAD OF THE WHOLE data DICT
def verification(language, info):
    return language == info.language.lower()


# CHANGED: TAKES language INSTEAD OF data
def transcripting(model_size, file, language):
    model = getModel(model_size)

    # FIX: word_timestamps=True IS REQUIRED, srt_format READS seg.words
    # FIX: A FILE THAT IS NOT AUDIO/VIDEO NOW GIVES A CLEAN ERROR INSTEAD OF A 500 CRASH
    try:
        segments, info = model.transcribe(file, word_timestamps=True)
    except av.error.FFmpegError:
        raise ValueError("could not read the file as audio or video")

    print("language detected:", info.language)

    # segments is lazy: checking the language first skips the slow transcription on a mismatch
    if not verification(language, info):
        return False, "unmatched language"

    segments = list(segments)

    # FIX: RETURN ONLY THE SEGMENTS; srt_format EXPECTS SEGMENTS, NOT (segments, info)
    return True, segments


# CHANGED: SETTINGS ARE NOW CHECKED IN THE PIPELINE BEFORE THIS RUNS
def transcriptProcess(file, model_size, language):
    state, value = transcripting(model_size, file, language)
    if not state:
        return False, value

    return True, value
