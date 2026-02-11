const form = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {
    event.preventDefault();
    
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    if (email === "" || password === "") {
        showMessage("Preencha todos os campos!", "red");
        return;
    }

    if (!validateEmail(email)) {
        showMessage("Digite um email válido!", "red");
        return;
    }

    if (email === "admin@email.com" && password === "123456") {
        showMessage("Login realizado com sucesso!", "green");

        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 1000);

    } else {
        showMessage("Email ou senha incorretos!", "red");
    }
});

function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function showMessage(text, color) {
    message.textContent = text;
    message.style.color = color;
}
