// ---------- Constants ----------
const UPLOAD_URL = "/upload";
const DEFAULT_DOWNLOAD_NAME = "subtitles.srt";

// ---------- Helpers ----------

/**
 * Builds the multipart body: the file plus the options as a JSON string.
 * @param {File} file
 * @param {object} options
 * @returns {FormData}
 */
function buildFormData(file, options) {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("options", JSON.stringify(options));
    return formData;
}

/**
 * Reads the file name from the Content-Disposition header, if present.
 * @param {Response} response
 * @param {string} fallbackName
 * @returns {string}
 */
function getDownloadName(response, fallbackName) {
    const header = response.headers.get("Content-Disposition") || "";
    const match = header.match(/filename\*?=(?:UTF-8'')?"?([^";]+)"?/i);
    return match ? decodeURIComponent(match[1]) : fallbackName;
}

/**
 * Triggers a browser download for the given blob.
 * @param {Blob} blob
 * @param {string} downloadName
 */
function downloadBlob(blob, downloadName) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = downloadName;
    document.body.appendChild(link);
    link.click();

    link.remove();
    URL.revokeObjectURL(url);
}

// ---------- API ----------

/**
 * Uploads the selected file with its options and downloads the resulting SRT.
 * @param {HTMLInputElement} fileInput
 * @param {{model_temp: number, languages: string, groupingType: number, groupingSize: number}} options
 * @returns {Promise<boolean>} true if the SRT was received, otherwise false.
 */
export async function api(fileInput, options) {
    const file = fileInput.files[0];

    if (!file) {
        console.warn("No file selected");
        return false;
    }

    console.log(fileInput, options)
    return false

    try {
        const response = await fetch(UPLOAD_URL, {
            method: "POST",
            body: buildFormData(file, options),
            // Do not set Content-Type: the browser adds the multipart boundary itself.
        });

        if (!response.ok) {
            console.error(`Upload failed with status ${response.status}`);
            return false;
        }

        const srtBlob = await response.blob();
        downloadBlob(srtBlob, getDownloadName(response, DEFAULT_DOWNLOAD_NAME));
        return true;
    } catch (error) {
        console.error("Upload failed:", error);
        return false;
    }
}