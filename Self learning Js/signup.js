let email = document.getElementById("email");
let password = document.getElementById("password");
let requirements = document.getElementById("requirements");

document.querySelector("form").addEventListener("submit", function(event) {

   event.preventDefault();
    // Email
    let emailValid = email.value.includes("@") && email.value.includes(".");

    if (!emailValid) {
        alert("Email must include @ and a full stop");
        event.preventDefault();
    }

    // Password
    let hasUpper = /[A-Z]/.test(password.value);
    let hasLower = /[a-z]/.test(password.value);
    let hasNumber = /[0-9]/.test(password.value);
    let longEnough = password.value.length >= 8;

    if (!hasUpper || !hasLower || !hasNumber || !longEnough) {
        requirements.style.color = "red";
        event.preventDefault();
    } else {
        requirements.style.color = "green";
    }

    // Redirect
    if (emailValid && hasUpper && hasLower && hasNumber && longEnough) {

        localStorage.setItem("email", email.value);
        localStorage.setItem("signedUp", "true");

        window.location.href = "home.html";
    }

});