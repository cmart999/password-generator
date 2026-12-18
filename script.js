const passwordField = document.getElementById("password");
const generateButton = document.getElementById("generate-btn");
const copyButton = document.getElementById("copy-btn");
const lengthInput = document.getElementById("length");

const uppercaseCheckbox = document.getElementById("uppercase");
const lowercaseCheckbox = document.getElementById("lowercase");
const numbersCheckbox = document.getElementById("numbers");
const symbolsCheckbox = document.getElementById("symbols");
const strengthText = document.getElementById("strength");

generateButton.addEventListener("click", generatePassword);
lengthInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        generatePassword();
    }
});
copyButton.addEventListener("click", copyPassword);

function generatePassword() {
        let characters = "";
        const selectedGroups = [];
        if (uppercaseCheckbox.checked) {
            const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
            characters += uppercase;
            selectedGroups.push(uppercase);
        }
        if (lowercaseCheckbox.checked) {
            const lowercase = "abcdefghijklmnopqrstuvwxyz";
            characters += lowercase;
            selectedGroups.push(lowercase);
        }
        if (numbersCheckbox.checked) {
            const numbers = "0123456789";
            characters += numbers;
            selectedGroups.push(numbers);
        }
        if (symbolsCheckbox.checked) {
            const symbols = "!@#$%^&*()_-=+<>?";
            characters += symbols;
            selectedGroups.push(symbols);
        }
        if (characters === "") {
            alert("Please select at least one option.");
            return;
        }

        let password = "";

        const passwordLength = Number(lengthInput.value); 
        if (!Number.isInteger(passwordLength) || passwordLength < 4 ||
        passwordLength > 50) {
            alert("Please enter a password length between 4 and 50.");
            return;
        }
        let passwordCharacters = []

        for (const group of selectedGroups) {
            const randomIndex = getSecureRandomIndex(group.length);
            passwordCharacters.push(group[randomIndex]);
        }

        while (passwordCharacters.length < passwordLength) {
            const randomIndex = getSecureRandomIndex(characters.length);
            passwordCharacters.push(characters[randomIndex]);
        }

        for (let i = passwordCharacters.length - 1; i > 0; i--) {
            const randomIndex = getSecureRandomIndex(i + 1);

            [passwordCharacters[i], passwordCharacters[randomIndex]] =
                [passwordCharacters[randomIndex], passwordCharacters[i]];
        }

        password = passwordCharacters.join("");

        passwordField.value = password;

        const categoryCount = selectedGroups.length;

        if (passwordLength >= 12 && categoryCount >= 3) {
            strengthText.textContent = "Strength: Strong";
            strengthText.className = "strong";
        }
        else if (passwordLength >= 8 && categoryCount >= 2) {
            strengthText.textContent = "Strength: Medium";
            strengthText.className = "medium";
        }
        else {
            strengthText.textContent = "Strength: Weak";
            strengthText.className = "weak";
        }
        
    }

async function copyPassword() {
    if (passwordField.value === "") {
        alert("Generate a password first!");
        return;
    }

    try {
        await navigator.clipboard.writeText(passwordField.value);

        copyButton.textContent = "Copied!";

        setTimeout(() => {
            copyButton.textContent = "Copy Password";
        }, 2000);
    }  catch (error) {
        alert("Unable to copy password");
    }
}

function getSecureRandomIndex(max) {
    const randomValues = new Uint32Array(1);
    const range = 4294967296;
    const limit = Math.floor(range / max) * max;

    let randomNumber;

    do {
        crypto.getRandomValues(randomValues);
        randomNumber = randomValues[0];
    } while (randomNumber >= limit);

    return randomNumber % max;
}