document.getElementById("regForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let username = document.getElementById("username").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let password = document.getElementById("password").value.trim();
    let confirmPassword = document.getElementById("confirmPassword").value.trim();
    let error = document.getElementById("error");

    error.textContent = "";

    if(username === "" || email === "" || phone === "" || password === "" || confirmPassword === "") {
        error.textContent = "All fields are required!";
        return;
    }

    let phonePattern = /^[0-9]{10}$/;
    if(!phonePattern.test(phone)) {
        error.textContent = "Phone number must be exactly 10 digits.";
        return;
    }

    let passwordPattern = /^(?=.*[A-Z])(?=.*\d)(?=.*[&@$#]).{7,}$/;
    if(!passwordPattern.test(password)) {
        error.textContent = "Password must be at least 7 characters, 1 capital, 1 digit & special (&,$,#,@).";
        return;
    }

    if(password !== confirmPassword) {
        error.textContent = "Passwords do not match.";
        return;
    }

    let emailPattern = /^[A-Za-z]+@[A-Za-z]{3}\.[A-Za-z]{2,3}$/;
    if(!emailPattern.test(email)) {
        error.textContent = "Invalid email format.";
        return;
    }

    alert("Registration Successful 🚀");
});