const passwordField = document.getElementById("password");
const generateButton = document.getElementById("generate-btn");

generateButton.addEventListener("click", generatePassword);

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