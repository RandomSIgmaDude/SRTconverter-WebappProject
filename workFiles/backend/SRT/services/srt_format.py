from SRT.services.word_builder import buildUnits

# NEW: groupingType VALUES SENT BY THE FRONTEND
GROUP_BY_CHARS = 0
GROUP_BY_WORDS = 1


def _wholeNumber(value, name):
    """accept 3 or "3"; refuse 2.5, true, "abc", missing"""
    if isinstance(value, int) and not isinstance(value, bool):
        return value
    if isinstance(value, str) and value.strip().isdigit():
        return int(value)
    raise ValueError(f"{name} must be a whole number")


# NEW: CHECKS groupingType AND groupingSize BEFORE THE SLOW MODEL WORK STARTS
def groupingSelector(data):
    grouping_type = _wholeNumber(data.get("groupingType"), "groupingType")
    if grouping_type not in (GROUP_BY_CHARS, GROUP_BY_WORDS):
        raise ValueError("groupingType must be 0 (by chars) or 1 (by words)")

    grouping_size = _wholeNumber(data.get("groupingSize"), "groupingSize")
    if grouping_size < 1:
        raise ValueError("groupingSize must be at least 1")

    return grouping_type, grouping_size


def fmt(t):
    """turn seconds (float) into srt time: hh:mm:ss,mmm"""
    ms = round(t * 1000)
    h, ms = divmod(ms, 3_600_000)
    m, ms = divmod(ms, 60_000)
    s, ms = divmod(ms, 1000)
    return f"{h:02}:{m:02}:{s:02},{ms:03}"


# CHANGED: groupingType + groupingSize REPLACE char_at_most, AND THE SILENCE
# CHANGED: SPLIT (max_gap) IS REMOVED. LANGUAGE DECIDES HOW WORDS ARE BUILT
def srt_formatProcess(segments, language, grouping_type, grouping_size):
    """group whole-word units into subtitle blocks.

    a block closes before a unit that would push it past grouping_size.
    a unit bigger than grouping_size goes alone in its own block, whole,
    because cutting a word would change its meaning.
    """
    blocks = []
    units = buildUnits(segments, language)

    def weight(unit):
        if grouping_type == GROUP_BY_WORDS:
            return unit.word_count
        return unit.char_count

    def flush(block):
        text = "".join(u.text for u in block).strip()
        blocks.append(
            f"{len(blocks) + 1}\n{fmt(block[0].start)} --> {fmt(block[-1].end)}\n{text}\n"
        )

    block, total = [], 0
    for unit in units:
        size = weight(unit)
        if block and total + size > grouping_size:
            flush(block)
            block, total = [], 0
        block.append(unit)
        total += size
    if block:
        flush(block)

    print("Srt formatted")
    srt_txt = "\n".join(blocks)

    return srt_txt
