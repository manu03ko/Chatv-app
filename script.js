// redirect check
const username = localStorage.getItem("username");
if (!username) {
  window.location.href = "login.html";
}

// logout function
function logout() {
  console.log("Logging out..."); // just to confirm it runs
  localStorage.removeItem("username");
  window.location.href = "login.html";
}

// chat functions
async function loadMessages() {
  const res = await fetch("/messages");
  const messages = await res.json();
  const chatBox = document.getElementById("chat-box");
  chatBox.innerHTML = "";
  messages.forEach(msg => {
    chatBox.innerHTML += `<div class="message"><b>${msg.user}:</b> ${msg.text}</div>`;
  });
  chatBox.scrollTop = chatBox.scrollHeight;
}

async function sendMessage() {
  const text = document.getElementById("message").value;
  if (!text) return alert("Enter a message!");

  await fetch("/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user: username, text }),
  });

  document.getElementById("message").value = "";
  loadMessages();
}

setInterval(loadMessages, 2000);
window.onload = loadMessages;
