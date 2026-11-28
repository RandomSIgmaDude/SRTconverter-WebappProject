
from flask import Flask, render_template, request, send_file
from io import BytesIO
from werkzeug.utils import secure_filename

app = Flask(__name__)


# หน้าเว็บไซต์
@app.route('/')
def index():
    return render_template('index.html')


# รับไฟล์จาก JavaScript
@app.route('/upload', methods=['POST'])
def upload():

    # 1. รับไฟล์จาก FormData
    file = request.files.get('file')

    # 2. ตรวจสอบว่ามีไฟล์หรือไม่
    if not file:
        return "No file received!", 400

    # 3. อ่านชื่อไฟล์
    filename = secure_filename(file.filename)

    # 4. อ่านข้อมูลภายในไฟล์
    file_data = file.read()

    # 5. แปลงข้อมูลเป็น BytesIO
    file_buffer = BytesIO(file_data)

    # 6. ส่งไฟล์กลับไปให้ผู้ใช้ดาวน์โหลด
    return send_file(
        file_buffer,
        as_attachment=True,
        download_name=filename,
        mimetype='application/octet-stream'
    )


if __name__ == "__main__":
    app.run(debug=True)
