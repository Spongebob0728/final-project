const skillCards = document.querySelectorAll(".skill-card");
const heroTitle = document.querySelector(".hero-text h1");

function highlightCard(event) {
  event.currentTarget.style.backgroundColor = "#ffffff";

  if (heroTitle) {
    heroTitle.textContent = "Welcome to Jonathan's Portfolio";
  }
}

skillCards.forEach(function(card) {
  card.addEventListener("mouseenter", highlightCard);
});

const contactForm = document.querySelector("#contactForm");
const formResponse = document.querySelector("#formResponse");
const nameInput = document.querySelector("#name");
const messageInput = document.querySelector("#message");

function showFormMessage(event) {
  event.preventDefault();

  const userName = nameInput.value.trim();
  const userMessage = messageInput.value.trim();

  if (userName === "" || userMessage === "") {
    formResponse.textContent = "Please enter your name and a short message.";
  } else {
    formResponse.textContent = "Thank you, " + userName + ". Your message has been received.";
    contactForm.reset();
  }
}

if (contactForm) {
  contactForm.addEventListener("submit", showFormMessage);
}