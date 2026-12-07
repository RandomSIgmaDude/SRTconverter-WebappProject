// Pure validation logic. No DOM access, so it is easy to test.

export const MIN_GROUPING_SIZE = 1;

/**
 * @param {File | undefined} file
 * @returns {string|null} An error message, or null if valid.
 */
export function validateFile(file) {
    if (!file) {
        return "No file selected.";
    }
    return null;
}

/**
 * @param {{ groupingSize: number }} options
 * @returns {string|null} An error message, or null if valid.
 */
export function validateOptions(options) {
    if (
        !Number.isInteger(options.groupingSize) ||
        options.groupingSize < MIN_GROUPING_SIZE
    ) {
        return `Grouping size must be a whole number of at least ${MIN_GROUPING_SIZE}.`;
    }
    return null;
}