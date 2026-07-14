const story = [

{
    gift: "🌷",
    speech: "I even brought flowers...",
    no: "No thanks...",
    face: "idle"
},

{
    gift: "🍦",
    speech: "Okay... maybe ice cream instead?",
    no: "Still no...",
    face: "nervous"
},

{
    gift: "🍕",
    speech: "Pizza? Everyone likes pizza 😅",
    no: "You're getting close...",
    face: "scared"
},

{
    gift: "🎬",
    speech: "Movie night maybe?",
    no: "I'm running!",
    face: "laugh"
},

{
    gift: "🧸",
    speech: "Even brought emotional support.",
    no: "You won't catch me!",
    face: "cocky"
},

{
    gift: "☕",
    speech: "Coffee first if that's easier.",
    no: "Still chasing?",
    face: "cocky"
},

{
    gift: "🌅",
    speech: "How about watching the sunset together?",
    no: "Okay... I'm running out of excuses.",
    face: "nervous"
},

{
    gift: "🥺",
    speech: "That's everything I had planned.",
    no: "Fine... I'll let the Yes button take over.",
    face: "goodbye"
}

];

export class Character {

    constructor(selector) {

        /* --------------------------------------------------
           STORY
        -------------------------------------------------- */

        this.escapeCount = 0;
        this.maxEscapes = 8;

        /* --------------------------------------------------
           DOM
        -------------------------------------------------- */

        this.character = document.querySelector(selector);

        this.playground = document.querySelector("#playground");

        this.yesBtn = document.querySelector("#yesBtn");

        this.pupils =
            this.character.querySelectorAll(".pupil");

        this.leftArm =
            this.character.querySelector(".left-arm");

        this.rightArm =
            this.character.querySelector(".right-arm");

        this.head =
            this.character.querySelector(".head");

        this.mouth =
            this.character.querySelector(".mouth");

        this.leftBrow =
            this.character.querySelector(".left-brow");

        this.rightBrow =
            this.character.querySelector(".right-brow");

        this.leftEye =
            this.character.querySelector(".eye.left");

        this.rightEye =
            this.character.querySelector(".eye.right");

        this.eyelids =
            this.character.querySelectorAll(".eyelid");

        /* --------------------------------------------------
           EXPRESSIONS
        -------------------------------------------------- */

        this.state = "idle";

        this.expressions = {

            idle: {
                mouth: "smile",
                brows: "normal"
            },

            nervous: {
                mouth: "flat",
                brows: "worried"
            },

            scared: {
                mouth: "open",
                brows: "panic"
            },

            laugh: {
                mouth: "laugh",
                brows: "happy"
            },

            cocky: {
                mouth: "smirk",
                brows: "cocky"
            },

            goodbye: {
                mouth: "smile",
                brows: "happy"
            }

        };

        /* --------------------------------------------------
           MOVEMENT ENGINE
        -------------------------------------------------- */

        this.x = -180;
        this.y = 150;

        this.targetX = 40;
        this.targetY = 20;

        this.speed = 0.12;

        this.isRunning = false;

        this.isMoving = false;

        this.introFinished = false;

        this.arrivalTolerance = 1;

        this.moveHistory = [];

        this.historySize = 6;

        this.minTravelDistance = 170;

        this.padding = 15;

        this.destination = {

            x: this.targetX,
            y: this.targetY

        };

        this.lastMouse = {

            x: 0,
            y: 0

        };

        this.onMoveComplete = null;

        /* --------------------------------------------------
   OUTRO ENGINE
-------------------------------------------------- */

this.outroSteps = [];

this.currentOutroStep = 0;

this.outroRunning = false;

    }

