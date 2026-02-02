let noClicks = 0;

const noTexts = [
  "Are you sure? 🤨",
  "Really sure?? 😳",
  "Why not? 🥺",
  "Think again 😭",
  "C’monnn 😢",
  "Pleaseee 🥹",
  "I’m begging 😔",
  "This hurts 💔",
  "You’re breaking my heart 😞",
  "What if I say please again? 🥺",
  "I’ll be sad forever 😭",
  "Don’t do this to me 😫",
  "Still no??? 😵‍💫",
  "Last chance fr 😬",
  "Okay… I tried 😔"
];

const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const gif = document.getElementById("gif");

noBtn.addEventListener("click", () => {
  noClicks++;

  gif.style.display = "block";

  if (noClicks <= noTexts.length) {
    noBtn.textContent = noTexts[noClicks - 1];
  }

  let scale = 1 + noClicks * 0.2;
  yesBtn.style.transform = `scale(${scale})`;
});

yesBtn.addEventListener("click", () => {
  startConfetti();

  setTimeout(() => {
    document.body.innerHTML = `
      <h1>YAYYY!! 💕🎉</h1>
      <h2>Best decision ever 😘</h2>
    `;
  }, 3000);
});

function startConfetti() {
  const duration = 3 * 1000;
  const end = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 7,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: ['#ff4d6d', '#ff8fab', '#ffd6e0', '#ffffff'],
      scalar: 1.2
    });

    confetti({
      particleCount: 7,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: ['#ff4d6d', '#ff8fab', '#ffd6e0', '#ffffff'],
      scalar: 1.2
    });

    confetti({
      particleCount: 5,
      spread: 120,
      origin: { y: 0 },
      colors: ['#ffffff', '#ffe066', '#ffd6e0'],
      scalar: 0.8
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}
