const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

const COLORS = ['#e94560', '#0f3460', '#53d8fb', '#f5a623', '#7ed321'];

let balls = [];
let animId = null;
let running = false;

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function createBall() {
  const r = randomBetween(12, 28);
  return {
    x: randomBetween(r, canvas.width - r),
    y: randomBetween(r, canvas.height - r),
    vx: randomBetween(-4, 4) || 2,
    vy: randomBetween(-4, 4) || 2,
    r,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
  };
}

function init() {
  balls = Array.from({ length: 5 }, createBall);
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const b of balls) {
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.fillStyle = b.color;
    ctx.fill();
  }
}

function update() {
  for (const b of balls) {
    b.x += b.vx;
    b.y += b.vy;
    if (b.x - b.r < 0 || b.x + b.r > canvas.width) b.vx *= -1;
    if (b.y - b.r < 0 || b.y + b.r > canvas.height) b.vy *= -1;
  }
}

function loop() {
  update();
  draw();
  animId = requestAnimationFrame(loop);
}

document.getElementById('startBtn').addEventListener('click', () => {
  if (running) {
    cancelAnimationFrame(animId);
    running = false;
    document.getElementById('startBtn').textContent = 'Start';
  } else {
    running = true;
    document.getElementById('startBtn').textContent = 'Pause';
    loop();
  }
});

document.getElementById('resetBtn').addEventListener('click', () => {
  cancelAnimationFrame(animId);
  running = false;
  document.getElementById('startBtn').textContent = 'Start';
  init();
  draw();
});

init();
draw();
