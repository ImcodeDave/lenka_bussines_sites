const contactForm = document.querySelector(".contact-form");
const recipient = "Evlerra.consulting@gmail.com";

contactForm.addEventListener("submit", event => {
  event.preventDefault();

  const nameField = contactForm.elements.namedItem("jmeno");
  const emailField = contactForm.elements.namedItem("email");
  const messageField = contactForm.elements.namedItem("zprava");

  for (const field of [nameField, messageField]) {
    field.setCustomValidity(field.value.trim() ? "" : "Vyplňte prosím toto pole.");
  }

  if (!contactForm.reportValidity()) return;

  const body = `Jméno: ${nameField.value.trim()}\nE-mail: ${emailField.value.trim()}\n\n${messageField.value.trim()}`;
  const subject = "Poptávka Evlerra Consulting";
  const draftUrl = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  contactForm.querySelector(".form-status").textContent = "E-mailová aplikace by se měla otevřít s připravenou zprávou. Zprávu je ještě potřeba odeslat.";
  window.location.href = draftUrl;
});

for (const field of [contactForm.elements.namedItem("jmeno"), contactForm.elements.namedItem("zprava")]) {
  field.addEventListener("input", () => field.setCustomValidity(""));
}
