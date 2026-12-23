if (localStorage.getItem("signedUp") !== "true") {

    window.location.href = "signup.html";

}
else {

    let email = localStorage.getItem("email");

    document.getElementById("userEmail").textContent = email;

}