document.getElementById("login-form").addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("login-email").value;
    const password = document.getElementById("login-password").value;
    const messageBox = document.getElementById("login-message");

    // Clear old message
    messageBox.innerText = "";

    fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email: email,
            password: password
        })
    })
        .then(response => {
            if (!response.ok) {
                throw new Error("Invalid email or password");
            }
            return response.json();
        })
        .then(data => {
            // ✅ Optional: user data store kar sakti ho
            localStorage.setItem("user", JSON.stringify(data));

            alert("Login successful");
            // ✅ Login ke baad index page open
            window.location.href = "index.html";
        })
        .catch(error => {
            messageBox.innerText = error.message;
        });
});