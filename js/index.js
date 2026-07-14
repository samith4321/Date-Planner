import { Core } from "./core/core.js";
import { renderLanding } from "./pages/landing.js";

document.addEventListener("DOMContentLoaded", () => {

    Core.init();

    renderLanding();

});