const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

/* NO button runs away */
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * (window.innerWidth - 100);
  const y = Math.random() * (window.innerHeight - 100);
  noBtn.style.position = "absolute";
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
});

/* Heart Cursor */
document.addEventListener("mousemove", (e) => {
  const heart = document.createElement("div");
  heart.className = "heart-cursor";
  heart.innerText = "💖";
  heart.style.left = e.pageX + "px";
  heart.style.top = e.pageY + "px";
  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 1000);
});

/* Confetti */
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let confetti = [];

function createConfetti() {
  for (let i = 0; i < 300; i++) {
    confetti.push({
      x: canvas.width / 2,
      y: canvas.height / 2,
      r: Math.random() * 6 + 4,
      dx: (Math.random() - 0.5) * 10,
      dy: (Math.random() - 0.5) * 10,
      color: `hsl(${Math.random() * 360},100%,70%)`
    });
  }
}

function drawConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  confetti.forEach(c => {
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    ctx.fillStyle = c.color;
    ctx.fill();
    c.x += c.dx;
    c.y += c.dy;
    c.dy += 0.05;
  });
  if (confetti.length) requestAnimationFrame(drawConfetti);
}

/* YES Click */
yesBtn.addEventListener("click", () => {
  createConfetti();
  drawConfetti();

  setTimeout(() => {
    document.body.innerHTML = `
      <div style="
        height:100vh;
        display:flex;
        flex-direction:column;
        justify-content:center;
        align-items:center;
        background:linear-gradient(135deg,#ff758c,#ff7eb3);
        color:white;
        font-family:cursive;
        text-align:center;
      ">
        <h1>YAYYY 💖💖💖</h1>
        <h2>You just made me the happiest 😭</h2>
        <img src="gif2.gif" style="width:300px;">
      </div>
    `;
  }, 2000);
});