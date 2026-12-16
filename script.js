const form = document.querySelector("#contact-form");
form.addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(form);
  const name = data.get("name").trim();
  const message = data.get("message").trim();
  const status = document.querySelector("#contact-status");
  if (!name || !message) {
    status.textContent = "Please enter your name and a message.";
    return;
  }
  const subject = encodeURIComponent("Portfolio inquiry from " + name);
  const body = encodeURIComponent(message + "\n\nFrom: " + name + "\nReply to: " + data.get("email"));
  window.location.href = "mailto:d.wilde.3507@westcliff.edu?subject=" + subject + "&body=" + body;
  status.textContent = "Your email app will open a draft. Review it there before sending.";
});
