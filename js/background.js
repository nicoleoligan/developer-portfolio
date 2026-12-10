/* Starfield: twinkling stars, slow drifting particles, occasional shooting stars. */
(function () {
  const canvas = document.getElementById("stars");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w, h, dpr, stars = [], particles = [], shooters = [];
  let nextShoot = performance.now() + 1500;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round((w * h) / 4200);
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.1 + 0.2,
      a: Math.random() * 0.7 + 0.2,
      tw: Math.random() * 0.02 + 0.004,
      ph: Math.random() * Math.PI * 2,
      depth: Math.random() * 0.6 + 0.2,
    }));
    particles = Array.from({ length: Math.round(count / 10) }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.6 + 0.6,
      vx: (Math.random() - 0.5) * 0.12,
      vy: -(Math.random() * 0.15 + 0.03),
      a: Math.random() * 0.35 + 0.1,
    }));
  }

  function spawnShooter() {
    const fromLeft = Math.random() < 0.5;
    const angle = (fromLeft ? 1 : -1) * (Math.PI / 5 + Math.random() * 0.25);
    const speed = 9 + Math.random() * 5;
    shooters.push({
      x: fromLeft ? Math.random() * w * 0.6 : w * 0.4 + Math.random() * w * 0.6,
      y: Math.random() * h * 0.45,
      vx: Math.cos(Math.abs(angle)) * speed * (fromLeft ? 1 : -1),
      vy: Math.sin(Math.abs(angle)) * speed,
      len: 120 + Math.random() * 120,
      life: 0,
      max: 60 + Math.random() * 30,
    });
  }

  let scrollY = window.scrollY;
  window.addEventListener("scroll", () => { scrollY = window.scrollY; }, { passive: true });

  function frame(t) {
    ctx.clearRect(0, 0, w, h);

    // Stars (with slight parallax on scroll)
    for (const s of stars) {
      const a = s.a * (0.55 + 0.45 * Math.sin(t * s.tw * 0.06 + s.ph));
      let y = (s.y - scrollY * s.depth * 0.08) % h;
      if (y < 0) y += h;
      ctx.beginPath();
      ctx.arc(s.x, y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${a})`;
      ctx.fill();
    }

    // Floating particles
    for (const p of particles) {
      p.x += p.vx; p.y += p.vy;
      if (p.y < -5) { p.y = h + 5; p.x = Math.random() * w; }
      if (p.x < -5) p.x = w + 5;
      if (p.x > w + 5) p.x = -5;
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3);
      g.addColorStop(0, `rgba(147,197,253,${p.a})`);
      g.addColorStop(1, "rgba(147,197,253,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * 3, 0, Math.PI * 2);
      ctx.fill();
    }

    // Shooting stars
    if (t > nextShoot) {
      spawnShooter();
      nextShoot = t + 2500 + Math.random() * 4500;
    }
    shooters = shooters.filter((s) => s.life < s.max);
    for (const s of shooters) {
      s.life++;
      s.x += s.vx; s.y += s.vy;
      const fade = Math.sin((s.life / s.max) * Math.PI);
      const mag = Math.hypot(s.vx, s.vy);
      const tx = s.x - (s.vx / mag) * s.len;
      const ty = s.y - (s.vy / mag) * s.len;
      const g = ctx.createLinearGradient(s.x, s.y, tx, ty);
      g.addColorStop(0, `rgba(255,255,255,${0.9 * fade})`);
      g.addColorStop(0.3, `rgba(147,197,253,${0.45 * fade})`);
      g.addColorStop(1, "rgba(147,197,253,0)");
      ctx.strokeStyle = g;
      ctx.lineWidth = 1.4;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(tx, ty);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(s.x, s.y, 1.6, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${fade})`;
      ctx.fill();
    }

    if (!reduce) requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener("resize", resize);
  requestAnimationFrame(frame);
})();

