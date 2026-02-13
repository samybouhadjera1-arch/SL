const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const question = document.getElementById("question");
const main = document.getElementById("main");
const success = document.getElementById("success");
const heartsContainer = document.querySelector(".hearts");

let noClicks = 0;

const messages = [
  "Are you sure? 😢",
  "Really sure?? 😭",
  "Try again 😂",
  "Last chance! 😏"
];

noBtn.addEventListener("click", () => {
  noClicks++;

  if (noClicks < messages.length) {
    question.innerText = messages[noClicks];
  }

  // تكبير زر Yes
  let yesSize = 1 + noClicks * 0.3;
  yesBtn.style.transform = `scale(${yesSize})`;

  // تصغير زر No
  let noSize = 1 - noClicks * 0.1;
  noBtn.style.transform = `scale(${noSize})`;
});

yesBtn.addEventListener("click", () => {
  main.classList.add("hidden");
  success.classList.remove("hidden");
});

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerText = "❤️";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.bottom = "-20px";
  heart.style.animationDuration = (Math.random() * 3 + 2) + "s";

  heartsContainer.appendChild(heart);
  setTimeout(() => heart.remove(), 4000);
}

setInterval(createHeart, 300);
function moveNoButton() {
  const x = Math.random() * 300 - 150;
  const y = Math.random() * 200 - 100;

  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}
noBtn.addEventListener("mouseover", () => {
  moveNoButton();
});
noBtn.addEventListener("click", () => {
  noClicks++;

  if (noClicks < messages.length) {
    question.innerText = messages[noClicks];
  }

  moveNoButton();

  // تكبير Yes 😎
  let yesSize = 1 + noClicks * 0.3;
  yesBtn.style.transform = `scale(${yesSize})`;
});
