const nameToType = "CLARA"; 
const typingTextElement = document.getElementById("typing-text");

let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentText = nameToType;

  if (isDeleting) {
    typingTextElement.textContent = currentText.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typingTextElement.textContent = currentText.substring(0, charIndex + 1);
    charIndex++;
  }

  let typingSpeed = isDeleting ? 80 : 150;

  if (!isDeleting && charIndex === currentText.length) {
    typingSpeed = 2500; 
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    typingSpeed = 500; 
  }

  setTimeout(typeEffect, typingSpeed);
}

document.addEventListener("DOMContentLoaded", () => {
  typeEffect();
});

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("senderName").value;
  const message = document.getElementById("senderMessage").value;
  const myEmail = "clara282807@gmail.com"; 
  const subject = encodeURIComponent(`Pesan Portofolio dari ${name}`);
  const body = encodeURIComponent(`Halo, nama saya ${name}.\n\n${message}`);

  window.location.href = `mailto:${myEmail}?subject=${subject}&body=${body}`;
});