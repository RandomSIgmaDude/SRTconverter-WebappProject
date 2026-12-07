// Everything about choosing a file. Knows nothing about the convert button.

const DEFAULT_FILE_LABEL = "No file selected";

const dom = {
    fileInput: document.getElementById("fileInput"),
    addButton: document.getElementById("addBtn"),
    fileNameLabel: document.getElementById("fileName"),
};

/** @returns {HTMLInputElement} The raw file input (what api() currently expects). */
export function getFileInput() {
    return dom.fileInput;
}

/** @returns {File | undefined} The currently selected file. */
export function getSelectedFile() {
    return dom.fileInput.files[0];
}

/**
 * Attaches the file picker listeners.
 * @param {{ onFileChange?: (file: File | undefined) => void }} [callbacks]
 */
export function initFileHandling({ onFileChange } = {}) {
    dom.addButton.addEventListener("click", () => dom.fileInput.click());

    dom.fileInput.addEventListener("change", () => {
        const file = getSelectedFile();
        dom.fileNameLabel.textContent = file ? file.name : DEFAULT_FILE_LABEL;
        onFileChange?.(file);
    });
}