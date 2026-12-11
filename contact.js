// ===== 1. Settings =====
// To really receive messages in your email:
//   1. Make a free form at https://formspree.io
//   2. Paste the form link below, like "https://formspree.io/f/abcdwxyz"
// If it is empty, the page only shows a demo "thank you" and sends nothing.
const FORM_URL = "";

// ===== 2. Find the page parts =====
const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const messageInput = document.getElementById("message");
const result = document.getElementById("result");
const sendButton = document.getElementById("sendButton");

// ===== 3. Mobile menu =====
const menu = document.getElementById("menu");
document.getElementById("menuButton").onclick = function () { menu.classList.toggle("open"); };

// ===== 4. Letter counter =====
messageInput.addEventListener("input", function () {
  document.getElementById("counter").textContent = messageInput.value.length;
});

// ===== 5. Checking the form =====
function showError(input, errorId, text) {
  document.getElementById(errorId).textContent = text;
  input.classList.toggle("bad", text !== "");
  return text === "";                       // true when there is no error
}

function checkForm() {
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const phone = phoneInput.value.trim();
  const message = messageInput.value.trim();

  // "&" makes every check run, so all errors show together
  const okName    = showError(nameInput, "nameError", name.length < 2 ? "Please enter your name." : "");
  const okEmail   = showError(emailInput, "emailError", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Please enter a valid email.");
  const okPhone   = showError(phoneInput, "phoneError", phone === "" || /^[0-9]{10}$/.test(phone) ? "" : "Phone must be 10 digits.");
  const okMessage = showError(messageInput, "messageError", message.length < 10 ? "Please write at least 10 letters." : "");

  return okName & okEmail & okPhone & okMessage;
}

// Remove the red error as soon as the person types again
[nameInput, emailInput, phoneInput, messageInput].forEach(function (input) {
  input.addEventListener("input", function () { input.classList.remove("bad"); });
});

// ===== 6. Sending =====
form.addEventListener("submit", function (event) {
  event.preventDefault();                   // stop the page from reloading
  result.className = "result";
  result.textContent = "";

  if (!checkForm()) return;

  const data = {
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    phone: phoneInput.value.trim(),
    topic: document.getElementById("topic").value,
    message: messageInput.value.trim()
  };

  // No FORM_URL yet: demo only
  if (!FORM_URL) {
    showSuccess("Thank you, " + data.name + "!");
    return;
  }

  sendButton.disabled = true;
  sendButton.textContent = "Sending...";

  fetch(FORM_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Accept": "application/json" },
    body: JSON.stringify(data)
  })
    .then(function (response) {
      if (response.ok) showSuccess("Thank you, " + data.name + "! We have received your message.");
      else showFail();
    })
    .catch(showFail)
    .finally(function () {
      sendButton.disabled = false;
      sendButton.textContent = "Send Message";
    });
});

function showSuccess(text) {
  result.className = "result ok";
  result.textContent = text;
  form.reset();
  document.getElementById("counter").textContent = "0";
}

function showFail() {
  result.className = "result fail";
  result.textContent = "Sorry, the message could not be sent. Please email us directly.";
}
