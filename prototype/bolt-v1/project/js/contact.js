const form = document.getElementById("contact-form");
const statusEl = document.getElementById("form-status");
const fallback = document.getElementById("contact-fallback");
const submitBtn = document.getElementById("contact-submit");
const WEB3FORMS_URL = "https://api.web3forms.com/submit";
const ACCESS_KEY = "97196a4a-5c00-4320-b979-cb99554bfa1e";

function t(path) {
  const el = document.querySelector(`[data-i18n="${path}"]`);
  return el ? el.textContent : path;
}

function setFieldError(input, errorEl, message) {
  if (message) {
    input.setAttribute("aria-invalid", "true");
    input.setAttribute("aria-describedby", errorEl.id);
    errorEl.textContent = message;
    errorEl.hidden = false;
  } else {
    input.removeAttribute("aria-invalid");
    input.removeAttribute("aria-describedby");
    errorEl.textContent = "";
    errorEl.hidden = true;
  }
}

function validate() {
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const message = document.getElementById("message");
  const nameError = document.getElementById("name-error");
  const emailError = document.getElementById("email-error");
  const messageError = document.getElementById("message-error");

  let ok = true;
  let firstInvalid = null;

  const nameValue = name.value.trim();
  if (!nameValue) {
    setFieldError(name, nameError, t("contact.errors.nameRequired"));
    ok = false;
    firstInvalid = firstInvalid || name;
  } else setFieldError(name, nameError, null);

  const emailValue = email.value.trim();
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailValue) {
    setFieldError(email, emailError, t("contact.errors.emailRequired"));
    ok = false;
    firstInvalid = firstInvalid || email;
  } else if (!emailRe.test(emailValue)) {
    setFieldError(email, emailError, t("contact.errors.emailInvalid"));
    ok = false;
    firstInvalid = firstInvalid || email;
  } else setFieldError(email, emailError, null);

  const messageValue = message.value.trim();
  if (!messageValue) {
    setFieldError(message, messageError, t("contact.errors.messageRequired"));
    ok = false;
    firstInvalid = firstInvalid || message;
  } else setFieldError(message, messageError, null);

  if (firstInvalid) firstInvalid.focus();
  return ok;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  statusEl.textContent = "";
  statusEl.classList.remove("is-error", "is-ok");
  fallback.hidden = true;

  const botcheck = document.getElementById("botcheck");
  if (botcheck.checked) return;

  if (!validate()) return;

  submitBtn.disabled = true;
  statusEl.textContent = t("contact.sending");

  const payload = {
    access_key: ACCESS_KEY,
    subject: "New message from personal website",
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    message: document.getElementById("message").value.trim(),
  };

  try {
    const res = await fetch(WEB3FORMS_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("HTTP " + res.status);
    statusEl.textContent = t("contact.success");
    statusEl.classList.add("is-ok");
    form.reset();
  } catch (err) {
    statusEl.textContent = t("contact.errors.network");
    statusEl.classList.add("is-error");
    fallback.hidden = false;
  } finally {
    submitBtn.disabled = false;
  }
});
