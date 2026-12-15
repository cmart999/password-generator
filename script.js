const passwordField = document.getElementById("password");
const generateButton = document.getElementById("generate-btn");
const copyButton = document.getElementById("copy-btn");

generateButton.addEventListener("click", generatePassword);
copyButton.addEventListener("click", copyPassword);

function generatePassword() {
    const characters =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

        let password = "";

        for (let i = 0; i < 12; i++) {
            const randomIndex = Math.floor(
                Math.random() * characters.length
            );

            password += characters[randomIndex];
        }

        passwordField.value = password;
        
    }

function copyPassword() {
    navigator.clipboard.writeText(passwordField.value);

    alert("Password copied!");
}