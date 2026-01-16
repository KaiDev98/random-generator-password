const btnEl = document.querySelector(".btn");
const inputEl = document.getElementById("input");
const copyIconEl = document.querySelector(".fa-copy");
const alertContainerEl = document.querySelector(".alert-container");

btnEl.addEventListener("click", () => {
    const chars =
        "0123456789abcdefghijklmnopqrstuvwxyz!@#$%^&*()ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const passwordLength = 16;
    let password = "";

    for (let i = 0; i < passwordLength; i++) {
        const randomIndex = Math.floor(Math.random() * chars.length);
        password += chars[randomIndex];
    }

    inputEl.value = password;
});

copyIconEl.addEventListener("click", () => {
    if (!inputEl.value) return;

    navigator.clipboard.writeText(inputEl.value);
    showAlert("Password Copied!");
});

function showAlert(message) {
    alertContainerEl.textContent = message;
    alertContainerEl.classList.add("active");

    setTimeout(() => {
        alertContainerEl.classList.remove("active");
    }, 2000);
}
