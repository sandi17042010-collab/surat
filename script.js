const env = document.getElementById("env");
const btn = document.getElementById("open");

btn.onclick = () => {
  env.classList.add("open");
  btn.style.display = "none";
  setTimeout(type, 1400);
};

const text = document.getElementById("text");
const msg = [
  "Thank you for being here.",
  "You make ordinary days feel",
  "Like tiny celebrations.",
  "Never forget how loved you are."
].join(" ");

let i = 0;
function type() {
  text.textContent = msg.slice(0, ++i);
  if (i < msg.length) setTimeout(type, 55);
}

const to = new URLSearchParams(location.search).get("to");

if (to) {
  document.getElementById("to").textContent = "A letter for you " + to;
}

function petal() {
  const p = document.createElement("div");
  const r = Math.random();
  p.className = "petal";
  p.textContent = "\u2665";
  p.style.left = r * 100 + "vw";
  p.style.fontSize = 14 + r * 4 + "px";
  p.style.animationDuration = 4 + r * 4 + "s";
  document.body.append(p);
  setTimeout(() => p.remove(), 8000);
}
setInterval(petal, 350);

const music = document.getElementById("bgMusic");
const audioToggle = document.getElementById("audioToggle");

function updateAudioLabel() {
  if (!music || !audioToggle) return;
  audioToggle.textContent = music.muted ? "♪ Unmute" : "♪ Mute";
}

// Jalankan di dalam event klik tombol buka amplop (#open)
btn.onclick = () => {
  env.classList.add("open");
  btn.style.display = "none";
  setTimeout(type, 1400);

  if (music) {
    music.muted = false;
    music.volume = 0.5;
    music.play()
      .then(updateAudioLabel)
      .catch((err) => {
        console.error("Gagal memutar audio:", err);
        updateAudioLabel();
      });
  }
};

if (audioToggle && music) {
  updateAudioLabel();
  audioToggle.addEventListener("click", () => {
    music.muted = !music.muted;
    if (!music.muted && music.paused) {
      music.play().catch(() => {});
    }
    updateAudioLabel();
  });
}