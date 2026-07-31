// Get the contact method dropdown
const contactMethod = document.getElementById("contact-method");

// Get the email and phone input sections
const emailField = document.getElementById("email-field");
const phoneField = document.getElementById("phone-field");

// Listen for a change in the dropdown
contactMethod.addEventListener("change", function () {
  // Hide both fields first
  emailField.hidden = true;
  phoneField.hidden = true;

  // Show the field based on the selected option
  if (contactMethod.value === "email") {
    emailField.hidden = false;
  } else if (contactMethod.value === "phone") {
    phoneField.hidden = false;
  }
});
