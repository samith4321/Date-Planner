/**
 * ==========================================================
 * Date Planner
 * Utility Library
 * ----------------------------------------------------------
 * Shared helper functions used throughout the application.
 * No DOM manipulation should happen here.
 * ==========================================================
 */

export const Utils = {

    /**
     * Returns a random number between min and max.
     */
    random(min, max) {
        return Math.random() * (max - min) + min;
    },

    /**
     * Returns a random integer.
     */
    randomInt(min, max) {
        return Math.floor(this.random(min, max + 1));
    },

    /**
     * Restricts a number to a range.
     */
    clamp(value, min, max) {
        return Math.min(Math.max(value, min), max);
    },

    /**
     * Linear interpolation.
     */
    lerp(start, end, amount) {
        return start + (end - start) * amount;
    },

    /**
     * Distance between two points.
     */
    distance(x1, y1, x2, y2) {
        return Math.hypot(x2 - x1, y2 - y1);
    },

    /**
     * Degrees to radians.
     */
    degToRad(degrees) {
        return degrees * Math.PI / 180;
    },

    /**
     * Radians to degrees.
     */
    radToDeg(radians) {
        return radians * 180 / Math.PI;
    },

    /**
     * Returns true based on probability (0–1).
     */
    chance(probability) {
        return Math.random() < probability;
    },

    /**
     * Current timestamp.
     */
    now() {
        return performance.now();
    },

    /**
     * Promise delay.
     */
    wait(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    },

    /**
     * Maps a value from one range to another.
     */
    map(value, inMin, inMax, outMin, outMax) {

        return (
            ((value - inMin) * (outMax - outMin)) /
            (inMax - inMin) +
            outMin
        );

    },

    /**
     * Smoothstep easing.
     */
    smoothstep(t) {

        return t * t * (3 - 2 * t);

    },

    /**
     * Ease In Out Cubic.
     */
    easeInOutCubic(t) {

        return t < 0.5
            ? 4 * t * t * t
            : 1 - Math.pow(-2 * t + 2, 3) / 2;

    },

    /**
     * Generate unique IDs.
     */
    uuid() {

        return crypto.randomUUID();

    },

    /**
     * Check if touch device.
     */
    isTouchDevice() {

        return (
            "ontouchstart" in window ||
            navigator.maxTouchPoints > 0
        );

    },

    /**
     * Mobile detection.
     */
    isMobile() {

        return window.innerWidth <= 768;

    },

    /**
     * Returns viewport size.
     */
    viewport() {

        return {

            width: window.innerWidth,
            height: window.innerHeight

        };

    }

};