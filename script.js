const products = ["Artisan Breads", "Pastries", "Cakes"];

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

function displayFavorites() {
    const list = document.getElementById("favorites-list");

    list.textContent = favorites.length
        ? favorites.join(", ")
        : "No favorites saved yet.";

    document.querySelectorAll(".favorite-btn").forEach(button => {
        button.textContent = favorites.includes(button.dataset.product)
            ? "Remove Favorite"
            : "Save to Favorites";
    });
}

function toggleFavorite(product) {
    if (!products.includes(product)) return;

    if (favorites.includes(product)) {
        favorites = favorites.filter(item => item !== product);
    } else {
        favorites.push(product);
    }

    localStorage.setItem("favorites", JSON.stringify(favorites));
    displayFavorites();
}

document.querySelectorAll(".favorite-btn").forEach(button => {
    button.addEventListener("click", () => {
        toggleFavorite(button.dataset.product);
    });
});

if (document.getElementById("favorites-list")) {
    displayFavorites();
}

const form = document.getElementById("contact-form");

function validateForm(event) {
    event.preventDefault();

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");

    nameError.textContent = "";
    emailError.textContent = "";

    let valid = true;

    if (name.value.trim() === "") {
        nameError.textContent = "Please enter your full name.";
        valid = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        emailError.textContent = "Please enter a valid email address.";
        valid = false;
    }

    if (valid && form.reportValidity()) {
        alert("Your form is valid. This is a demonstration.");
    }
}

if (form) {
    form.addEventListener("submit", validateForm);
}

const requestType = document.getElementById("request");

function saveRequestType() {
    localStorage.setItem("requestType", requestType.value);
}

function loadRequestType() {
    const savedRequest = localStorage.getItem("requestType");

    if (savedRequest !== null) {
        requestType.value = savedRequest;
    }
}

if (requestType) {
    loadRequestType();
    requestType.addEventListener("change", saveRequestType);
}