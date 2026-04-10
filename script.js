const heartsContainer = document.getElementById("hearts-container");
const forgiveBtn = document.getElementById("forgiveBtn");
const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");
const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");

/* Floating Hearts Generator */
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "❤️";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 20 + 15 + "px";
  heart.style.animationDuration = Math.random() * 3 + 4 + "s";

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 7000);
}

setInterval(createHeart, 300);

/* Forgive Button Click */
forgiveBtn.addEventListener("click", () => {
  popup.classList.remove("hidden");
  heartExplosion();
});

/* Close Popup */
closePopup.addEventListener("click", () => {
  popup.classList.add("hidden");
});

/* Heart Explosion */
function heartExplosion() {
  for (let i = 0; i < 40; i++) {
    setTimeout(createHeart, i * 100);
  }
}

/* Music Toggle */
let playing = false;

musicBtn.addEventListener("click", () => {
  if (!playing) {
    bgMusic.play();
    musicBtn.textContent = "⏸ Pause Music";
    playing = true;
  } else {
    bgMusic.pause();
    musicBtn.textContent = "🎵 Play Music";
    playing = false;
  }
});