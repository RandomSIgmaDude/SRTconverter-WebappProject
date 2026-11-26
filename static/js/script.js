
async function hello() {

    // 1. แสดง Alert
    alert("Preparing to upload file!");

    // 2. เข้าถึง Input ที่ผู้ใช้เลือกไฟล์
    const input = document.getElementById("fileInput");

    // 3. ดึงไฟล์ที่ผู้ใช้เลือก
    const file = input.files[0];

    // 4. ตรวจสอบว่าผู้ใช้เลือกไฟล์หรือยัง
    if (!file) {
        alert("Please select a file first!");
        return;
    }

    // 5. สร้าง FormData สำหรับเก็บไฟล์
    const formData = new FormData();

    // 6. เพิ่มไฟล์ลงใน FormData
    formData.append("file", file);

    // 7. ส่งไฟล์ไปยัง Python Flask
    const response = await fetch("/upload", {
        method: "POST",
        body: formData
    });

    // 8. ตรวจสอบว่าการส่งไฟล์สำเร็จหรือไม่
    if (!response.ok) {
        alert("Upload failed!");
        return;
    }

    // 9. รับไฟล์ที่ Python ส่งกลับมา
    const blob = await response.blob();

    // 10. สร้าง URL สำหรับไฟล์ที่ได้รับ
    const url = URL.createObjectURL(blob);

    // 11. สร้าง Download Link
    const link = document.createElement("a");

    link.href = url;
    link.download = file.name;

    // 12. สั่งดาวน์โหลด
    link.click();

    // 13. ล้าง URL เมื่อใช้งานเสร็จ
    URL.revokeObjectURL(url);

    alert("File downloaded successfully!");
}
