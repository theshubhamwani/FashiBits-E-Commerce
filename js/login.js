
const card = document.getElementById("loginCard");
const scene = document.querySelector(".scene");
const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const form = document.getElementById("loginForm");
const loginBtn = document.getElementById("loginBtn");

// 3D mouse movement
scene.addEventListener("pointermove", (event) => {
    if (window.innerWidth <= 768) return;

    const rect = card.getBoundingClientRect();

    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((mouseY - centerY) / centerY) * -5;
    const rotateY = ((mouseX - centerX) / centerX) * 5;

    card.style.transform =
        `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});

// Reset 3D movement
scene.addEventListener("pointerleave", () => {
    card.style.transform = "rotateX(0deg) rotateY(0deg)";
});

// Show / Hide password
togglePassword.addEventListener("click", () => {
    const visible = password.type === "password";

    password.type = visible ? "text" : "password";
    togglePassword.textContent = visible ? "HIDE" : "SHOW";
});

// Clear validation message while typing
document.getElementById("email").addEventListener("input", () => {
    document.getElementById("emailError").textContent = "";
});

password.addEventListener("input", () => {
    document.getElementById("passwordError").textContent = "";
});

// Form validation
form.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const pass = password.value.trim();

    const emailError = document.getElementById("emailError");
    const passwordError = document.getElementById("passwordError");
    const message = document.getElementById("formMessage");

    emailError.textContent = "";
    passwordError.textContent = "";
    message.textContent = "";

    let valid = true;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        emailError.textContent = "Please enter a valid email address.";
        valid = false;
    }

    if (pass.length < 8) {
        passwordError.textContent =
            "Password must contain at least 8 characters.";
        valid = false;
    }

    if (!valid) return;

    // Frontend demo only
    loginBtn.classList.add("loading");
    loginBtn.querySelector(".btn-text").textContent = "PLEASE WAIT...";
    loginBtn.disabled = true;

    setTimeout(() => {
        loginBtn.classList.remove("loading");
        loginBtn.querySelector(".btn-text").textContent = "LOGIN NOW";
        loginBtn.disabled = false;

        message.textContent =
            "Demo validation successful! Connect your backend to sign in.";
    }, 1000);
});
