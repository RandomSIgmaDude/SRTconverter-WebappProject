
# NOTE: THE SAMPLE ABOVE IS NOT VALID JSON AND IS NOT USED BY THE CODE.
# NOTE: THE FRONTEND MUST SEND VALID JSON LIKE THIS (KEY IS "languages"):
# NOTE: {"model_temp": 1, "groupingType": 0, "groupingSize": 20, "languages": "th"}
# NOTE: groupingType 0 = BY CHARS, 1 = BY WORDS; languages "th" OR "en"

import json


def json_parserProcess(json_data):
    # FIX: A MISSING "data" FIELD OR BROKEN JSON CRASHED THE SERVER; NOW A CLEAN ERROR
    if not json_data:
        raise ValueError("missing settings: send a 'data' field with JSON")

    try:
        dict_data = json.loads(json_data)
    except json.JSONDecodeError:
        raise ValueError("settings are not valid JSON")

    # FIX: JSON LIKE "5" OR "[1]" IS VALID BUT IS NOT A SETTINGS OBJECT
    if not isinstance(dict_data, dict):
        raise ValueError("settings must be a JSON object")

    print(dict_data)
    return dict_data
