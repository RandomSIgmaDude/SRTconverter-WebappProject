# NEW FILE: TURNS WHISPER'S WORD PIECES INTO WHOLE-WORD UNITS FOR srt_format.
# NEW FILE: THAI HAS NO SPACES, SO WHISPER CAN RETURN ONE WORD AS SEVERAL PIECES
# NEW FILE: (เจ้าหน้าที่ -> เจ้า + หน้า + ที่). PYTHAINLP DECIDES WHERE REAL WORDS END
import unicodedata
from dataclasses import dataclass

from pythainlp.tokenize import word_tokenize


@dataclass
class Unit:
    """the smallest piece of text a subtitle may contain; never cut in half"""

    text: str
    start: float
    end: float
    word_count: int
    char_count: int


def countChars(text):
    """count base letters only: skip spaces and marks above/below a letter.

    เจ้าหน้าที่ -> 7 (เ จ า ห น า ท), the marks ้ ี ่ are not counted
    """
    return sum(
        1
        for c in text
        if not c.isspace() and unicodedata.category(c) != "Mn"
    )


def _flattenWords(segments):
    """collect every whisper word piece from every segment, skipping blanks"""
    words = []
    for seg in segments:
        if seg.words is None:
            raise ValueError("seg.words is None: transcribe needs word_timestamps=True")
        words.extend(w for w in seg.words if w.word.strip())
    return words


def _buildEnglishUnits(words):
    # english words are already separated by spaces: one whisper word = one unit
    return [
        Unit(w.word, w.start, w.end, 1, countChars(w.word))
        for w in words
    ]


def _wordBoundaries(text):
    """return (boundary offsets, offset -> word count) from the thai dictionary"""
    boundaries = {0, len(text)}
    word_ends = []  # end offset of every real (non-space) dictionary word

    position = 0
    for token in word_tokenize(text, engine="newmm", keep_whitespace=True):
        index = text.find(token, position)
        if index < 0:  # safety: tokenizer changed the text, skip this token
            continue
        position = index + len(token)
        boundaries.update((index, position))
        if token.strip():
            word_ends.append(position)

    return boundaries, word_ends


def _buildThaiUnits(words):
    # all pieces joined into one text, with the offset where each piece ends
    text = "".join(w.word for w in words)
    piece_ends = []
    offset = 0
    for w in words:
        offset += len(w.word)
        piece_ends.append(offset)

    boundaries, word_ends = _wordBoundaries(text)

    units = []
    slow = 0  # first piece of the unit being built
    unit_start = 0  # text offset where that unit begins
    for fast, piece_end in enumerate(piece_ends):
        # keep joining pieces until a piece ends exactly on a word boundary
        if piece_end not in boundaries and fast != len(words) - 1:
            continue

        unit_text = text[unit_start:piece_end]
        unit_words = sum(1 for end in word_ends if unit_start < end <= piece_end)
        units.append(
            Unit(
                unit_text,
                words[slow].start,
                words[fast].end,
                max(unit_words, 1),
                countChars(unit_text),
            )
        )
        slow, unit_start = fast + 1, piece_end

    return units


def buildUnits(segments, language):
    """turn whisper segments into a list of whole-word units"""
    words = _flattenWords(segments)
    if language == "th":
        return _buildThaiUnits(words)
    return _buildEnglishUnits(words)
