from ..utils.json_parser import json_parserProcess
from services.transcript import transcriptProcess
from services.srt_format import srt_formatProcess
from ..utils.txtfile_maker import txtfile_makerProcess

def pipeline_process(file, data):

    dict_data = json_parserProcess(data)
    state, transcriptProcess_data = transcriptProcess(file, dict_data)
    if state == False:
        return (False, transcriptProcess_data)

    srt_txt = srt_formatProcess(transcriptProcess_data)
    srt_file = txtfile_makerProcess(srt_txt)

    return (True, srt_file)