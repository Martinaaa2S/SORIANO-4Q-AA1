/*
Signup Form Validation
Author: Mina
Date: 2026
*/

function validateForm() {

    // CLEAR ALL
    document.getElementById("nameError").innerHTML = "";
    document.getElementById("birthError").innerHTML = "";
    document.getElementById("sexError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("userError").innerHTML = "";
    document.getElementById("passError").innerHTML = "";
    document.getElementById("confirmError").innerHTML = "";
    document.getElementById("petError").innerHTML = "";
    document.getElementById("reasonError").innerHTML = "";
    document.getElementById("adoptError").innerHTML = "";
    document.getElementById("successMsg").innerHTML = "";

    let isValid = true;

    // PERSONAL INFO

    let name = document.getElementById("fullName").value.trim();
    if (name.length < 2) {
        document.getElementById("nameError").innerHTML = "Name must be at least 2 characters.";
        isValid = false;
    }

    let birth = document.getElementById("birthdate").value;
    if (birth === "") {
        document.getElementById("birthError").innerHTML = "Birthdate is required.";
        isValid = false;
    } else {
        let age = new Date().getFullYear() - new Date(birth).getFullYear();
        if (age < 13) {
            document.getElementById("birthError").innerHTML = "Must be 13 or older.";
            isValid = false;
        }
    }

    let sex = document.getElementsByName("sex");
    let sexSelected = false;
    for (let i = 0; i < sex.length; i++) {
        if (sex[i].checked) {
            sexSelected = true;
        }
    }
    if (!sexSelected) {
        document.getElementById("sexError").innerHTML = "Select your sex.";
        isValid = false;
    }

    let email = document.getElementById("email").value;
    if (email === "" || !email.includes("@") || !email.includes(".")) {
        document.getElementById("emailError").innerHTML = "Enter a valid email.";
        isValid = false;
    }

    // ACCOUNT

    let username = document.getElementById("username").value;
    let pattern = /^[a-zA-Z0-9]+$/;

    if (username.length < 8 || username.length > 20) {
        document.getElementById("userError").innerHTML = "8–20 characters only.";
        isValid = false;
    }
    if (!pattern.test(username)) {
        document.getElementById("userError").innerHTML = "Letters and numbers only.";
        isValid = false;
    }

    let password = document.getElementById("password").value;

    if (password.length < 10) {
        document.getElementById("passError").innerHTML = "At least 10 characters.";
        isValid = false;
    }
    if (!/[A-Z]/.test(password)) {
        document.getElementById("passError").innerHTML = "Add uppercase letter.";
        isValid = false;
    }
    if (!/[a-z]/.test(password)) {
        document.getElementById("passError").innerHTML = "Add lowercase letter.";
        isValid = false;
    }
    if (!/[0-9]/.test(password)) {
        document.getElementById("passError").innerHTML = "Add a number.";
        isValid = false;
    }

    let confirm = document.getElementById("confirmPassword").value;
    if (confirm !== password) {
        document.getElementById("confirmError").innerHTML = "Passwords do not match.";
        isValid = false;
    }

    // TOPIC

    let pet = document.getElementById("petChoice").value;
    if (pet === "") {
        document.getElementById("petError").innerHTML = "Choose an option.";
        isValid = false;
    }

    let reasons = document.getElementsByName("reason");
    let checked = false;
    for (let i = 0; i < reasons.length; i++) {
        if (reasons[i].checked) {
            checked = true;
        }
    }
    if (!checked) {
        document.getElementById("reasonError").innerHTML = "Select at least one.";
        isValid = false;
    }

    let adopt = document.getElementsByName("adopt");
    let chosen = false;
    for (let i = 0; i < adopt.length; i++) {
        if (adopt[i].checked) {
            chosen = true;
        }
    }
    if (!chosen) {
        document.getElementById("adoptError").innerHTML = "Choose an option.";
        isValid = false;
    }

    // SUCCESS
    if (isValid) {
        document.getElementById("successMsg").innerHTML = "🎉 Signup successful!";
    }

    return isValid;
}