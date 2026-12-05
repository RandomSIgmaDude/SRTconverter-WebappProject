json_data = """
{
    "file": "...",
    "model_temp": 1,
    "groupingType": 1
}
""" # do not change this

import json

def json_parserProcess(json_data):
    dict_data = json.loads(json_data)
    print(dict_data)
    return dict_data

json_parser_process(json_data)