    init() {

        console.log("Character init");

        this.trackEyes();

        this.blink();

        this.wave();

        this.listen();

        this.character.classList.add("walking");

        this.animate();

        this.walkIn();

        this.yesBtn.addEventListener("click", () => {

    window.location.href = "planner.html";

});

    }
    trackEyes() {

    window.addEventListener("mousemove", e => {

        const x = (e.clientX / window.innerWidth - 0.5) * 6;
        const y = (e.clientY / window.innerHeight - 0.5) * 6;

        this.pupils.forEach(pupil => {

            pupil.style.transform =
                `translate(${x}px, ${y}px)`;

        });

    });

}

blink() {

    setInterval(() => {

        this.character.classList.add("blink");

        setTimeout(() => {

            this.character.classList.remove("blink");

        }, 180);

    }, 3500 + Math.random() * 2500);

}

wave() {

    let direction = 1;

    setInterval(() => {

        this.rightArm.style.transform =
            `rotate(${-25 + direction * 20}deg)`;

        direction *= -1;

    }, 800);

}

listen() {

    window.addEventListener("mousemove", e => {

        const rect =
            this.playground.getBoundingClientRect();

        this.lastMouse.x =
            e.clientX - rect.left;

        this.lastMouse.y =
            e.clientY - rect.top;

        const distance = Math.hypot(

            this.lastMouse.x - (this.x + 60),

            this.lastMouse.y - (this.y + 100)

        );

        if (

            this.escapeCount === 0 &&
            !this.isRunning &&
            distance < 140

        ) {

            this.runAway();

        }

    });

    this.playground.addEventListener("click", () => {

        if (

            !this.isRunning &&
            this.escapeCount > 0 &&
            this.escapeCount < this.maxEscapes

        ) {

            this.runAway();

        }

    });

}

/* =====================================================
   MOVEMENT AI
===================================================== */

runAway() {

    if (this.isRunning) return;

    if (this.escapeCount >= this.maxEscapes) return;

    this.escapeCount++;

    this.updateStage();

    const point = this.chooseDestination();

    this.moveTo(point.x, point.y);

}

chooseDestination() {

    const maxX =
        this.playground.clientWidth -
        this.character.offsetWidth -
        this.padding;

    const maxY =
        this.playground.clientHeight -
        this.character.offsetHeight -
        this.padding;

    let best = null;

    let bestScore = -Infinity;

    for (let i = 0; i < 80; i++) {

        const x =
            this.padding +
            Math.random() *
            (maxX - this.padding);

        const y =
            this.padding +
            Math.random() *
            (maxY - this.padding);

        const mouseDistance = Math.hypot(

            x - this.lastMouse.x,

            y - this.lastMouse.y

        );

        const travelDistance = Math.hypot(

            x - this.x,

            y - this.y

        );

        if (

            travelDistance < this.minTravelDistance

        ) {

            continue;

        }

        let historyPenalty = 0;

        this.moveHistory.forEach(point => {

            const d = Math.hypot(

                x - point.x,

                y - point.y

            );

            if (d < 150) {

                historyPenalty +=
                    (150 - d) * 6;

            }

        });

        const edgeDistance = Math.min(

            x,

            y,

            maxX - x,

            maxY - y

        );

        const score =

            mouseDistance * 4 +

            travelDistance * 2 +

            edgeDistance * .4 -

            historyPenalty +

            Math.random() * 40;

        if (score > bestScore) {

            bestScore = score;

            best = { x, y };

        }

    }

    if (!best) {

        best = {

            x: maxX / 2,

            y: maxY / 2

        };

    }

    this.moveHistory.push(best);

    if (

        this.moveHistory.length >

        this.historySize

    ) {

        this.moveHistory.shift();

    }

    return best;

}

moveTo(x, y, callback = null) {

    this.targetX = x;

    this.targetY = y;

    this.destination = {

        x,
        y

    };

    this.onMoveComplete = callback;

    this.isRunning = true;

    this.isMoving = true;

    this.character.classList.add("walking");

}



walkIn() {

    this.moveTo(40, 20, () => {

        this.character.classList.remove("walking");

        this.changeExpression("idle");

        this.introFinished = true;

        this.showIntroSpeech();

    });

}

showIntroSpeech() {

    const bubble =
        document.querySelector("#noSpeech");

    if (!bubble) return;

    bubble.innerHTML = `
        Hello!<br><br>
        I'm the No button.
    `;

    setTimeout(() => {

        bubble.innerHTML = `
            ...and honestly...<br><br>
            I really don't want you clicking me.
        `;

    }, 2000);

}

animate() {

    const dx = this.targetX - this.x;
    const dy = this.targetY - this.y;

    this.x += dx * this.speed;
    this.y += dy * this.speed;

    if (

        Math.abs(dx) < this.arrivalTolerance &&
        Math.abs(dy) < this.arrivalTolerance

    ) {

        this.x = this.targetX;
        this.y = this.targetY;

        if (this.isMoving) {

            this.isMoving = false;

            this.isRunning = false;

            this.character.classList.remove("walking");

            if (typeof this.onMoveComplete === "function") {

                const callback = this.onMoveComplete;

                this.onMoveComplete = null;

                callback();

            }

        }

    }

    else {

        this.isMoving = true;

    }

    this.character.style.transform =
        `translate3d(${this.x}px, ${this.y}px, 0)`;

    requestAnimationFrame(() => this.animate());

}

updateStage() {

    const stage = story[this.escapeCount - 1];

    if (!stage) return;

    /* -----------------------------
       Main Speech
    ----------------------------- */

    const speech =
        document.querySelector("#speechBubble");

    if (speech) {

        speech.animate([

            {
                opacity: 0,
                transform: "translateY(10px)"
            },

            {
                opacity: 1,
                transform: "translateY(0)"
            }

        ], {

            duration: 250,
            easing: "ease-out"

        });

        speech.textContent = stage.speech;

    }

    /* -----------------------------
       Gift
    ----------------------------- */

    const gift =
        document.querySelector("#gift");

    if (gift) {

        gift.textContent = stage.gift;

        gift.animate([

            {
                transform: "scale(.6)",
                opacity: .4
            },

            {
                transform: "scale(1.3)",
                opacity: 1
            },

            {
                transform: "scale(1)"
            }

        ], {

            duration: 450,
            easing: "ease-out"

        });

    }

    /* -----------------------------
       No Bubble
    ----------------------------- */

    const noSpeech =
        document.querySelector("#noSpeech");

    if (noSpeech) {

        noSpeech.animate([

            {
                opacity: 0
            },

            {
                opacity: 1
            }

        ], {

            duration: 200

        });

        noSpeech.textContent = stage.no;

    }

    /* -----------------------------
       Expression
    ----------------------------- */

    this.changeExpression(stage.face);

    /* -----------------------------
       Finished?
    ----------------------------- */

    if (this.escapeCount >= this.maxEscapes) {

        this.finishCharacter();

    }

}
/* =====================================================
   OUTRO SYSTEM
===================================================== */

/* =====================================================
   OUTRO ENGINE
===================================================== */

finishCharacter() {

    if (this.outroRunning) return;

    this.isRunning = false;
    this.isMoving = false;

    this.character.classList.remove("walking");
    this.character.style.pointerEvents = "none";

    this.startOutro();

}

startOutro() {

    this.outroRunning = true;

    this.currentOutroStep = 0;

    this.outroSteps = [

        this.outroLookPlayer.bind(this),

        this.outroLookYes.bind(this),

        this.outroLookBack.bind(this),

        this.outroSigh.bind(this),

        this.outroDialogue.bind(this),

        this.outroWave.bind(this),

        this.outroDoor.bind(this),

        this.outroWalkToDoor.bind(this),

        this.outroEnterDoor.bind(this),

        this.outroCloseDoor.bind(this),

        this.outroRevealYes.bind(this)

    ];

    this.nextOutroStep();

}

nextOutroStep() {

    if (

        this.currentOutroStep >=
        this.outroSteps.length

    ) {

        return;

    }

    const step =

        this.outroSteps[
            this.currentOutroStep
        ];

    this.currentOutroStep++;

    step();

}
/* =====================================================
   OUTRO STEP 1
===================================================== */

/* =====================================================
   OUTRO ACTING
===================================================== */

outroLookPlayer() {

    this.lookAtPlayer();

    setTimeout(() => {

        this.nextOutroStep();

    }, 700);

}

outroLookYes() {

    this.lookAtYes();

    setTimeout(() => {

        this.nextOutroStep();

    }, 900);

}

outroLookBack() {

    this.lookAtPlayer();

    setTimeout(() => {

        this.nextOutroStep();

    }, 700);

}

outroSigh() {

    this.sigh();

    setTimeout(() => {

        this.smile();

        this.nextOutroStep();

    }, 1000);

}

/* =====================================================
   DIALOGUE
===================================================== */

outroDialogue() {

    this.dialogueLines = [

        "I guess I've done all I can...",

        "You know what...",
         
        "I'm tired of all the running",

        "I'll head home now.",

        "Good luck and bye bye"

    ];

    this.playOutroDialogue();

}

playOutroDialogue() {

    if (this.dialogueLines.length === 0) {

        this.nextOutroStep();

        return;

    }

    const bubble = document.querySelector("#noSpeech");

    const line = this.dialogueLines.shift();

    bubble.textContent = "";

    let index = 0;

    const timer = setInterval(() => {

        bubble.textContent += line[index];

        index++;

        if (index >= line.length) {

            clearInterval(timer);

            setTimeout(() => {

                this.playOutroDialogue();

            }, 1100);

        }

    }, 35);

}

/* =====================================================
   GOODBYE WAVE
===================================================== */

outroWave() {

    let waves = 0;

    const timer = setInterval(() => {

        this.rightArm.style.transform =

            waves % 2

            ? "rotate(-5deg)"

            : "rotate(-42deg)";

        waves++;

        if (waves >= 6) {

            clearInterval(timer);

            this.rightArm.style.transform = "";

            this.nextOutroStep();

        }

    },220);

}

/* =====================================================
   LOOK HELPERS
===================================================== */

lookAtPlayer() {

    this.head.style.transition =
        "transform .45s ease";

    this.head.style.transform =
        "rotate(0deg)";

}

lookAtYes() {

    this.head.style.transition =
        "transform .45s ease";

    this.head.style.transform =
        "rotate(12deg)";

}

lookLeft() {

    this.head.style.transition =
        "transform .45s ease";

    this.head.style.transform =
        "rotate(-15deg)";

}

smile() {

    this.changeExpression("idle");

}

sigh() {

    this.character.animate(

        [

            {
                transform:
                `translate3d(${this.x}px,${this.y}px,0)`
            },

            {
                transform:
                `translate3d(${this.x}px,${this.y + 6}px,0)`
            },

            {
                transform:
                `translate3d(${this.x}px,${this.y}px,0)`
            }

        ],

        {

            duration: 900,

            easing: "ease-in-out"

        }

    );

}

/* =====================================================
   DOOR SEQUENCE
===================================================== */


/* =====================================================
   DOOR SEQUENCE
===================================================== */

outroDoor() {

    this.lookLeft();

    const door = document.querySelector("#doorContainer");

    if (door) {

        door.classList.remove("show");

        void door.offsetWidth;

        door.classList.add("show");

    }

    setTimeout(() => {

        this.nextOutroStep();

    }, 900);

}

/* =====================================================
   WALK TO DOOR
===================================================== */

outroWalkToDoor() {

    this.character.classList.add("walking");

    this.moveTo(-35, this.targetY, () => {

        this.character.classList.remove("walking");

        this.nextOutroStep();

    });

}

/* =====================================================
   ENTER DOOR
===================================================== */

outroEnterDoor() {

    const door = document.querySelector("#door");

    if (door) {

        door.classList.add("open");

    }

    this.moveTo(-120, this.targetY, () => {

        this.character.style.visibility = "hidden";

        this.nextOutroStep();

    });

}

/* =====================================================
   CLOSE DOOR
===================================================== */

outroCloseDoor() {

    const door = document.querySelector("#door");

    if (door) {

        door.classList.remove("open");

    }

    setTimeout(() => {

        const container = document.querySelector("#doorContainer");

        if (container) {

            container.classList.remove("show");

        }

        this.nextOutroStep();

    },600);

}

/* =====================================================
   REVEAL YES
===================================================== */

outroRevealYes() {

    const speech = document.querySelector("#speechBubble");
    const bubble = document.querySelector("#noSpeech");
    const gift = document.querySelector("#gift");

    if (speech) {

        speech.style.transition = ".5s";
        speech.style.opacity = "0";

    }

    if (bubble) {

        bubble.style.transition = ".5s";
        bubble.style.opacity = "0";

    }

    if (gift) {

        gift.style.transition = ".5s";
        gift.style.opacity = "0";

    }

    this.yesBtn.classList.add("ready");

    this.yesBtn.onclick = () => {

        window.location.href = "planner.html";

    };

}



changeExpression(state) {

    this.character.classList.remove(

        "idle",
        "nervous",
        "scared",
        "laugh",
        "cocky",
        "goodbye"

    );

    this.character.classList.add(state);

}

}