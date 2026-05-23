const WHATSAPP_NUMBER = "905338333018";

const whatsappButtons = document.querySelectorAll(".whatsapp-btn");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

whatsappButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const message =
      button.dataset.message ||
      "Merhaba, emlak danışmanlığı hakkında bilgi almak istiyorum.";

    const encodedMessage = encodeURIComponent(message);

    window.open(
      `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodedMessage}`,
      "_blank"
    );
  });
});

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
    });
  });
}