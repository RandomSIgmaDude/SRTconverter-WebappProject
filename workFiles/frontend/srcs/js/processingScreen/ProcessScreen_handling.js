const CANCEL_LABEL = "Cancel";
const BACK_LABEL = "Go back";

const MESSAGES = {
    processing: "PROCESSING YOUR FILE... this will take a while",
    completed: "FILE PROCESSING COMPLETED!",
    cancelling: "Cancelling the process...",
    cancelled: "The process has been cancelled",
};

const dom = {
    processScreen: document.getElementById("processScreen"),
    processSummary: document.getElementById("processSummary"),
    processText: document.getElementById("processText"),
    cancelProcessBtn: document.getElementById("cancelProcessBtn"),
};

let cancelHandler = () => {};
let isBackMode = false;

/**
 * @param {string} label
 * @param {{isBack?: boolean, isDisabled?: boolean}} [state]
 */
function setButton(label, { isBack = false, isDisabled = false } = {}) {
    isBackMode = isBack;
    dom.cancelProcessBtn.textContent = label;
    dom.cancelProcessBtn.disabled = isDisabled;
}

/** Clears the selection summary and shows only the given text. @param {string} text */
function showMessage(text) {
    dom.processSummary.replaceChildren();
    dom.processText.textContent = text;
}

function handleButtonClick() {
    if (isBackMode) {
        dom.processScreen.hidden = true;
        return;
    }
    cancelHandler();
}

/**
 * Opens the screen: what the user selected, then the processing message.
 * @param {File} file
 * @param {object} options
 */
export function showProcessScreen(file, options) {
    const lines = [
        `file: ${file.name}`,
        ...Object.entries(options).map(([key, value]) => `${key}: ${value}`),
    ];

    dom.processSummary.replaceChildren(
        ...lines.map((line) => {
            const item = document.createElement("li");
            item.textContent = line;
            return item;
        })
    );
    dom.processText.textContent = MESSAGES.processing;
    setButton(CANCEL_LABEL);
    dom.processScreen.hidden = false;
}

export function showCompleted() {
    showMessage(MESSAGES.completed);
    setButton(BACK_LABEL, { isBack: true });
}

/** @param {string} message */
export function showError(message) {
    showMessage(message);
    setButton(BACK_LABEL, { isBack: true });
}

export function showCancelling() {
    showMessage(MESSAGES.cancelling);
    setButton(CANCEL_LABEL, { isDisabled: true });
}

export function showCancelled() {
    showMessage(MESSAGES.cancelled);
    setButton(BACK_LABEL, { isBack: true });
}

/**
 * Attaches the button listener. Call once on startup.
 * @param {{onCancel: () => void}} handlers
 */
export function initProcessScreen({ onCancel }) {
    cancelHandler = onCancel;
    dom.cancelProcessBtn.addEventListener("click", handleButtonClick);
}