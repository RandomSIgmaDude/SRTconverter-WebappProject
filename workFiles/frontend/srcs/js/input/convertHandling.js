import { api, cancelProcess } from "../API/api.js";
import { getFileInput, getSelectedFile } from "./fileHandling.js";
import { collectOptions } from "./optionsHandling.js";
import { validateFile, validateOptions } from "./inputVerification.js";
import {
    initProcessScreen,
    showProcessScreen,
    showCompleted,
    showError,
    showCancelling,
    showCancelled,
} from "../processingScreen/ProcessScreen_handling.js";
import { showDownload } from "../download/downloadHandling.js";

const CONVERT_LABEL = "convert";
const PROCESSING_LABEL = "Processing...";

const dom = {
    convertButton: document.getElementById("convertBtn"),
};

let abortController = null;

/** @param {boolean} isEnabled */
export function setConvertEnabled(isEnabled) {
    dom.convertButton.disabled = !isEnabled;
}

/** @param {boolean} isBusy */
function setConvertBusy(isBusy) {
    dom.convertButton.disabled = isBusy;
    dom.convertButton.textContent = isBusy ? PROCESSING_LABEL : CONVERT_LABEL;
}

/** Aborts the upload in the browser, then asks the backend to stop the job. */
async function handleCancel() {
    showCancelling();
    abortController.abort();
    try {
        await cancelProcess();
        showCancelled();
    } catch (error) {
        console.error("Cancel failed:", error);
        showError(error.message);
    }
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
    abortController = new AbortController();
    showProcessScreen(getSelectedFile(), options);
    let isConverted = false;
    try {
        const { isReceived, file } = await api(getFileInput(), options, abortController.signal);
        if (isReceived) {
            isConverted = true;
            showDownload(file);
            showCompleted();
        } else {
            showError("No file selected");
        }
    } catch (error) {
        if (error.name === "AbortError") {
            return;
        }
        console.error("Upload failed:", error);
        showError(error.message);
    } finally {
        setConvertBusy(false);
        if (isConverted) {
            setConvertEnabled(false);
        }
    }
}

/** Attaches the convert button listener and the cancel handler. Call once on startup. */
export function initConvertHandling() {
    dom.convertButton.addEventListener("click", handleConvertClick);
    initProcessScreen({ onCancel: handleCancel });
}