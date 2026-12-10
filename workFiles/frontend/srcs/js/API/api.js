// ---------- Constants ----------
const UPLOAD_URL = "/upload";
const CANCEL_URL = "/cancel";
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
export function downloadBlob(blob, downloadName) {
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
 * @param {{model_temp: number, languages: string, groupingType: number, groupingSize: number}} options
 * @param {AbortSignal} [signal] Aborts the upload when triggered.
 * @returns {Promise<{isReceived: boolean, file?: {blob: Blob, name: string}}>} isReceived is true and file holds the SRT if it was received, isReceived is false if no file was selected or the upload failed.
 * @throws {Error} if the upload fails or is aborted.
 */
export async function api(fileInput, options, signal) {
    const file = fileInput.files[0];

    if (!file) {
        console.warn("No file selected");
        return { isReceived: false };
    }

    console.log(fileInput, options)
    
    try {
        const response = await fetch(UPLOAD_URL, {
            method: "POST",
            body: buildFormData(file, options),
            // Do not set Content-Type: the browser adds the multipart boundary itself.
        });

        if (!response.ok) {
            console.error(`Upload failed with status ${response.status}`);
            return { isReceived: false };
        }

        const srtBlob = await response.blob();
        const downloadName = getDownloadName(response, DEFAULT_DOWNLOAD_NAME);
        return { isReceived: true, file: { blob: srtBlob, name: downloadName } };
    } catch (error) {
        console.error("Upload failed:", error);
        return { isReceived: false };
    }
}


/**
 * Asks the backend to stop the file that is currently being processed.
 * @returns {Promise<void>}
 * @throws {Error} if the backend does not confirm the cancellation.
 */
export async function cancelProcess() {
    const response = await fetch(CANCEL_URL, { method: "POST" });

    if (!response.ok) {
        throw new Error(`Cancel failed with status ${response.status}`);
    }
}