// Age verification
const ageGate = document.getElementById("age-gate");
const ageYes = document.getElementById("age-yes");
const ageNo = document.getElementById("age-no");
const ageDenied = document.getElementById("age-denied");

function closeAgeGate() {
    ageGate.classList.add("hidden");
    document.body.classList.remove("no-scroll");
}

// Skip the popup if they already said yes before
if (localStorage.getItem("ageVerified") === "yes") {
    closeAgeGate();
}

ageYes.addEventListener("click", function () {
    localStorage.setItem("ageVerified", "yes");
    closeAgeGate();
});

ageNo.addEventListener("click", function () {
    ageDenied.classList.remove("hidden");
});