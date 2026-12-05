from SRT.pipeline import pipelineProcess

from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route("/upload", methods=["GET", "POST"])
def upload():
    # GET = ตอนพิมพ์ URL ในเบราว์เซอร์ (ใช้ทดสอบว่าเซิร์ฟเวอร์ยังอยู่)
    if request.method == "GET":
        return "Flask is running. Send a POST with a file.", 200

    file = request.files.get("file")

    if not file:
        return jsonify({"success": False}), 400

    print("Received:", file.filename)

    srt_file = pipelineProcess()

    return jsonify({"success": True}), 200


if __name__ == "__main__":
    app.run(debug=True)