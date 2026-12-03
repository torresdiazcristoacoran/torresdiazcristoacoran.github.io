// Pinta las fichas del Laboratorio a partir de data/laboratorio.js
(function () {
  const data = (window.LABORATORIO || []).map((p, i) => ({ ...p, num: "EXP-" + String(i + 1).padStart(2, "0") }));
  const grid = document.getElementById("lab-grid");
  const filters = document.getElementById("lab-filters");
  const dlg = document.getElementById("lab-dialog");
  if (!grid) return;
  const esc = (t) => String(t || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const hueco = (txt) => '<span class="hueco-txt">aquí va: ' + txt + "</span>";
  const media = (p) => p.gif
    ? '<img src="' + esc(p.gif) + '" alt="' + esc(p.nombre) + '" loading="lazy">'
    : '<div class="pendiente">GIF de la prueba</div>';
  const tags = (p) => [p.motor, p.lenguaje].filter(Boolean).map((t) => '<li class="tag">' + esc(t) + "</li>").join("")
    || '<li class="tag hueco-tag">motor · lenguaje</li>';

  function card(p, i) {
    return '<button type="button" class="card glow lab-card" data-i="' + i + '">' +
      '<span class="exp">' + p.num + "</span>" +
      '<div class="lab-thumb">' + media(p) + "</div>" +
      "<h3>" + (p.nombre ? esc(p.nombre) : hueco("nombre de la prueba")) + "</h3>" +
      '<div class="lab-row"><span class="k">?</span><p>' + (p.problema ? esc(p.problema) : hueco("el problema que querías resolver")) + "</p></div>" +
      '<div class="lab-row"><span class="k ok">✓</span><p>' + (p.solucion ? esc(p.solucion) : hueco("cómo lo resolviste")) + "</p></div>" +
      '<ul class="tags">' + tags(p) + "</ul></button>";
  }

  let current = "Todos";
  function render() {
    const list = data.map((p, i) => [p, i]).filter(([p]) => current === "Todos" || p.motor === current);
    grid.innerHTML = list.map(([p, i]) => card(p, i)).join("");
    grid.querySelectorAll(".lab-card").forEach((el) => {
      el.addEventListener("click", () => open(data[+el.dataset.i]));
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", e.clientX - r.left + "px");
        el.style.setProperty("--my", e.clientY - r.top + "px");
      });
    });
  }

  const motores = ["Todos", ...new Set(data.map((p) => p.motor).filter(Boolean))];
  if (motores.length > 2) {
    filters.innerHTML = motores.map((m) => '<button type="button" aria-pressed="' + (m === current) + '">' + esc(m) + "</button>").join("");
    filters.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      current = b.textContent;
      filters.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      render();
    });
  } else {
    filters.hidden = true;
  }

  function open(p) {
    if (!dlg) return;
    document.getElementById("lab-d-num").textContent = p.num;
    document.getElementById("lab-d-media").innerHTML = media(p);
    document.getElementById("lab-d-title").innerHTML = p.nombre ? esc(p.nombre) : hueco("nombre de la prueba");
    document.getElementById("lab-d-prob").innerHTML = p.problema ? esc(p.problema) : hueco("el problema que querías resolver");
    document.getElementById("lab-d-sol").innerHTML = p.solucion ? esc(p.solucion) : hueco("cómo lo resolviste");
    document.getElementById("lab-d-det").innerHTML = p.detalle ? esc(p.detalle) : hueco("explicación algo más larga (opcional)");
    document.getElementById("lab-d-tags").innerHTML = tags(p);
    document.getElementById("lab-d-link").innerHTML = p.enlace
      ? '<a class="btn alt" href="' + esc(p.enlace) + '"' + (/^https?:/.test(p.enlace) ? ' target="_blank" rel="noopener"' : "") + ">Ver más</a>" : "";
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
  }
  const close = () => (dlg.close ? dlg.close() : dlg.removeAttribute("open"));
  document.getElementById("lab-close").addEventListener("click", close);
  dlg.addEventListener("click", (e) => { if (e.target === dlg) close(); });

  render();
})();
