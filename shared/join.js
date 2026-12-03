// Email-only waitlist form. The form posts straight to its Kit form (action attribute);
// Kit stores the address, sends the confirmation email (double opt-in) and handles unsubscribes.
// This script only checks the address first. While the action still holds a KIT_FORM_ID
// placeholder the page is a preview and nothing is sent.
(() => {
  const form = document.querySelector("form.signup");
  if (!form) return;
  const input = form.querySelector("input[type=email]");
  const button = form.querySelector("button");
  const status = form.querySelector(".status");
  const say = (state, text) => { status.dataset.state = state; status.textContent = text; };

  input.addEventListener("input", () => { input.removeAttribute("aria-invalid"); say("", ""); });

  form.addEventListener("submit", (event) => {
    if (!input.checkValidity() || !input.value.trim()) {
      event.preventDefault();
      input.setAttribute("aria-invalid", "true");
      say("error", "That address does not look complete. Check for a missing @ or domain.");
      input.focus();
      return;
    }
    if (form.getAttribute("action").includes("KIT_FORM_ID")) {
      event.preventDefault();
      say("error", "Preview only: this waitlist is not open yet, so nothing was sent.");
      return;
    }
    button.disabled = true;
    button.textContent = "Adding you…";
  });

  // Coming back with the browser's back button should not leave the button stuck.
  window.addEventListener("pageshow", () => { button.disabled = false; button.textContent = "Join the waitlist"; });
})();
