// Feature 1: open and close the navigation menu on small screens.
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.textContent = isOpen ? "✕" : "☰";
  });
}

// Feature 2: check the booking form before showing a confirmation.
const bookingForm = document.querySelector("#bookingForm");

if (bookingForm) {
  bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.querySelector("#fullName").value.trim();
    const phone = document.querySelector("#phone").value.trim();
    const service = document.querySelector("#service").value;
    const message = document.querySelector("#formMessage");

    document.querySelector("#nameError").textContent = "";
    document.querySelector("#phoneError").textContent = "";
    document.querySelector("#serviceError").textContent = "";
    message.textContent = "";

    let isValid = true;

    if (name.length < 2) {
      document.querySelector("#nameError").textContent = "Please enter your name.";
      isValid = false;
    }
    if (phone.replace(/\D/g, "").length < 9) {
      document.querySelector("#phoneError").textContent = "Please enter a valid phone number.";
      isValid = false;
    }
    if (!service) {
      document.querySelector("#serviceError").textContent = "Please choose a service.";
      isValid = false;
    }

    if (isValid) {
      message.textContent = `Thank you, ${name}! Your ${service} enquiry has been recorded in this demo.`;
      bookingForm.reset();
    }
  });
}
