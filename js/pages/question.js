import { DOM } from "../core/dom.js";
import { Character } from "../character.js";

export function renderQuestion() {

    console.log("renderQuestion()");

    const app = DOM.$("#app");

    app.innerHTML = `
<section class="glass question-card">

    <div class="story">

        <h2 class="fade-item">
            🌿 Just One More Thing...
        </h2>

        <p class="fade-item">
            Since you're so beautiful, I figured asking you out the normal way just wouldn't do.
        </p>

        <p class="fade-item">
            Besides... I had to put my engineering skills to use somewhere.
        </p>

        <p class="fade-item">
            So instead of sending a text or asking over a phone call, I built this little website for you.
        </p>

        <p class="fade-item">
            And now that you've made it this far, there's only one thing left for me to ask...
        </p>

    </div>

    <h1 class="question-title fade-item">
        Will you go on a date with me?
    </h1>

    <div class="gift-area fade-item">

        <div id="gift" class="gift">
            🌷
        </div>

    </div>

    <div id="speechBubble" class="speech fade-item">
        I even brought flowers...
    </div>

    <div class="choice-row">

        <div id="playground">

            <!-- Door -->

            <div id="doorContainer">

                <div id="doorGlow"></div>

                <div id="door">

                    <div id="door-frame"></div>

                    <div id="door-panel"></div>

                    <div id="door-knob"></div>

                </div>

            </div>

            <!-- Character -->

            <div id="noCharacter" class="toon">

                <div class="bubble">
                    <span id="noSpeech"></span>
                </div>

                <div class="hood"></div>

                <div class="head">

                    <div class="eyebrow left-brow"></div>
                    <div class="eyebrow right-brow"></div>

                    <div class="eye left">
                        <div class="pupil"></div>
                    </div>

                    <div class="eye right">
                        <div class="pupil"></div>
                    </div>

                    <div class="mouth"></div>

                </div>

                <div class="body"></div>

                <div class="arm left-arm"></div>
                <div class="arm right-arm"></div>

                <div class="leg left-leg"></div>
                <div class="leg right-leg"></div>

                <div class="shoe left-shoe"></div>
                <div class="shoe right-shoe"></div>

            </div>

        </div>

        <button id="yesBtn" class="btn">
            Yes ❤️
        </button>

    </div>

</section>
`;

    reveal();

const mascot = new Character("#noCharacter");

setTimeout(()=>{

    mascot.init();

},8100);
}

function reveal() {

    const sequence = [
        ".story h2",
        ".story p:nth-of-type(1)",
        ".story p:nth-of-type(2)",
        ".story p:nth-of-type(3)",
        ".story p:nth-of-type(4)",
        ".question-title",
        ".gift-area",
        "#speechBubble"
    ];

    sequence.forEach((selector, index) => {

        const element = document.querySelector(selector);

        if (!element) return;

        element.classList.remove("show");

        setTimeout(() => {

            element.classList.add("show");

        }, index * 900);

    });

    // Character appears after the speech bubble
    setTimeout(() => {

        document.querySelector("#playground").classList.add("show");

    }, 7200);

    // Yes button appears after the character
    setTimeout(() => {

        document.querySelector("#yesBtn").classList.add("show");

    }, 8100);

}

const playground = document.querySelector("#playground");
const yesBtn = document.querySelector("#yesBtn");

if (playground) {
    playground.style.opacity = "1";
    playground.style.transform = "none";
}

if (yesBtn) {
    yesBtn.style.opacity = "1";
    yesBtn.style.transform = "none";
}

function setupEyes() {

    const pupils = document.querySelectorAll(".pupil");

    window.addEventListener("mousemove", (e) => {

        const x = (e.clientX / window.innerWidth - 0.5) * 6;
        const y = (e.clientY / window.innerHeight - 0.5) * 6;

        pupils.forEach(pupil => {
            pupil.style.transform = `translate(${x}px, ${y}px)`;
        });

    });

}