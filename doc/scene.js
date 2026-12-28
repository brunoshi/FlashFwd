// Paisagem animada usada na demonstração. t = segundos de "vídeo".
function drawScene(ctx, w, h, t) {
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#23314f');
  sky.addColorStop(0.6, '#c8606a');
  sky.addColorStop(1, '#f6b26b');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = '#ffe3ae';
  ctx.beginPath();
  ctx.arc(w * 0.68, h * 0.46, h * 0.12, 0, Math.PI * 2);
  ctx.fill();

  const hills = [
    ['#7d4660', 0.62, 0.09, 0.03],
    ['#4c3350', 0.73, 0.08, 0.08],
    ['#261f38', 0.86, 0.05, 0.2],
  ];
  for (const [color, base, height, speed] of hills) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (let x = 0; x <= w + 8; x += 8) {
      const p = x / w + t * speed;
      const y = Math.sin(p * 7) * 0.6 + Math.sin(p * 17 + 2) * 0.4;
      ctx.lineTo(x, h * (base - y * height));
    }
    ctx.lineTo(w, h);
    ctx.fill();
  }

  // Postes elétricos em primeiro plano: tornam a velocidade evidente.
  const gap = w * 0.3;
  for (let x = -((t * w * 0.35) % gap); x < w + gap; x += gap) drawPole(ctx, x, h, gap);
}

function drawPole(ctx, x, h, gap) {
  ctx.fillStyle = '#120f1c';
  ctx.strokeStyle = '#120f1c';
  ctx.lineWidth = h * 0.003;
  ctx.fillRect(x - h * 0.006, h * 0.4, h * 0.012, h * 0.6);
  for (const [y, half] of [[0.43, 0.07], [0.48, 0.05]]) {
    ctx.fillRect(x - h * half, h * y, h * half * 2, h * 0.009);
    for (const side of [-1, 1]) {
      const wireX = x + side * h * half * 0.9;
      ctx.fillRect(wireX - h * 0.004, h * (y - 0.014), h * 0.008, h * 0.014);
      ctx.beginPath();
      ctx.moveTo(wireX, h * (y - 0.012));
      ctx.quadraticCurveTo(wireX + gap / 2, h * (y + 0.07), wireX + gap, h * (y - 0.012));
      ctx.stroke();
    }
  }
}
