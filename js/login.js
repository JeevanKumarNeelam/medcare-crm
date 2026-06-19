lucide.createIcons();

const username = "admin";
const password = "admin123";

const toggleBtn = document.getElementById("togglePassword");
const passwordField = document.getElementById("password");

toggleBtn.addEventListener("click", () => {

    if(passwordField.type === "password"){
        passwordField.type = "text";
    } else {
        passwordField.type = "password";
    }

});

document.getElementById("loginForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    const enteredUser =
    document.getElementById("username").value.trim();

    const enteredPass =
    document.getElementById("password").value.trim();

    if(
        enteredUser === username &&
        enteredPass === password
    ){
        window.location.href = "dashboard.html";
    }
    else{
        alert("Invalid Username or Password");
    }

});