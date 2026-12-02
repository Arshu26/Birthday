// Personalize the birthday experience here.
const CONFIG = {
  birthdayName: "Arshiya Ateeque",
  // Add a local audio file at assets/birthday-music.mp3 to enable background music.
  musicFile: "assets/birthday-music.mp3"
};

const screens = [...document.querySelectorAll(".screen")];
const progressFill = document.getElementById("progressFill");
const confettiCanvas = document.getElementById("confettiCanvas");
const ctx = confettiCanvas.getContext("2d");
let confetti = [];
let animationFrame = null;
let music = null;
let musicEnabled = false;

function showScreen(id) {
  screens.forEach(screen => screen.classList.toggle("active", screen.id === id));
  const active = screens.find(screen => screen.id === id);
  const step = Number(active?.dataset.step || 0);
  progressFill.style.width = `${((step + 1) / screens.length) * 100}%`;
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (id === "birthday") burstConfetti(55);
}

document.querySelectorAll("[data-next]").forEach(button => {
  button.addEventListener("click", () => showScreen(button.dataset.next));
});

document.getElementById("blowButton").addEventListener("click", () => {
  const scene = document.getElementById("cakeScene");
  if (scene.classList.contains("blown")) return;
  scene.classList.add("blown");
  document.getElementById("cakeHint").textContent = "Your wish is on its way! 💗";
  document.getElementById("blowButton").classList.add("hidden");
  document.getElementById("cakeContinue").classList.remove("hidden");
  burstConfetti(130);
});

document.getElementById("giftButton").addEventListener("click", () => {
  const gift = document.getElementById("giftButton");
  if (gift.classList.contains("opened")) return;
  gift.classList.add("opened");
  document.getElementById("giftHint").textContent = "A little love, wrapped just for you 💕";
  document.getElementById("letterContinue").classList.remove("hidden");
  burstConfetti(95);
});

document.querySelectorAll(".flip-card").forEach(card => {
  card.addEventListener("click", () => card.classList.toggle("flipped"));
});

document.getElementById("restartButton").addEventListener("click", () => {
  document.getElementById("cakeScene").classList.remove("blown");
  document.getElementById("cakeHint").textContent = "Tap the button to blow out your candle";
  document.getElementById("blowButton").classList.remove("hidden");
  document.getElementById("cakeContinue").classList.add("hidden");
  document.getElementById("giftButton").classList.remove("opened");
  document.getElementById("giftHint").textContent = "Tap your present to open it";
  document.getElementById("letterContinue").classList.add("hidden");
  document.querySelectorAll(".flip-card").forEach(card => card.classList.remove("flipped"));
  showScreen("welcome");
});

function resizeCanvas() {
  const dpr = Math.max(1, window.devicePixelRatio || 1);
  confettiCanvas.width = window.innerWidth * dpr;
  confettiCanvas.height = window.innerHeight * dpr;
  confettiCanvas.style.width = `${window.innerWidth}px`;
  confettiCanvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function burstConfetti(count = 80) {
  const colors = ["#e995b6", "#f5c4d7", "#d77da3", "#f4d5a9", "#c8a4d4", "#ffffff"];
  for (let i = 0; i < count; i++) {
    confetti.push({
      x: window.innerWidth * (0.18 + Math.random() * 0.64),
      y: window.innerHeight * (0.2 + Math.random() * 0.25),
      vx: (Math.random() - 0.5) * 7,
      vy: Math.random() * -6 - 2,
      gravity: 0.13 + Math.random() * 0.08,
      size: 3 + Math.random() * 5,
      rotation: Math.random() * 6,
      spin: (Math.random() - 0.5) * 0.2,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 110 + Math.random() * 60
    });
  }
  if (!animationFrame) animateConfetti();
}

function animateConfetti() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  confetti = confetti.filter(p => p.life > 0 && p.y < window.innerHeight + 30);
  confetti.forEach(p => {
    p.x += p.vx; p.y += p.vy; p.vy += p.gravity; p.rotation += p.spin; p.life--;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);
    ctx.fillStyle = p.color;
    ctx.globalAlpha = Math.min(1, p.life / 25);
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 1.7);
    ctx.restore();
  });
  if (confetti.length) animationFrame = requestAnimationFrame(animateConfetti);
  else { cancelAnimationFrame(animationFrame); animationFrame = null; ctx.clearRect(0, 0, window.innerWidth, window.innerHeight); }
}

// Floating hearts in the background.
const ambient = document.getElementById("ambient");
const heartSymbols = ["♡", "♥", "✧", "✿"];
for (let i = 0; i < 14; i++) {
  const heart = document.createElement("span");
  heart.textContent = heartSymbols[i % heartSymbols.length];
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.fontSize = `${10 + Math.random() * 15}px`;
  heart.style.animationDuration = `${13 + Math.random() * 15}s`;
  heart.style.animationDelay = `${Math.random() * -25}s`;
  ambient.appendChild(heart);
}

// Optional music: place your own royalty-free MP3 at assets/birthday-music.mp3.
document.getElementById("soundToggle").addEventListener("click", async event => {
  const button = event.currentTarget;
  if (!music) {
    music = new Audio(CONFIG.musicFile);
    music.loop = true;
    music.volume = 0.35;
  }
  try {
    if (!musicEnabled) {
      await music.play();
      musicEnabled = true;
      button.innerHTML = "♫ <span>Sound on</span>";
      button.setAttribute("aria-pressed", "true");
    } else {
      music.pause();
      musicEnabled = false;
      button.innerHTML = "♫ <span>Sound off</span>";
      button.setAttribute("aria-pressed", "false");
    }
  } catch (error) {
    button.innerHTML = "♫ <span>Add music file</span>";
    console.info("Add a royalty-free MP3 at", CONFIG.musicFile);
  }
});

document.title = `A Special Day for ${CONFIG.birthdayName} 🎀`;
showScreen("welcome");
