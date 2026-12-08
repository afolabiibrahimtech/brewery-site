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


// Hamburger menu
const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");
const navLinks = document.querySelectorAll("#main-nav a");

function openMenu() {
    mainNav.classList.add("open");
    menuToggle.innerHTML = "&#10005;";
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close menu");
}

function closeMenu() {
    mainNav.classList.remove("open");
    menuToggle.innerHTML = "&#9776;";
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
}

menuToggle.addEventListener("click", function () {
    if (mainNav.classList.contains("open")) {
        closeMenu();
    } else {
        openMenu();
    }
});

// Close the menu after a link is tapped
navLinks.forEach(function (link) {
    link.addEventListener("click", closeMenu);
});


// Beer filter
const filterButtons = document.querySelectorAll(".filter-btn");
const beerCards = document.querySelectorAll(".beer-card");

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const filter = button.dataset.filter;

        // Highlight only the clicked button
        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });
        button.classList.add("active");

        // Show beers that match, hide the rest
        beerCards.forEach(function (card) {
            if (filter === "all" || card.dataset.style === filter) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }
        });
    });
});


// Tasting flight
const addButtons = document.querySelectorAll(".add-btn");
const flightList = document.querySelector(".flight-list");
const flightCount = document.querySelector(".flight-count");
const clearButton = document.querySelector(".clear-btn");
const maxBeers = 4;

// Load a saved flight, or start with an empty one
let flight = JSON.parse(localStorage.getItem("flight")) || [];

function showFlight() {
    flightList.innerHTML = "";

    if (flight.length === 0) {
        flightList.innerHTML = '<li class="flight-empty">No beers added yet.</li>';
    }

    flight.forEach(function (beer, index) {
        const item = document.createElement("li");
        item.textContent = beer;

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.className = "remove-btn";
        removeButton.textContent = "Remove";
        removeButton.setAttribute("aria-label", "Remove " + beer);

        removeButton.addEventListener("click", function () {
            flight.splice(index, 1);
            saveFlight();
        });

        item.appendChild(removeButton);
        flightList.appendChild(item);
    });

    flightCount.textContent = flight.length + " of " + maxBeers + " beers selected";
    if (flight.length === maxBeers) {
        flightCount.textContent += " - your flight is full!";
    }

    // Update the Add buttons on the beer cards
    addButtons.forEach(function (button) {
        const name = button.dataset.name;

        if (flight.includes(name)) {
            button.textContent = "Added";
            button.disabled = true;
        } else {
            button.textContent = "Add to Flight";
            button.disabled = flight.length === maxBeers;
        }
    });
}

function saveFlight() {
    localStorage.setItem("flight", JSON.stringify(flight));
    showFlight();
}

addButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const name = button.dataset.name;

        if (flight.length < maxBeers && !flight.includes(name)) {
            flight.push(name);
            saveFlight();
        }
    });
});

clearButton.addEventListener("click", function () {
    flight = [];
    saveFlight();
});

// Show the flight when the page first loads
showFlight();