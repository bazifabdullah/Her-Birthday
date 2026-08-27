// ============================================================
// EDIT ME — your reasons. Keep them short on the front (a word
// or phrase) and a fuller line on the back.
// ============================================================
const REASONS = [
  { front: "Your love for me", back: "How safe, cherished, and deeply loved you make me feel each and every day." },
  { front: "Your Smile", back: "the one thing that instantly resets my entire mood and brightens up my whole day." },
  { front: "Your Patience", back: "How you always forgive me for my dumb mistakes and always make it right." },
  { front: "Your Eyes", back: "How expressive and gorgeous they are, I fell in love all over again everytime I see into them." },
  { front: "Your Beauty", back: "You're ffortlessly stunning in every single way, the prettiest girl in the world." },
  { front: "The way you think", back: "How deeply thoughtful, mature, and caring your mind is about every single little thing." },
  { front: "Your little jokes", back: "Your random, hilarious humor that always catches me off guard and makes me laugh endlessly." },
  { front: "Our Ehmmmm Side", back: "You know what i mean, right? ;)" },
];

// ============================================================
// SCROLL REVEAL
// ============================================================
const revealEls = document.querySelectorAll(".reveal, [data-node]");
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
    }
  });
}, { threshold: 0.2, rootMargin: "0px 0px -8% 0px" });

revealEls.forEach((el) => revealObserver.observe(el));

// ============================================================
// THREAD PROGRESS LINE — grows with scroll, shifts sage -> rose
// once the reader passes the "Feb 17, 2024" chapter
// ============================================================
const threadFg = document.querySelector(".thread-fg");
const turnChapter = document.getElementById("chapter-2");

function updateThread() {
  const doc = document.documentElement;
  const scrollTop = window.scrollY;
  const scrollable = doc.scrollHeight - window.innerHeight;
  const pct = Math.min(1, Math.max(0, scrollTop / scrollable));

  const LEN = 3000;
  threadFg.style.strokeDashoffset = String(LEN * (1 - pct));

  if (turnChapter) {
    const turnTop = turnChapter.offsetTop - window.innerHeight * 0.5;
    threadFg.classList.toggle("in-love-era", scrollTop > turnTop);
  }
}
document.addEventListener("scroll", updateThread, { passive: true });
window.addEventListener("resize", updateThread);
updateThread();

// ============================================================
// REASONS — build flip cards
// ============================================================
const reasonsGrid = document.getElementById("reasons-grid");
REASONS.forEach((r) => {
  const card = document.createElement("div");
  card.className = "reason-card reveal";
  card.innerHTML = `
    <div class="reason-card-inner">
      <div class="reason-face reason-front">${r.front}</div>
      <div class="reason-face reason-back">${r.back}</div>
    </div>
  `;
  card.addEventListener("click", () => card.classList.toggle("is-flipped"));
  reasonsGrid.appendChild(card);
  revealObserver.observe(card);
});

// ============================================================
// ENVELOPE
// ============================================================
const envelope = document.getElementById("envelope");
envelope.addEventListener("click", () => {
  envelope.classList.toggle("is-open");
});
