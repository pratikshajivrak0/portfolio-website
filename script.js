const themeButton = document.getElementById("themeButton");
const contactForm = document.getElementById("contactForm");
const emailInput = document.getElementById("email");
const formMessage = document.getElementById("formMessage");
const backToTopButton = document.getElementById("backToTopButton");

// Feature 1: Dark / Light Mode
themeButton.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// Feature 2: Contact form email validation
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = emailInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    formMessage.textContent = "Please enter a valid email address.";
    formMessage.style.color = "#d93025";
    return;
  }

  formMessage.textContent = "Email address looks valid!";
  formMessage.style.color = "#188038";
});

// Feature 3: Back to Top button
window.addEventListener("scroll", () => {
  backToTopButton.style.display = window.scrollY > 250 ? "block" : "none";
});

backToTopButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
