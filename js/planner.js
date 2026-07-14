emailjs.init({
    publicKey: "37uQeNS9GElICv7lV",
});
const planner = {
    date: "",
    time: "",
    food: "",
    activity: "",
    ending: "",
    extra: "",
    notes: ""
};

const datePicker = document.querySelector("#datePicker");
const notes = document.querySelector("#notes");
const confirmBtn = document.querySelector("#confirmDate");

setupPlanner();

function setupPlanner() {

    setupCards();

    setupInputs();

}

function setupCards() {

    const groups = {};

    document.querySelectorAll(".choice-card").forEach(card => {

        const group = card.dataset.group;

        if (!groups[group]) {

            groups[group] = [];

        }

        groups[group].push(card);

    });

    Object.values(groups).forEach(cards => {

        cards.forEach(card => {

            card.addEventListener("click", () => {

                cards.forEach(c => c.classList.remove("active"));

                if (card.classList.contains("surprise")) {

                    const options = cards.filter(c => !c.classList.contains("surprise"));

                    const random =
                        options[Math.floor(Math.random() * options.length)];

                    random.classList.add("active");

                    saveChoice(random);

                }

                else {

                    card.classList.add("active");

                    saveChoice(card);

                }

            });

        });

    });

    function saveChoice(card) {

    const group = card.dataset.group;

    const value =
        card.querySelector("h3").textContent;

    planner[group] = value;

    console.log(planner);

}



}
function setupInputs() {

    datePicker.addEventListener("change", () => {

        planner.date = datePicker.value;

    });

    notes.addEventListener("input", () => {

        planner.notes = notes.value;

    });

    confirmBtn.addEventListener("click", sendPlanner);

}

function sendPlanner() {

    if (
        !planner.date ||
        !planner.time ||
        !planner.food ||
        !planner.activity ||
        !planner.ending ||
        !planner.extra
    ) {

        alert("Please complete your date plan ❤️");

        return;

    }

    confirmBtn.disabled = true;

    confirmBtn.textContent = "Sending... ❤️";

    emailjs.send(

        "service_wc52khi",

        "template_cdry4t7",

        {

            date: planner.date,
            time: planner.time,
            food: planner.food,
            activity: planner.activity,
            ending: planner.ending,
            extra: planner.extra,
            notes: planner.notes

        }

    )

    .then(() => {

        window.location.href = "success.html";

    })

    .catch(error => {

        console.error(error);

        alert("Failed to send.");

        confirmBtn.disabled = false;

        confirmBtn.textContent = "❤️ This Sounds Perfect";

    });

}
