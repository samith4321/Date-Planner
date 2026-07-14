/**
 * ==========================================================
 * Background Engine
 * ==========================================================
 */

import { Animation } from "./animation.js";
import { Utils } from "./utils.js";

class BackgroundEngine {

    constructor() {

    this.stars = [];
    this.particles = [];

    this.starContainer = null;
    this.particleContainer = null;
    this.moon = null;

    this.mouse = {

        x: window.innerWidth / 2,
        y: window.innerHeight / 2

    };

}

    init() {

        this.starContainer = document.getElementById("stars");
        this.particleContainer = document.getElementById("particles");
        this.moon = document.querySelector(".moon");

        if (!this.starContainer || !this.particleContainer || !this.moon) {
            console.warn("Background elements not found.");
            return;
        }

        this.createStars();
        this.createParticles();

        window.addEventListener("mousemove", e => {

    this.mouse.x = e.clientX;
    this.mouse.y = e.clientY;

});

        Animation.add(() => this.update());

    }

    createStars() {

        for (let i = 0; i < 180; i++) {

            const star = document.createElement("div");

            star.className = "star";

            const size = Utils.random(1, 4);

star.style.width = `${size}px`;
star.style.height = `${size}px`;

star.style.left = `${Utils.random(0, 100)}%`;
star.style.top = `${Utils.random(0, 100)}%`;

star.style.opacity = Utils.random(0.2, 1);

star.style.animationDelay = `${Utils.random(0, 8)}s`;
star.style.animationDuration = `${Utils.random(3, 10)}s`;

star.dataset.speed = Utils.random(0.1, 0.4);

            this.starContainer.appendChild(star);

            this.stars.push(star);

        }

    }

    createParticles() {

        for (let i = 0; i < 35; i++) {

            const p = document.createElement("div");

            p.className = "particle";

            const size = Utils.random(2, 6);

            p.style.width = `${size}px`;
            p.style.height = `${size}px`;

            p.style.left = `${Utils.random(0, 100)}%`;
            p.style.bottom = `${Utils.random(-100, 100)}px`;

            p.style.animationDuration = `${Utils.random(16, 30)}s`;
            p.style.animationDelay = `${Utils.random(0, 10)}s`;

            this.particleContainer.appendChild(p);

            this.particles.push(p);

        }

    }

    update() {

    if (!this.moon) return;

    const x = (this.mouse.x / window.innerWidth - 0.5) * 30;
    const y = (this.mouse.y / window.innerHeight - 0.5) * 30;

    this.moon.style.transform =
        `translate(${x}px, ${y}px)`;

}

}

export const Background = new BackgroundEngine();