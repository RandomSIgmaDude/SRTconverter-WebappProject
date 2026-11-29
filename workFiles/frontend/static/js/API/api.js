async function uploadFile() {
    const input = document.getElementById("fileInput");
    const file = input.files[0];

    if (!file) {
        alert("Please select a file first!");
        return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("GroupByWord", 'True');

    try {
        const response = await fetch("/upload", {
            method: "POST",
            body: formData
        });

        if (!response.ok) {
            alert("Upload failed! (status " + response.status + ")");
            return;
        }

        const blob = await response.blob();
        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = file.name;
        document.body.appendChild(link);   // ช่วยให้ทำงานได้ในเบราว์เซอร์รุ่นเก่า
        link.click();
        link.remove();

        // หน่วงเวลาก่อนล้าง เพื่อให้เบราว์เซอร์เริ่มดาวน์โหลดทัน
        setTimeout(() => URL.revokeObjectURL(url), 1000);

        alert("File downloaded successfully!");
    } catch (error) {
        console.error(error);
        alert("Could not reach the server.");
    }
}

document.getElementById("uploadBtn").addEventListener("click", uploadFile);