const contactForm = document.querySelector(".contact-form");
const recipient = "Evlerra.consulting@gmail.com";
const nameField = contactForm.elements.namedItem("jmeno");
const emailField = contactForm.elements.namedItem("email");
const messageField = contactForm.elements.namedItem("zprava");
const namePattern = /^[\p{L}\p{M}\p{N} .'-]{2,80}$/u;
const emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const cooldownMs = 60_000;
const cooldownKey = "evlerra-contact-last-draft";
let lastDraftAt = 0;

const readLastDraft = () => {
  try {
    return Number(window.localStorage.getItem(cooldownKey)) || lastDraftAt;
  } catch {
    return lastDraftAt;
  }
};

const storeLastDraft = time => {
  lastDraftAt = time;
  try {
    window.localStorage.setItem(cooldownKey, String(time));
  } catch {
    return;
  }
};

for (const field of [nameField, emailField, messageField]) {
  field.addEventListener("input", () => field.setCustomValidity(""));
}

contactForm.addEventListener("submit", event => {
  event.preventDefault();
  const senderName = nameField.value.trim();
  const senderEmail = emailField.value.trim();
  const message = messageField.value.trim();

  nameField.setCustomValidity(namePattern.test(senderName) ? "" : "Jméno musí mít 2 až 80 běžných znaků.");
  emailField.setCustomValidity(emailPattern.test(senderEmail) ? "" : "Zadejte platný e-mail s běžnými znaky.");
  messageField.setCustomValidity(message ? "" : "Napište prosím zprávu.");
  if (!contactForm.reportValidity()) return;

  const now = Date.now();
  const remaining = Math.max(0, Math.min(cooldownMs, cooldownMs - (now - readLastDraft())));
  if (remaining > 0) {
    contactForm.querySelector(".form-status").textContent = `Další e-mail můžete připravit za ${Math.ceil(remaining / 1000)} sekund.`;
    return;
  }

  storeLastDraft(now);
  const body = `Jméno: ${senderName}\nE-mail: ${senderEmail}\n\n${message}`;
  const subject = "Poptávka Evlerra Consulting";
  const draftUrl = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  contactForm.querySelector(".form-status").textContent = "E-mailová aplikace by se měla otevřít s připravenou zprávou. Zprávu je ještě potřeba odeslat.";
  window.location.href = draftUrl;
});

const backToTop = document.querySelector(".back-to-top");

const updateBackToTop = () => {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  backToTop.classList.toggle("is-visible", scrollableHeight > 0 && window.scrollY / scrollableHeight >= 0.7);
};

window.addEventListener("scroll", updateBackToTop, { passive: true });
window.addEventListener("resize", updateBackToTop);
window.addEventListener("pageshow", updateBackToTop);
updateBackToTop();
