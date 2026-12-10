from flask import Flask, jsonify, request, send_file
from SRT.pipeline import pipeline_process

app = Flask(__name__)
DOWNLOAD_NAME = "SRT_file.srt"


@app.route("/upload", methods=["GET", "POST"])
def upload():
    print("\n===== /upload called =====")
    print("Method:", request.method)
    print("Content-Type:", request.content_type)
    print("Files keys:", list(request.files.keys()))
    print("Form keys:", list(request.form.keys()))

    if request.method == "GET":
        return "Flask is running. Send a POST with a file.", 200

    file = request.files.get("file")
    print("file object:", file)
    print("file.filename:", getattr(file, "filename", None))

    if not file or file.filename == "":
        print("→ Rejecting: no file uploaded")
        return jsonify({"success": False, "error_message": "no file uploaded"}), 400

    options = request.form.get("options")
    print("options (raw):", options)

    print("Received:", file.filename)

    try:
        success, result = pipeline_process(file.stream, options)
        print("pipeline_process → success:", success)
        print("pipeline_process → result type:", type(result))
        if not success:
            print("pipeline_process error:", result)
    except Exception as e:
        print("EXCEPTION in pipeline_process:", repr(e))
        import traceback
        traceback.print_exc()

        print({"error_message": str(e)})
        return jsonify({"success": False, "error_message":  "Something went wrong while processing your file."}), 500

    if not success:
        return jsonify({"success": False, "error_message": result}), 400

    print("→ Sending file successfully")
    return send_file(
        result,
        mimetype="application/x-subrip",
        as_attachment=True,
        download_name=DOWNLOAD_NAME,
    )


if __name__ == "__main__":
    app.run(debug=True)