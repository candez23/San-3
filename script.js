const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const response = document.getElementById("response");
const heartsContainer = document.querySelector(".hearts");
const container = document.querySelector(".container");
const rose = document.querySelector(".rose");
const memoriesContainer = document.querySelector(".memories");

const HEART_INTERVAL = 400;
const SPARKLE_INTERVAL = 500;
const PETAL_INTERVAL = 600;
const MEMORY_INTERVAL = 800;

const flowers = ["🌸", "🌹", "🌺"];

const memoryImages = [
  "images/foto1.jpeg",
  "images/foto2.jpeg",
  "images/foto3.jpeg",
  "images/foto4.jpeg",
  "images/foto5.jpeg",
  "images/foto6.jpeg",
  "images/foto7.jpeg",
  "images/foto8.jpeg",
  "images/foto9.jpeg",
  "images/foto10.jpeg",
  "images/foto11.jpeg",
  "images/foto12.jpeg",
  "images/foto13.jpeg",
  "images/foto14.jpeg",
  "images/foto15.jpeg",
  "images/foto16.jpeg",
  "images/foto17.jpeg",
  "images/foto18.jpeg",
  "images/foto19.jpeg",
  "images/foto20.jpeg",
  "images/foto21.jpeg",
  "images/foto22.jpeg",
  "images/foto23.jpeg",
  "images/foto24.jpeg",
  "images/foto25.jpeg",
  "images/foto26.jpeg",
  "images/foto27.jpeg",
  "images/foto28.jpeg",
  "images/foto29.jpeg",
  "images/foto30.jpeg",
  "images/foto31.jpeg",

];

function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.textContent = "💖";
  heart.style.left = `${Math.random() * 100}vw`;
  heart.style.fontSize = `${16 + Math.random() * 30}px`;
  heart.style.animationDuration = `${5 + Math.random() * 5}s`;
  heartsContainer.appendChild(heart);
  setTimeout(() => heart.remove(), 10000);
}

setInterval(createHeart, HEART_INTERVAL);

function createSparkle() {
  const sparkle = document.createElement("div");
  sparkle.className = "sparkle";
  sparkle.style.top = `${Math.random() * 100}%`;
  sparkle.style.left = `${Math.random() * 100}%`;
  container.appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 3000);
}

setInterval(createSparkle, SPARKLE_INTERVAL);

function createPetal() {
  const petal = document.createElement("div");
  petal.className = "petal";
  petal.textContent = flowers[Math.floor(Math.random() * flowers.length)];
  petal.style.left = `${Math.random() * 100}vw`;
  petal.style.fontSize = `${18 + Math.random() * 20}px`;
  petal.style.animationDuration = `${6 + Math.random() * 6}s`;
  document.body.appendChild(petal);
  setTimeout(() => petal.remove(), 12000);
}

setInterval(createPetal, PETAL_INTERVAL);

function explode(x, y) {
  for (let i = 0; i < 25; i++) {
    const particle = document.createElement("div");
    particle.className = "particle";
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;
    particle.style.setProperty("--x", `${Math.random() * 200 - 100}px`);
    particle.style.setProperty("--y", `${Math.random() * 200 - 100}px`);
    document.body.appendChild(particle);
    setTimeout(() => particle.remove(), 1500);
  }
}

function createMemory() {
  const img = document.createElement("img");
  img.className = "memory";
  img.src = memoryImages[Math.floor(Math.random() * memoryImages.length)];
  img.style.left = `${Math.random() * 100}vw`;
  img.style.animationDuration = `${10 + Math.random() * 6}s`;
  memoriesContainer.appendChild(img);
  setTimeout(() => img.remove(), 16000);
}

let memoryIntervalStarted = false;

yesBtn.addEventListener("click", (event) => {
  response.classList.remove("hidden");
  yesBtn.style.display = "none";
  noBtn.style.display = "none";

  if (rose) {
    rose.classList.add("filled");
  }

  explode(event.clientX, event.clientY);

  if (!memoryIntervalStarted) {
    setInterval(createMemory, MEMORY_INTERVAL);
    memoryIntervalStarted = true;
  }
});

noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});