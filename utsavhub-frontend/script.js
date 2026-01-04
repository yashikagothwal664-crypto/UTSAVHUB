// script.js
// This file is only for index.html (home page)

document.addEventListener("DOMContentLoaded", () => {

    // 🔐 Check login
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
        window.location.href = "login.html";
        return;
    }

    // 👋 Show welcome text
    const welcomeText = document.getElementById("welcomeText");
    if (welcomeText) {
        welcomeText.innerText = "Welcome, " + user.name;
    }

    // 📩 Contact form submit
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", async (e) => {
            e.preventDefault();

            const name = document.getElementById("name").value;
            const email = document.getElementById("email").value;
            const message = document.getElementById("message").value;

            try {
                const response = await fetch("http://localhost:8080/api/message/send", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        name,
                        email,
                        message,
                        userId: user.id
                    })
                });

                if (response.ok) {
                    alert("Message sent successfully");
                    contactForm.reset();
                } else {
                    alert("Failed to send message");
                }
            } catch (error) {
                console.error(error);
                alert("Server error");
            }
        });
    }

});

// 🚪 Logout function
function logout() {
    localStorage.clear();
   // window.location.href = "login.html";
}