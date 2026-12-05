export async function api(fileInput) {

    const file = fileInput.files[0];

    if (!file) {
        console.log("No file selected");
        return;
    }

    // Prepare file for upload
    const formData = new FormData();
    formData.append("file", file);

    try {
        // Send POST request
        const response = await fetch("/upload", {
            method: "POST",
            body: formData
        });

        // Check HTTP response
        if (response.ok) {
            console.log(true);
        } else {
            console.log(false);
        }

    } catch (error) {
        console.error("Upload failed:", error);
        console.log(false);
    }
}