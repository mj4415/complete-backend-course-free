let email = document.getElementById("email")
let password = document.getElementById("password")
let requirements=document.getElementById("requirments")


// email

document.querySelector("form").addEventListener("submit", function(event) {

   //email
   if(!email.value.includes("@") || (!email.value.includes(".")) ) {
      alert("Email must include and or a full stop")
      event.preventDefault();
   }

   //password
   //1. At least 8 characters.
   //2. At least one uppercase letter (A–Z).
   //3. At least one lowercase letter (a–z).
   //4. At least one number (0–9).

   let hasUpper = /[A-Z]/.test(password.value);
   let hasLower= /[a-z]/.test(password.value);
   let hasNumber = /[0-9]/.test(password.value);
   let longEnough = password.value.length >=8;
   if (!hasUpper || !hasLower || !hasNumber || !longEnough) {
      document.getElementById("requirements").style.color = "red";
      event.preventDefault();
   }
   else {
      document.getElementById("requirements").style.color = "green";
   }
});







