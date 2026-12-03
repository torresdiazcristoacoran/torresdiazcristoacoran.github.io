// Fondo espacial en pixel art (versión C): estrellas, nebulosa suave arriba a la izquierda,
// planeta lejano abajo a la derecha, y de vez en cuando una estrella fugaz o una nave que cruza.
// Todo apagado y en las esquinas, para que no compita con el contenido.
// La nebulosa y el planeta se pintan en una rejilla de PX píxeles (pixel art) y se amplían.
// Las estrellas, la estrella fugaz y la nave se dibujan a la resolución real de la pantalla:
// siguen siendo cuadrados de PX×PX, pero se mueven de 1 en 1 píxel de pantalla (movimiento fluido).
// La velocidad depende del tiempo, no de los fotogramas: es igual en un monitor de 60 Hz que de 144 Hz.
(function () {
  const c = document.getElementById("stars");
  if (!c) return;
  const ctx = c.getContext("2d");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PX = 3;                       // cada píxel del fondo = 3 píxeles de pantalla
  let W = 0, H = 0, stars = [], neb = [], bg = null, front = null;
  const starCols = ["#ece9ff", "#47e3ff", "#ffd166", "#ff5468"];

  function rnd(a, b) { return a + Math.random() * (b - a); }
  // Cuadrado de w×h píxeles de rejilla en una posición con decimales (se redondea a píxel de pantalla)
  function dot(x, y, w, h) { ctx.fillRect(Math.round(x * PX), Math.round(y * PX), (w || 1) * PX, (h || 1) * PX); }

  // Capas fijas: se dibujan una vez y se reutilizan.
  // bg = nebulosa (detrás de las estrellas); front = planeta y anillo (delante de las estrellas)
  function paintStatic() {
    bg = document.createElement("canvas");
    bg.width = W; bg.height = H;
    front = document.createElement("canvas");
    front.width = W; front.height = H;
    let b = bg.getContext("2d");
    const s = Math.min(W, H);

    // Nebulosa: manchas con tramado (dithering), rojo y morado muy oscuros
    neb = [];
    for (let i = 0; i < 6; i++) {
      neb.push({ x: rnd(0, W * 0.35), y: rnd(0, H * 0.35), r: rnd(s * 0.12, s * 0.24), col: i % 2 ? "#4a1229" : "#271d58" });
    }
    for (const n of neb) {
      for (let y = Math.max(0, n.y - n.r | 0); y < Math.min(H, n.y + n.r); y++) {
        for (let x = Math.max(0, n.x - n.r | 0); x < Math.min(W, n.x + n.r); x++) {
          const d = Math.hypot(x - n.x, y - n.y) / n.r;
          if (d >= 1) continue;
          const step = d < 0.4 ? 2 : d < 0.7 ? 3 : 5;
          if ((x + y * 3) % step === 0) {
            b.globalAlpha = (1 - d) * 0.5;
            b.fillStyle = n.col;
            b.fillRect(x, y, 1, 1);
          }
        }
      }
    }

    // Planeta lejano, medio fuera de la pantalla (en la capa de delante)
    b.globalAlpha = 1;
    b = front.getContext("2d");
    const r = Math.round(s * 0.26);
    const cx = W - Math.round(r * 0.25), cy = H - Math.round(r * 0.15);
    b.globalAlpha = 0.6;
    for (let y = cy - r; y < Math.min(H, cy + r); y++) {
      for (let x = cx - r; x < Math.min(W, cx + r); x++) {
        const dx = x - cx, dy = y - cy;
        if (dx * dx + dy * dy >= r * r) continue;
        const sh = (dx + dy) / r;
        let col = "#1d1940";
        if (sh > 0.35) col = (x + y) % 2 ? "#15122f" : "#1d1940";
        if (sh > 0.7) col = "#110e26";
        if (sh < -0.6) col = (x + y) % 2 ? "#2a2560" : "#1d1940";
        if (Math.abs(dy + dx * 0.25 + r * 0.15) < 1.2 && sh < 0.5) col = "#3a1a3a";
        // Primero el color del fondo, opaco, para tapar las estrellas; encima, el planeta como antes
        b.globalAlpha = 1;
        b.fillStyle = "#0b0918";
        b.fillRect(x, y, 1, 1);
        b.globalAlpha = 0.6;
        b.fillStyle = col;
        b.fillRect(x, y, 1, 1);
      }
    }
    // Anillo
    b.fillStyle = "#3a3373";
    b.globalAlpha = 0.3;
    for (let t = 0; t < Math.PI * 2; t += 0.004) {
      const px = cx + Math.cos(t) * r * 1.55, py = cy + Math.sin(t) * r * 0.25 - Math.cos(t) * r * 0.2;
      const behind = Math.sin(t) < 0 && Math.hypot(px - cx, py - cy) < r;
      if (!behind) b.fillRect(px | 0, py | 0, 1, 1);
    }
    b.globalAlpha = 1;
  }

  function resize() {
    W = Math.ceil(window.innerWidth / PX);
    H = Math.ceil(window.innerHeight / PX);
    // El lienzo va a resolución de pantalla; la rejilla de pixel art sigue siendo W×H
    c.width = W * PX; c.height = H * PX;
    c.style.imageRendering = "pixelated";
    ctx.imageSmoothingEnabled = false;
    const n = Math.floor((W * H) / 230);
    stars = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.floor(Math.random() * H),
      v: 0.02 + Math.random() * 0.06, t: Math.random() * Math.PI * 2,
      col: Math.random() < 0.85 ? starCols[0] : starCols[1 + Math.floor(Math.random() * 3)],
    }));
    paintStatic();
  }

  // Eventos de vez en cuando
  let shooting = null, ship = null;
  let nextShoot = performance.now() + rnd(4000, 9000);
  let nextShip = performance.now() + rnd(12000, 20000);

  function drawShooting(now, k60) {
    if (!shooting && now > nextShoot) {
      shooting = { x: rnd(W * 0.1, W * 0.6), y: rnd(0, H * 0.3), p: 0 };
    }
    if (!shooting) return;
    shooting.p += 0.018 * k60;
    const p = Math.min(shooting.p, 1);
    const sx = shooting.x + p * W * 0.35, sy = shooting.y + p * W * 0.12;
    for (let k = 0; k < 16; k++) {
      ctx.globalAlpha = (1 - k / 16) * (1 - p) * 0.9;
      ctx.fillStyle = k < 2 ? "#ffffff" : "#ffd166";
      dot(sx - k * 2.4, sy - k * 0.8);
    }
    ctx.globalAlpha = 1;
    if (shooting.p >= 1) { shooting = null; nextShoot = now + rnd(12000, 22000); }
  }

  function drawShip(now, k60) {
    if (!ship && now > nextShip) {
      const ltr = Math.random() < 0.5;
      ship = { x: ltr ? -8 : W + 8, y: rnd(H * 0.45, H * 0.8), dir: ltr ? 1 : -1, t: 0 };
    }
    if (!ship) return;
    ship.t += k60;
    ship.x += 0.35 * ship.dir * k60;
    const x = ship.x, y = ship.y + Math.sin(ship.t / 40) * 2;
    ctx.globalAlpha = 0.8;
    ctx.fillStyle = "#6a62b0"; dot(x, y, 5, 2); dot(x + 1, y - 1, 2, 1);
    ctx.fillStyle = "#47e3ff"; dot(ship.dir > 0 ? x + 4 : x, y);
    ctx.fillStyle = "#ff5468"; ctx.globalAlpha = 0.5 + 0.4 * Math.sin(ship.t / 4);
    dot(ship.dir > 0 ? x - 2 : x + 5, y, 2, 1);
    ctx.globalAlpha = 1;
    if (ship.x < -12 || ship.x > W + 12) { ship = null; nextShip = now + rnd(25000, 45000); }
  }

  let last = performance.now();
  function draw(now) {
    // k60 = cuántos fotogramas de 60 Hz han pasado (1 a 60 Hz, ~0,42 a 144 Hz); con tope por si la pestaña estuvo en pausa
    const k60 = Math.min((now - last) / (1000 / 60), 4);
    last = now;
    ctx.clearRect(0, 0, c.width, c.height);
    if (bg) ctx.drawImage(bg, 0, 0, W * PX, H * PX);
    for (const st of stars) {
      st.t += 0.03 * k60;
      if (!reduce) { st.x -= st.v * k60; if (st.x < -1) st.x = W; }
      ctx.globalAlpha = 0.4 + 0.35 * Math.sin(st.t);
      ctx.fillStyle = st.col;
      dot(st.x, st.y);
    }
    ctx.globalAlpha = 1;
    if (front) ctx.drawImage(front, 0, 0, W * PX, H * PX);
    if (!reduce) {
      drawShooting(now, k60);
      drawShip(now, k60);
      requestAnimationFrame(draw);
    }
  }

  let rt = null;
  window.addEventListener("resize", () => {
    clearTimeout(rt);
    rt = setTimeout(() => { resize(); if (reduce) draw(performance.now()); }, 150);
  });
  resize();
  draw(performance.now());
})();
