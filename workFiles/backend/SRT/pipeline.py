# FIX: "..utils" WENT ABOVE THE TOP-LEVEL PACKAGE AND "services.transcript" WAS NOT
# FIX: FINDABLE. IMPORTS ARE NOW RELATIVE TO THE BACKEND FOLDER (WHERE app_route.py RUNS)
from SRT.services.srt_format import groupingSelector, srt_formatProcess
from SRT.services.transcript import (
    languageSelector,
    modelSizeSelector,
    transcriptProcess,
)
from utils.json_parser import json_parserProcess
from utils.txtfile_maker import txtfile_makerProcess


def pipeline_process(file, data):
    """run the whole job: settings -> transcript -> srt text -> file.

    always returns a tuple: (True, srt_file) or (False, error_message)
    """
    # NEW: BAD USER INPUT (BAD JSON, BAD SETTINGS, UNREADABLE AUDIO) RAISES
    # NEW: ValueError; TURN IT INTO A CLEAN ERROR INSTEAD OF A 500 CRASH
    try:
        dict_data = json_parserProcess(data)

        # NEW: CHECK EVERY SETTING FIRST, BEFORE THE SLOW MODEL WORK STARTS
        model_size = modelSizeSelector(dict_data)
        language = languageSelector(dict_data)
        grouping_type, grouping_size = groupingSelector(dict_data)

        state, transcriptProcess_data = transcriptProcess(file, model_size, language)
    except ValueError as error:
        return (False, str(error))

    if state == False:
        return (False, transcriptProcess_data)

    # CHANGED: PASS THE LANGUAGE AND GROUPING SETTINGS TO THE FORMATTER
    srt_txt = srt_formatProcess(
        transcriptProcess_data, language, grouping_type, grouping_size
    )

    # NEW: NO WORDS FOUND MEANS AN EMPTY SRT; REPORT IT INSTEAD OF SENDING AN EMPTY FILE
    if not srt_txt:
        return (False, "no speech detected")

    srt_file = txtfile_makerProcess(srt_txt)

    return (True, srt_file)
