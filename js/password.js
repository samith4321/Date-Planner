const SECRET_PASSWORD = "bluemoon";

const input = document.getElementById("password");
const button = document.getElementById("unlock");
const error = document.getElementById("error");

// Already unlocked?
if (sessionStorage.getItem("authenticated") === "true") {
    window.location.href = "index.html";
}

button.addEventListener("click", unlock);

input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        unlock();
    }
});

function unlock() {

    if (input.value.trim().toLowerCase() === SECRET_PASSWORD.toLowerCase()) {

        sessionStorage.setItem("authenticated", "true");

        button.disabled = true;
        button.textContent = "Welcome ❤️";

        error.textContent = "";

        setTimeout(() => {
            window.location.href = "index.html";
        }, 800);

    } else {

        error.textContent = "That's not our secret word ❤️";

        input.value = "";

        input.focus();

    }

}