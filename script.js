const passwordField = document.getElementById("password");
const generateButton = document.getElementById("generate-btn");
const copyButton = document.getElementById("copy-btn");
const lengthInput = document.getElementById("length");

const uppercaseCheckbox = document.getElementById("uppercase");
const lowercaseCheckbox = document.getElementById("lowercase");

generateButton.addEventListener("click", generatePassword);
copyButton.addEventListener("click", copyPassword);

function generatePassword() {
        let characters = "";
        if (uppercaseCheckbox.checked) {
            characters += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        }
        if (lowercaseCheckbox.checked) {
            characters += "abcdefghijklmnopqrstuvwxyz";
        }
        if (characters === "") {
            alert("Please select at least one option.");
            return;
        }

        let password = "";

        const passwordLength = Number(lengthInput.value); 
        for (let i = 0; i < passwordLength; i++) {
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