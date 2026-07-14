import { Core } from "./core/core.js";
import { renderQuestion } from "./pages/question.js";

document.addEventListener("DOMContentLoaded", () => {
    Core.init();
    renderQuestion();
});