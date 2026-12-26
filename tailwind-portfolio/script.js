const menuButton = document.querySelector("#menu-toggle");
const nav = document.querySelector("nav");
const themeButton = document.querySelector("#theme-toggle");

menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("flex");
    nav.classList.toggle("hidden", !isOpen);
    nav.classList.toggle("flex-col", isOpen);
    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.textContent = isOpen ? "✕ Close" : "☰ Menu";
});

document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("flex", "flex-col");
        nav.classList.add("hidden");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.textContent = "☰ Menu";
    });
});

function applyTheme(theme) {
    document.documentElement.classList.toggle(
        "dark", theme === "dark"
    );

    themeButton.textContent =
        theme === "dark" ? "☀ Light Mode" : "🌙 Dark Mode";
}

applyTheme(localStorage.getItem("theme") || "light");

themeButton.addEventListener("click", () => {
    const theme = document.documentElement.classList.contains("dark")
        ? "light" : "dark";

    applyTheme(theme);
    localStorage.setItem("theme", theme);
});

const form = document.querySelector("#contact-form");

form.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const message = document.querySelector("#message").value.trim();

    const nameError = document.querySelector("#name-error");
    const emailError = document.querySelector("#email-error");
    const messageError = document.querySelector("#message-error");
    const success = document.querySelector("#success-message");

    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    success.textContent = "";

    let valid = true;

    if (!name) {
        nameError.textContent = "Name is required.";
        valid = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        emailError.textContent = "Enter a valid email.";
        valid = false;
    }

    if (message.length < 20) {
        messageError.textContent =
            `Minimum 20 characters. Current: ${message.length}`;
        valid = false;
    }

    if (valid) {
        success.textContent = `Thank you, ${name}! Validation successful.`;
        form.reset();
    }
});