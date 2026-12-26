// Mobile Menu Toggle
const menuButton = document.querySelector("#menu-toggle");
const nav = document.querySelector("nav");

menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("active");

    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.textContent = isOpen ? "✕ Close" : "☰ Menu";
});

// Close menu after clicking a link
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.textContent = "☰ Menu";
    });
});

// Dark and Light Theme
const themeButton = document.querySelector("#theme-toggle");

function applyTheme(theme) {
    document.body.classList.toggle("dark-mode", theme === "dark");

    themeButton.textContent =
        theme === "dark" ? "☀ Light Mode" : "🌙 Dark Mode";
}

applyTheme(localStorage.getItem("theme") || "light");

themeButton.addEventListener("click", () => {
    const theme = document.body.classList.contains("dark-mode")
        ? "light" : "dark";

    applyTheme(theme);
    localStorage.setItem("theme", theme);
});

// Contact Form Validation
const form = document.querySelector("#contact-form");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const message = document.querySelector("#message").value.trim();

    const nameError = document.querySelector("#name-error");
    const emailError = document.querySelector("#email-error");
    const messageError = document.querySelector("#message-error");
    const success = document.querySelector("#success-message");

    let valid = true;

    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    success.textContent = "";

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name === "") {
        nameError.textContent = "Name is required.";
        valid = false;
    }

    if (email === "") {
        emailError.textContent = "Email is required.";
        valid = false;
    } else if (!emailPattern.test(email)) {
        emailError.textContent = "Enter a valid email address.";
        valid = false;
    }

    if (message === "") {
        messageError.textContent = "Message is required.";
        valid = false;
    } else if (message.length < 20) {
        messageError.textContent =
            `Message must contain at least 20 characters. 
            Current length: ${message.length}`;
        valid = false;
    }

    if (valid) {
        success.textContent = `Thank you, ${name}! Form validation successful.`;
        form.reset();
    }
});