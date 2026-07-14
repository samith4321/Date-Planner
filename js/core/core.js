/**
 * ==========================================================
 * Date Planner Engine
 * Core Bootstrap
 * ==========================================================
 */

import { Utils } from "./utils.js";
import { DOM } from "./dom.js";
import { Animation } from "./animation.js";
import { Background } from "./background.js";

export const Core = {

    version: "1.0.0",

    modules: {
        Utils,
        DOM,
        Animation
    },

    init() {

        console.clear();

        console.log(`
╔══════════════════════════════════════╗
║         DATE PLANNER ENGINE          ║
║             Version 1.0.0            ║
╚══════════════════════════════════════╝
`);

        console.log("✓ Engine Initialized");
        console.log("✓ Utilities Loaded");
        console.log("✓ DOM Manager Loaded");
        Animation.start();
        Background.init();
        console.log("✓ Animation Engine Started");

        console.table({
            Width: window.innerWidth,
            Height: window.innerHeight,
            Touch: Utils.isTouchDevice(),
            Mobile: Utils.isMobile()
        });

    }

};