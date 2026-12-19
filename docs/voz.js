/* Lector en voz alta (usa la voz del propio celular o computadora, gratis y sin internet).
   Lee en orden todos los elementos marcados con data-voz dentro de la vista actual. */
window.Voz = (function () {
  "use strict";
  const sintesis = window.speechSynthesis;
  const VELOCIDADES = [0.75, 1, 1.25, 1.5, 1.75];
  const PREF = ["es-mx", "es-us", "es-co", "es-419", "es-ar", "es-cl", "es-pe", "es-es"];

  let segs = [], i = 0, j = 0, activo = false, pausado = false, raiz = null, u = null, fallos = 0;
  let velocidad = parseFloat(localStorage.getItem("despertar.voz.vel")) || 1;
  let vozNombre = localStorage.getItem("despertar.voz.nombre") || "";
  let barra = null;

  // ---------- texto ----------
  function limpiar(t) {
    return t
      .replace(/\p{Extended_Pictographic}|\uFE0F|\u200D/gu, " ")
      .replace(/(\d)\s*-\s*(?=\d)/g, "$1, ")         // 4-4-4-4 -> 4, 4, 4, 4
      .replace(/[«»“”"*•→←—–]+/g, " ")
      .replace(/\s*\/\/\s*/g, ". ")
      .replace(/\s+/g, " ")
      .trim();
  }
  function trocear(t, max = 220) {
    const frases = t.match(/[^.!?…:;\n]+[.!?…:;\n]*/g) || [t];
    const out = [];
    let actual = "";
    for (let f of frases) {
      f = f.trim();
      if (!f) continue;
      while (f.length > max) { // frase muy larga: cortar por comas o espacios
        let k = f.lastIndexOf(", ", max); if (k < max * 0.4) k = f.lastIndexOf(" ", max); if (k < 1) k = max;
        if (actual) { out.push(actual); actual = ""; }
        out.push(f.slice(0, k + 1).trim()); f = f.slice(k + 1).trim();
      }
      if ((actual + " " + f).length > max) { if (actual) out.push(actual); actual = f; }
      else actual = actual ? actual + " " + f : f;
    }
    if (actual) out.push(actual);
    return out;
  }
  function recolectar(r) {
    return [...r.querySelectorAll("[data-voz]")].map((el) => {
      const pre = el.dataset.pre ? el.dataset.pre + ". " : "";
      const txt = limpiar(pre + el.textContent);
      return { el, partes: txt ? trocear(txt) : [] };
    }).filter((s) => s.partes.length);
  }

  // ---------- voces ----------
  function voces() {
    const vs = (sintesis?.getVoices() || []).filter((v) => /^es/i.test(v.lang));
    const puntaje = (v) => {
      const l = v.lang.toLowerCase().replace("_", "-");
      let p = PREF.indexOf(l); p = p < 0 ? 20 : p;
      if (/natural|online|neural|premium|enhanced/i.test(v.name)) p -= 30;
      if (/google/i.test(v.name)) p -= 10;
      return p;
    };
    return vs.sort((a, b) => puntaje(a) - puntaje(b));
  }
  const vozActual = () => { const vs = voces(); return vs.find((v) => v.name === vozNombre) || vs[0] || null; };

  // ---------- reproducción ----------
  function marcar() {
    raiz?.querySelectorAll(".leyendo").forEach((x) => x.classList.remove("leyendo"));
    const s = segs[i]; if (!s) return;
    const caja = s.el.closest("li, .bloque, .decreto, .caja.tarea, .idea, h1, .bloque-tit") || s.el;
    caja.classList.add("leyendo");
    const r = caja.getBoundingClientRect();
    if (r.top < 80 || r.bottom > innerHeight - 160) caja.scrollIntoView({ block: "center", behavior: "smooth" });
  }
  function hablar() {
    if (!activo || pausado) return;
    const s = segs[i];
    if (!s) { terminar(); return; }
    if (j === 0) marcar();
    pintar();
    u = new SpeechSynthesisUtterance(s.partes[j]);
    const v = vozActual();
    if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "es-ES";
    u.rate = velocidad;
    const mio = u, t0 = Date.now();
    u.onend = () => {
      if (u !== mio || !activo || pausado) return;
      // Si termina al instante varias veces seguidas, el dispositivo no está produciendo voz.
      fallos = Date.now() - t0 < 150 && mio.text.length > 20 ? fallos + 1 : 0;
      if (fallos >= 3) { sinVoz(); return; }
      avanzar();
    };
    u.onerror = (ev) => {
      if (u !== mio || ev.error === "interrupted" || ev.error === "canceled") return;
      if (ev.error === "not-allowed" || ev.error === "synthesis-unavailable" || ev.error === "voice-unavailable") { sinVoz(); return; }
      avanzar();
    };
    sintesis.speak(u);
  }
  function avanzar() {
    j++;
    if (j >= segs[i].partes.length) { i++; j = 0; }
    hablar();
  }
  function saltarA(k) {
    i = Math.max(0, Math.min(segs.length - 1, k)); j = 0; pausado = false;
    u = null; sintesis.cancel(); hablar();
  }
  function terminar() {
    detener();
  }
  function sinVoz() {
    detener();
    alert("Tu navegador no está reproduciendo la voz. Revisa que el volumen esté activo y que el celular no esté en silencio, o prueba con Chrome, Edge o Safari.");
  }

  // ---------- interfaz ----------
  function crearBarra() {
    if (barra) return;
    barra = document.createElement("div");
    barra.className = "voz-barra";
    barra.setAttribute("role", "region");
    barra.setAttribute("aria-label", "Lector de voz");
    barra.innerHTML = `
      <div class="voz-info"><span class="voz-onda" aria-hidden="true"><i></i><i></i><i></i></span><span class="voz-txt">Leyendo…</span></div>
      <div class="voz-ctrl">
        <button type="button" data-v="ant" aria-label="Párrafo anterior">⏮</button>
        <button type="button" data-v="play" class="voz-play" aria-label="Pausar">⏸</button>
        <button type="button" data-v="sig" aria-label="Párrafo siguiente">⏭</button>
        <button type="button" data-v="vel" class="voz-vel" aria-label="Velocidad">1×</button>
        <select class="voz-sel" aria-label="Voz"></select>
        <button type="button" data-v="stop" aria-label="Detener">✕</button>
      </div>`;
    document.body.appendChild(barra);
    barra.addEventListener("click", (ev) => {
      const b = ev.target.closest("button"); if (!b) return;
      const a = b.dataset.v;
      if (a === "play") pausado ? reanudar() : pausar();
      else if (a === "ant") saltarA(j > 0 ? i : i - 1);
      else if (a === "sig") saltarA(i + 1);
      else if (a === "stop") detener();
      else if (a === "vel") {
        velocidad = VELOCIDADES[(VELOCIDADES.indexOf(velocidad) + 1) % VELOCIDADES.length] || 1;
        localStorage.setItem("despertar.voz.vel", velocidad);
        if (activo && !pausado) saltarA(i); else pintar();
      }
    });
    barra.querySelector(".voz-sel").addEventListener("change", (ev) => {
      vozNombre = ev.target.value; localStorage.setItem("despertar.voz.nombre", vozNombre);
      if (activo && !pausado) saltarA(i);
    });
    llenarVoces();
    if (sintesis) sintesis.onvoiceschanged = llenarVoces;
  }
  function llenarVoces() {
    if (!barra) return;
    const sel = barra.querySelector(".voz-sel"), vs = voces(), act = vozActual();
    sel.innerHTML = vs.length
      ? vs.map((v) => `<option value="${v.name.replace(/"/g, "&quot;")}"${act && v.name === act.name ? " selected" : ""}>${v.name.replace(/^(Microsoft|Google)\s*/i, "").replace(/\s*-\s*Spanish.*$/i, "").slice(0, 28)} (${v.lang})</option>`).join("")
      : `<option>Voz del sistema</option>`;
  }
  function pintar() {
    if (!barra) return;
    barra.hidden = !activo;
    barra.classList.toggle("pausado", pausado);
    const pb = barra.querySelector(".voz-play");
    pb.textContent = pausado ? "▶" : "⏸";
    pb.setAttribute("aria-label", pausado ? "Continuar" : "Pausar");
    barra.querySelector(".voz-vel").textContent = String(velocidad).replace(".", ",") + "×";
    barra.querySelector(".voz-txt").textContent = pausado ? `En pausa · ${i + 1} de ${segs.length}` : `Leyendo ${Math.min(i + 1, segs.length)} de ${segs.length}`;
    document.querySelectorAll("#escuchar").forEach((b) => (b.textContent = activo ? (pausado ? "▶ Continuar" : "⏸ Pausar lectura") : b.dataset.etq || b.textContent));
  }

  // ---------- API ----------
  function iniciar(r, desdeEl) {
    if (!sintesis) { alert("Este navegador no permite leer en voz alta. Prueba con Chrome, Edge o Safari."); return; }
    raiz = r; segs = recolectar(r);
    if (!segs.length) return;
    crearBarra();
    sintesis.cancel();
    activo = true; pausado = false; i = 0; j = 0; fallos = 0;
    if (desdeEl) { const k = segs.findIndex((s) => s.el === desdeEl || desdeEl.contains(s.el) || s.el.contains(desdeEl)); if (k >= 0) i = k; }
    hablar();
  }
  function pausar() { if (!activo) return; pausado = true; u = null; sintesis.cancel(); pintar(); }
  function reanudar() { if (!activo) return; pausado = false; j = 0; hablar(); }
  function detener() {
    activo = false; pausado = false; u = null;
    sintesis?.cancel();
    raiz?.querySelectorAll(".leyendo").forEach((x) => x.classList.remove("leyendo"));
    pintar();
  }
  function alternar(r, boton) {
    if (boton && !boton.dataset.etq) boton.dataset.etq = boton.textContent;
    if (!activo) iniciar(r);
    else if (pausado) reanudar();
    else pausar();
  }
  // Tocar un párrafo mientras el lector está activo salta a ese párrafo.
  function tocar(el) {
    if (!activo) return false;
    const k = segs.findIndex((s) => s.el === el);
    if (k < 0) return false;
    saltarA(k); return true;
  }

  // Si el celular bloquea la pantalla o cambias de app, algunos navegadores cortan la voz.
  document.addEventListener("visibilitychange", () => { if (document.hidden && activo && !pausado && !sintesis.speaking) pausar(); });

  return { iniciar, alternar, detener, pausar, tocar, get activo() { return activo; }, disponible: !!sintesis };
})();
