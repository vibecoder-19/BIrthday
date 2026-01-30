// DOM Elements
const musicBtn = document.getElementById('musicBtn');
const bgMusic = document.getElementById('bgMusic');
const title = document.getElementById('title');
const end = document.getElementById('end');

// Music Control
let isPlaying = false;

musicBtn.addEventListener('click', () => {
  if (isPlaying) {
    bgMusic.pause();
    musicBtn.classList.remove('playing');
    musicBtn.innerHTML = '<i class="fa-solid fa-music"></i>';
  } else {
    bgMusic.play();
    musicBtn.classList.add('playing');
    musicBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
  }
  isPlaying = !isPlaying;
});

// Auto-play music on first interaction if not started
document.body.addEventListener('click', () => {
  if (!isPlaying) {
    bgMusic.play().then(() => {
      isPlaying = true;
      musicBtn.classList.add('playing');
      musicBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
    }).catch(err => console.log('Autoplay prevented', err));
  }
}, { once: true });

// Typing Effect
function typeText(el, text, speed = 50) {
  return new Promise(resolve => {
    let i = 0;
    el.innerHTML = '';
    const interval = setInterval(() => {
      el.innerHTML += text.charAt(i);
      i++;
      if (i === text.length) {
        clearInterval(interval);
        resolve();
      }
    }, speed);
  });
}

// Sequence
async function startSequence() {
  await typeText(title, "Happy Birthday, My Love 🍪🤍", 100);

  // Wait a bit
  await new Promise(r => setTimeout(r, 1000));

  await typeText(document.getElementById('line1'), "From the moment you came into my life, everything felt different…");
  await new Promise(r => setTimeout(r, 1200));

  await typeText(document.getElementById('line2'), "Your smile became my peace, your presence my comfort, and your love my strength.");
  await new Promise(r => setTimeout(r, 1200));

  await typeText(document.getElementById('line3'), "I know everything hasn’t been perfect between us for the last few days…");
  await new Promise(r => setTimeout(r, 1200));

  await typeText(document.getElementById('line4'), "But I truly believe we’ll sort everything out. Have a beautiful day ahead 💕");
  await new Promise(r => setTimeout(r, 1500));

  await typeText(end, "No matter what, my heart is with you ❤️");

  // Confetti Explosion
  triggerConfetti();
}

// Start sequence on load
window.onload = () => {
  startSequence();
  startTimer();
};

// Relationship Timer
function startTimer() {
  const startDate = new Date("January 12, 2025 23:12:00").getTime();

  setInterval(() => {
    const now = new Date().getTime();
    const distance = now - startDate;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Update DOM
    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;
  }, 1000);
}

// Confetti Effect
function triggerConfetti() {
  const duration = 3000;
  const end = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: ['#ff4d6d', '#ffb3c1', '#ffffff']
    });
    confetti({
      particleCount: 5,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: ['#ff4d6d', '#ffb3c1', '#ffffff']
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  }());
}

/* Flip cards */
document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("click", () => {
    card.classList.toggle("flipped");
  });
});

/* Fullscreen Image */
document.querySelectorAll(".card-back img").forEach(img => {
  img.addEventListener("click", e => {
    e.stopPropagation(); // prevent card flip when clicking image
    const overlay = document.createElement("div");
    overlay.className = "fullscreen-overlay";
    overlay.innerHTML = `<img src="${img.src}">`;
    overlay.onclick = () => overlay.remove();
    document.body.appendChild(overlay);
  });
});
