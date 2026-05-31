const glow = document.querySelector(".glow");
const mouse = document.querySelector(".mouse");

let isLeft = true;

setInterval(() => {
  if (isLeft) {
    glow.classList.remove("pulse-right");
    glow.classList.add("pulse-left");
  } else {
    glow.classList.remove("pulse-left");
    glow.classList.add("pulse-right");
  }

  mouse.style.transform = "translateY(-12px) scale(1.05)";
  setTimeout(() => {
    mouse.style.transform = "translateY(0) scale(1)";
  }, 900);

  isLeft = !isLeft;
}, 1800);

glow.classList.add("pulse-left");

const contactBtn = document.getElementById("contactBtn");
const contactModal = document.getElementById("contactModal");
const closeContact = document.getElementById("closeModal");

const getStartedBtn = document.getElementById("getStartedBtn");
const startModal = document.getElementById("startModal");
const closeStart = document.getElementById("closeStartModal");

const startForm = document.getElementById("startForm");
const successMsg = document.getElementById("successMsg");

contactBtn.addEventListener("click", () => {
  contactModal.style.display = "flex";
});

closeContact.addEventListener("click", () => {
  contactModal.style.display = "none";
});

getStartedBtn.addEventListener("click", () => {
  startModal.style.display = "flex";
  startForm.style.display = "block";
  successMsg.style.display = "none";
});

closeStart.addEventListener("click", () => {
  startModal.style.display = "none";
});

startForm.addEventListener("submit", (e) => {
  e.preventDefault();

  startForm.style.display = "none";
  successMsg.style.display = "block";
});

window.addEventListener("click", (e) => {
  if (e.target === contactModal) contactModal.style.display = "none";
  if (e.target === startModal) startModal.style.display = "none";
});