// Interfaz: sonidos 8-bit, brillo que sigue al ratón, aparición al hacer scroll y transición entre páginas
(function () {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  };

  // ---------- Sonido (WebAudio, sin archivos) ----------
  let ctx = null;
  let sfxOn = store.get("sfx") !== "off";
  function tone(freqs, dur = 0.06, type = "square", vol = 0.04) {
    if (!sfxOn) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      let t = ctx.currentTime;
      freqs.forEach((f) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = type; o.frequency.value = f;
        g.gain.setValueAtTime(vol, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g); g.connect(ctx.destination);
        o.start(t); o.stop(t + dur);
        t += dur * 0.9;
      });
    } catch (e) {}
  }
  const sfx = {
    move: () => tone([880], 0.03, "square", 0.02),
    select: () => tone([523, 784], 0.06),
  };
  const sfxBtn = document.getElementById("sfx-toggle");
  function paintSfx() {
    if (!sfxBtn) return;
    sfxBtn.textContent = sfxOn ? "♪ SFX ON" : "♪ SFX OFF";
    sfxBtn.setAttribute("aria-pressed", String(sfxOn));
  }
  if (sfxBtn) {
    paintSfx();
    sfxBtn.addEventListener("click", () => { sfxOn = !sfxOn; store.set("sfx", sfxOn ? "on" : "off"); paintSfx(); sfx.select(); });
  }
  document.querySelectorAll(".btn, .hud nav a, .card[href], .cart[href]").forEach((el) => {
    el.addEventListener("mouseenter", sfx.move);
  });

  // ---------- Brillo que sigue al ratón en las tarjetas ----------
  document.querySelectorAll(".glow").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", (e.clientX - r.left) + "px");
      el.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });

  // ---------- Aparición al hacer scroll ----------
  const targets = document.querySelectorAll("main > section, .bento > *, .log > *, .cartridges > *, .grid-2 > *");
  if (!reduce && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0, rootMargin: "0px 0px -8% 0px" });
    targets.forEach((el, i) => {
      el.classList.add("reveal");
      el.style.transitionDelay = (i % 4) * 70 + "ms";
      io.observe(el);
    });
  }

  // ---------- Transición al cambiar de página ----------
  const wipe = document.createElement("div");
  wipe.className = "wipe";
  wipe.setAttribute("aria-hidden", "true");
  wipe.innerHTML = '<span class="wipe-text">CARGANDO NIVEL…</span>';
  document.body.appendChild(wipe);
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a) return;
    const href = a.getAttribute("href");
    if (!href || href.startsWith("#") || /^[a-z]+:/i.test(href) || a.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    sfx.select();
    if (reduce) { location.href = href; return; }
    wipe.classList.add("on");
    setTimeout(() => { location.href = href; }, 320);
  });
  window.addEventListener("pageshow", () => wipe.classList.remove("on"));
})();
