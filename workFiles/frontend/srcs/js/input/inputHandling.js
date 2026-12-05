
import { api } from "../API/api.js";

const fileInput = document.getElementById("fileInput");
const addBtn = document.getElementById("addBtn");
const uploadBtn = document.getElementById("uploadBtn");
const fileName = document.getElementById("fileName");

// Step 1: Open file selector
addBtn.addEventListener("click", () => {
    fileInput.click();
});

// Step 2: Detect selected file
fileInput.addEventListener("change", () => {

    const file = fileInput.files[0];

    if (file) {
        fileName.textContent = file.name;
        uploadBtn.disabled = false;
    }

});

// Step 3: Upload and process
uploadBtn.addEventListener("click", async () => {

    if (!fileInput.files.length) {
        console.log("No file selected");
        return;
    }

    uploadBtn.disabled = true;
    uploadBtn.textContent = "Processing...";

    try {
        await api(fileInput);
    } catch (error) {
        console.error("Upload failed:", error);
    } finally {
        uploadBtn.disabled = false;
        uploadBtn.textContent = "Upload & Process";
    }

});
