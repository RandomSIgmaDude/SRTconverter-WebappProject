from ..utils.json_parser import json_parserProcess
from services.transcript import passs
from services.srt_format import passs
from ..utils.txtfile_maker import passs

def pipeline_process(file, data):

    dict_data = json_parser_process(data)
    transcripts = ...
    srt_format = ...
    srt_file = ...

    return srt_file