from SRT.pipeline import pipelineProcess
import json

if __name__ == "__main__":

    data = """
    {
        "file": "D:\\\\T2H\\\\Music\\\\Sound effects (OLD)\\\\awwwwww.mp3",
        "model_temp": 1,
        "groupingType": 1,
        "languages": "th"
    }
    """

    data = json.loads(data)

    process_data = pipelineProcess(data)

    if process_data[0] == False:
        print(json.dumps({
            "success": False,
            "error_message": process_data[1]
        }), 400)

    else:
        print(json.dumps({
            "success": True,
            "file": process_data[1]
        }), 200)