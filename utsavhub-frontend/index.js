// Check user login
const user = JSON.parse(localStorage.getItem("user"));

if (!user) {
   // window.location.href = "login.html";
}

// Show user name
document.getElementById("welcomeText").innerText =
    "Welcome, " + user.name;

// Logout function
function logout() {
    localStorage.clear();
    window.location.href = "login.html";
}
// Load messages
fetch(`http://localhost:8080/api/message/user/${user.id}`)
    .then(res => res.json())
    .then(messages => {
        const list = document.getElementById("messageList");
        list.innerHTML = "";

        messages.forEach(m => {
            const div = document.createElement("div");
            div.innerText = m.message;
            list.appendChild(div);
        });
    })
.catch(err => console.error(err));
