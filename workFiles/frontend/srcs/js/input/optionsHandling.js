// Reads the option inputs (model, language, grouping). Nothing else.

const dom = {
    modelSelect: document.getElementById("modelTemp"),
    languageSelect: document.getElementById("langSelect"),
    groupingTypeSelect: document.getElementById("groupingType"),
    groupingSizeInput: document.getElementById("groupingSize"),
};

/**
 * Reads every option input and returns one object (keys match the backend).
 * @returns {{
 *   model_temp: number,
 *   languages: string,
 *   groupingType: number,
 *   groupingSize: number
 * }}
 */
export function collectOptions() {
    return {
        model_temp: Number(dom.modelSelect.value),            // 0 tiny, 1 base, 2 medium, 3 turbo
        languages: dom.languageSelect.value,                  // "en" or "th"
        groupingType: Number(dom.groupingTypeSelect.value),   // 0 = by chars, 1 = by words
        groupingSize: Number(dom.groupingSizeInput.value),    // whole number, at least 1
    };
}