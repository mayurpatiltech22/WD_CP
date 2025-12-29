function login() {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if (username === "admin" && password === "admin") {
        document.getElementById("adminPanel").classList.remove("hidden");
        document.getElementById("login").classList.add("hidden");

        setTimeout(() => {
            location.href = "#adminPanel";
        }, 300);

        alert("✅ Login Successful");
    } else {
        alert("❌ Invalid Login Credentials");
    }
}

function addEvent() {
    const eventInput = document.getElementById("newEvent");
    const eventText = eventInput.value.trim();

    if (eventText !== "") {
        const li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between align-items-center";
        li.innerHTML = `
            🎉 ${eventText}
            <button class="btn btn-sm btn-danger" onclick="this.parentElement.remove()">Delete</button>
        `;
        document.getElementById("eventList").appendChild(li);
        eventInput.value = "";
    } else {
        alert("⚠️ Please enter an event name");
    }
}
function login() {
    if (
        document.getElementById("username").value === "admin" &&
        document.getElementById("password").value === "admin"
    ) {
        window.location.href = "admin.html";
    } else {
        alert("Invalid Credentials");
    }
}

function addEvent() {
    let text = document.getElementById("newEvent").value;
    if (text !== "") {
        let li = document.createElement("li");
        li.className = "list-group-item";
        li.textContent = "🎉 " + text;
        document.getElementById("eventList").appendChild(li);
        document.getElementById("newEvent").value = "";
    }
}

// Apply Now Form Submission
function submitApplication(event) {
  event.preventDefault(); // stops form refresh

  const name = document.getElementById("name")?.value;
  const email = document.getElementById("email")?.value;

  alert("Application submitted successfully!");

  document.getElementById("applyForm").reset();
}

