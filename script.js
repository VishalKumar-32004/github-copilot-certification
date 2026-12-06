/*
  Editable demo content. Changing these values updates every matching field.
  This is a visual mockup only and does not check a real Microsoft credential.
*/
const credential = {
  name: "Vishal kumar",
  issuedDate: "6 December 2026",
  earnedDate: "6 December 2026",
  expiresDate: "7 December 2028",
  credentialId: "1121633CBF5C75C",
  certificationNumber: "3F6BAE-03A049"
};

const initials = credential.name
  .trim()
  .split(/\s+/)
  .slice(0, 2)
  .map((part) => part[0] || "")
  .join("")
  .toUpperCase();

document.querySelectorAll("[data-field]").forEach((element) => {
  const key = element.dataset.field;
  if (key === "initials") {
    element.textContent = initials;
  } else if (Object.prototype.hasOwnProperty.call(credential, key)) {
    element.textContent = credential[key];
  }
});
