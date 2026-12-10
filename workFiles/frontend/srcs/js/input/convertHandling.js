import { api } from "../API/api.js";
import { getFileInput, getSelectedFile } from "./fileHandling.js";
import { collectOptions } from "./optionsHandling.js";
import { validateFile, validateOptions } from "./inputVerification.js";

const CONVERT_LABEL = "convert";
const PROCESSING_LABEL = "Processing...";

const dom = {
    convertButton: document.getElementById("convertBtn"),

    processScreen: document.getElementById("processScreen"),
    processText: document.getElementById("processText"),
    cancelProcessBtn: document.getElementById("cancelProcessBtn"),
};

/** @param {boolean} isEnabled */
export function setConvertEnabled(isEnabled) {
    dom.convertButton.disabled = !isEnabled;
}

/** @param {boolean} isBusy */
function setConvertBusy(isBusy) {
    dom.convertButton.disabled = isBusy;
    dom.convertButton.textContent = isBusy ? PROCESSING_LABEL : CONVERT_LABEL;
}

function processCancling() {
    
}

/** Validates file + options, then uploads. */
async function handleConvertClick() {
    const fileError = validateFile(getSelectedFile());
    if (fileError) {
        console.warn(fileError);
        return;
    }

    const options = collectOptions();
    const optionsError = validateOptions(options);
    if (optionsError) {
        alert(optionsError);
        return;
    }

    setConvertBusy(true);
    try {
        await api(getFileInput(), options);
    } catch (error) {
        console.error("Upload failed:", error);
    } finally {
        setConvertBusy(false);
    }
}

/** Attaches the convert button listener. Call once on startup. */
export function initConvertHandling() {
    dom.convertButton.addEventListener("click", handleConvertClick);
}