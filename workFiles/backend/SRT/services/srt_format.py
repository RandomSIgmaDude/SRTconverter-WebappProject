def fmt(t):
    ms = round(t * 1000)
    h, ms = divmod(ms, 3_600_000)
    m, ms = divmod(ms, 60_000)
    s, ms = divmod(ms, 1000)
    return f"{h:02}:{m:02}:{s:02},{ms:03}"

def srt_formatProcess(segments, char_at_most=4, max_gap=1.0):
    blocks = []
    texts, start, end, chars = [], 0.0, 0.0, 0

    def flush():
        blocks.append(
            f"{len(blocks) + 1}\n{fmt(start)} --> {fmt(end)}\n{''.join(texts).strip()}\n"
        )

    for seg in segments:                      # ใช้กับ generator ได้ตรงๆ
        if seg.words is None:
            raise ValueError("seg.words เป็น None: ลืมใส่ word_timestamps=True")
        for w in seg.words:
            n = len(w.word.strip())
            if texts and (chars + n > char_at_most or w.start - end > max_gap):
                flush()
                texts, chars = [], 0
            if not texts:
                start = w.start
            texts.append(w.word)
            end = w.end
            chars += n
    if texts:
        flush()

    print("Srt formatted")
    srt_txt = "\n".join(blocks)

    return srt_txt