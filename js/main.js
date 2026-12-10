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


// Open now status
const openStatus = document.querySelector(".open-status");

// Opening hours in 24-hour time. Index 0 is Sunday, 6 is Saturday.
// null means closed all day.
const hours = [
    { open: 12, close: 20 }, // Sunday
    null,                    // Monday
    { open: 15, close: 22 }, // Tuesday
    { open: 15, close: 22 }, // Wednesday
    { open: 15, close: 22 }, // Thursday
    { open: 12, close: 23 }, // Friday
    { open: 12, close: 23 }  // Saturday
];

const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// Turns 15 into "3 PM", 12 into "12 PM"
function formatTime(hour) {
    if (hour === 12) {
        return "12 PM";
    } else if (hour > 12) {
        return (hour - 12) + " PM";
    } else {
        return hour + " AM";
    }
}

function updateOpenStatus() {
    const now = new Date();
    const day = now.getDay();
    const time = now.getHours() + now.getMinutes() / 60;
    const today = hours[day];

    // Open right now
    if (today && time >= today.open && time < today.close) {
        openStatus.textContent = "Open now - closes at " + formatTime(today.close);
        openStatus.classList.add("open");
        openStatus.classList.remove("closed");
        return;
    }

    openStatus.classList.add("closed");
    openStatus.classList.remove("open");

    // Closed now, but opens later today
    if (today && time < today.open) {
        openStatus.textContent = "Closed - opens today at " + formatTime(today.open);
        return;
    }

    // Closed for the rest of today, so find the next open day
    for (let i = 1; i <= 7; i++) {
        const nextDay = (day + i) % 7;

        if (hours[nextDay]) {
            let dayText = dayNames[nextDay];
            if (i === 1) {
                dayText = "tomorrow";
            }
            openStatus.textContent = "Closed - opens " + dayText + " at " + formatTime(hours[nextDay].open);
            return;
        }
    }
}

updateOpenStatus();

// Check again every minute
setInterval(updateOpenStatus, 60000);


// Contact form validation
const contactForm = document.querySelector(".contact-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const topicInput = document.getElementById("topic");
const messageInput = document.getElementById("message");
const formMessage = document.querySelector(".form-message");
const formFields = [nameInput, emailInput, topicInput, messageInput];

// Simple email check: text@text.text
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

contactForm.addEventListener("submit", function (event) {
    // Stop the page from reloading
    event.preventDefault();

    const errors = [];
    const badFields = [];

    // Clear old errors first
    formFields.forEach(function (field) {
        field.classList.remove("input-error");
    });

    if (nameInput.value.trim().length < 2) {
        errors.push("Please enter your name.");
        badFields.push(nameInput);
    }

    if (!emailPattern.test(emailInput.value.trim())) {
        errors.push("Please enter a valid email address.");
        badFields.push(emailInput);
    }

    if (topicInput.value === "") {
        errors.push("Please choose what your message is about.");
        badFields.push(topicInput);
    }

    if (messageInput.value.trim().length < 10) {
        errors.push("Your message should be at least 10 characters.");
        badFields.push(messageInput);
    }

    if (errors.length > 0) {
        badFields.forEach(function (field) {
            field.classList.add("input-error");
        });
        badFields[0].focus();

        formMessage.textContent = errors.join(" ");
        formMessage.classList.add("error");
        formMessage.classList.remove("success");
    } else {
        const firstName = nameInput.value.trim().split(" ")[0];
        formMessage.textContent = "Thanks, " + firstName + "! We got your message and will reply within two days.";
        formMessage.classList.add("success");
        formMessage.classList.remove("error");
        contactForm.reset();
    }
});

// Remove the red border as soon as the user starts fixing a field
formFields.forEach(function (field) {
    field.addEventListener("input", function () {
        field.classList.remove("input-error");
    });
});