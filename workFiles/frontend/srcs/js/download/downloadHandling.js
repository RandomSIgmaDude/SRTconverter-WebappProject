import { downloadBlob } from "../API/api.js";

const dom = {
    download: document.getElementById("download"),
    downloadButton: document.getElementById("downloadButton"),
};

let currentFile = null;

/** @param {{blob: Blob, name: string}} file */
export function showDownload(file) {
    currentFile = file;
    dom.download.hidden = false;
}

/** Hides the download button and forgets the stored file. */
export function clearDownload() {
    currentFile = null;
    dom.download.hidden = true;
}

/** Downloads the stored file. */
function handleDownloadClick() {
    if (!currentFile) {
        return;
    }
    downloadBlob(currentFile.blob, currentFile.name);
}

/** Attaches the download button listener. Call once on startup. */
export function initDownloadHandling() {
    dom.downloadButton.addEventListener("click", handleDownloadClick);
}