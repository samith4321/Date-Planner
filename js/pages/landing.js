import { DOM } from "../core/dom.js";

export function renderLanding() {

    const app = DOM.$("#app");

    app.innerHTML = "";

    const card = DOM.create("section");

    card.className = "glass landing-card";

    card.innerHTML = `
        <h1 class="fade-item">Hello Ibanylla,</h1>

        <p class="fade-item">
            I hope you're having a wonderful day.
        </p>

        <p class="fade-item">
            Some people write letters.<br>
            Some people buy flowers.
        </p>

        <p class="fade-item">
            I thought I'd do something a little different.
        </p>

        <p class="fade-item">
            So I made this little corner of the internet just for you.
        </p>

        <p class="fade-item">
            Shall we begin?
        </p>

        <button id="beginBtn" class="btn fade-item">
            Begin ❤️
        </button>
    `;

    app.appendChild(card);

    animateReveal(card);

}

function animateReveal(card) {

    const items = card.querySelectorAll(".fade-item");

    items.forEach(item => {

        item.classList.remove("show");

    });

    items.forEach((item, index) => {

        setTimeout(() => {

            item.classList.add("show");

        }, index * 900);

    });

    const beginBtn = card.querySelector("#beginBtn");

beginBtn.addEventListener("click", () => {

    card.style.opacity = "0";

    card.style.transform = "translateY(40px)";

    setTimeout(() => {

        window.location.href = "question.html";

    }, 700);

});

}