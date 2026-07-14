
/**
 * ==========================================================
 * DOM Helper Library
 * ==========================================================
 */

export const DOM = {

    /**
     * Select a single element.
     */
    $(selector, scope = document) {
        return scope.querySelector(selector);
    },

    /**
     * Select multiple elements.
     */
    $$(selector, scope = document) {
        return [...scope.querySelectorAll(selector)];
    },

    /**
     * Create an element.
     */
    create(tag, className = "") {
        const element = document.createElement(tag);

        if (className) {
            element.className = className;
        }

        return element;
    },

    /**
     * Remove an element.
     */
    remove(element) {
        element?.remove();
    },

    /**
     * Empty an element.
     */
    clear(element) {
        if (element) {
            element.innerHTML = "";
        }
    }

};