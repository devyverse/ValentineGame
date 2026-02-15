let score = 0;
let timeLeft = 20;
let timer = null;
let gameRunning = false;

const game = document.getElementById("game");
const scoreEl = document.getElementById("score");
const timeEl = document.getElementById("time");
const finalMessage = document.getElementById("finalMessage");

function randomPosition() {
  const rect = game.getBoundingClientRect();
  const size = 60;
  return {
    x: Math.random() * (rect.width - size),
    y: Math.random() * (rect.height - size)
  };
}

function createHeart() {
  if (!gameRunning) return;

  const heart = document.createElement("div");
  heart.classList.add("heart");

  const { x, y } = randomPosition();
  heart.style.left = x + "px";
  heart.style.top = y + "px";

  heart.addEventListener("click", () => {
    score++;
    scoreEl.textContent = score;
    heart.remove();
  });

  game.appendChild(heart);

  setTimeout(() => heart.remove(), 2000);
}

function startGame() {
  if (gameRunning) return;

  gameRunning = true;
  score = 0;
  timeLeft = 20;

  scoreEl.textContent = score;
  timeEl.textContent = timeLeft;
  finalMessage.textContent = "";

  timer = setInterval(() => {
    timeLeft--;
    timeEl.textContent = timeLeft;

    if (timeLeft <= 0) endGame();
  }, 1000);

  setInterval(createHeart, 600);
}

function endGame() {
  gameRunning = false;
  clearInterval(timer);

  finalMessage.innerHTML = `
    Tu as marqué <strong>${score}</strong> points 💘<br>
    Maintenant… veux-tu être ma Valentine ?
  `;
}

document.getElementById("startBtn").addEventListener("click", startGame);

