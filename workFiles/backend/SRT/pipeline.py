from ..utils.json_parser import json_parserProcess
from services.transcript import transcriptProcess
from services.srt_format import srt_formatProcess
from ..utils.txtfile_maker import txtfile_makerProcess

def pipeline_process(file, data):

    dict_data = json_parserProcess(data)
    segments, info = transcriptProcess(file, data)
    srt_formated = srt_formatProcess(segments, info)
    srt_file = txtfile_makerProcess(srt_formated)

    return srt_file