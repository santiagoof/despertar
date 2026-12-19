/* Despertar — app de una sola página, sin dependencias. */
function iniciarApp() {
  "use strict";

  const CONT = window.CONTENIDO || [];
  const G = window.GUIA || {};
  G.entrenamientos ||= {}; G.situaciones ||= []; G.rutina ||= []; G.categorias ||= [];
  const app = document.getElementById("app");

  // ---------- utilidades ----------
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = (s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const capital = (s) => s.toLowerCase().replace(/(^|\s)\S/g, (m) => m.toUpperCase());
  const leer = (k, def) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? def; } catch (e) { return def; } };
  const fecha = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const hoy = () => fecha(new Date());
  const DIAS = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

  const SIN_CAT = { id: "otros", nombre: "Otros", icono: "📄", color: "gris", nums: [] };
  const catDe = (n) => G.categorias.find((c) => c.nums.includes(n)) || SIN_CAT;

  const entrenamientos = CONT.filter((h) => h.numero != null)
    .sort((a, b) => a.numero - b.numero)
    .map((h) => {
      const g = G.entrenamientos[h.numero] || {};
      return { ...h, g, titulo: g.titulo || capital(h.nombre), cat: catDe(h.numero) };
    });
  const hojaQueHacer = CONT.find((h) => h.numero == null);
  const porNumero = (n) => entrenamientos.find((e) => e.numero === n);
  const categoriasUsadas = [...G.categorias, SIN_CAT].filter((c) => entrenamientos.some((e) => e.cat.id === c.id));

  // ---------- progreso ----------
  const CLAVE = "despertar.hechos";
  function leerHechos() {
    const v = leer(CLAVE, null);
    if (Array.isArray(v)) return new Set(v);
    const ini = new Set();
    for (let i = 1; i <= (G.progresoInicial || 0); i++) ini.add(i);
    return ini;
  }
  let hechos = leerHechos();
  const guardarHechos = () => localStorage.setItem(CLAVE, JSON.stringify([...hechos].sort((a, b) => a - b)));
  const actual = () => (entrenamientos.find((e) => !hechos.has(e.numero)) || {}).numero;

  // ---------- rutina ----------
  const totalRutina = G.rutina.reduce((s, m) => s + m.items.length, 0);
  const marcasDe = (dia) => leer("despertar.rutina." + dia, {});
  const cuentaDe = (dia) => Object.values(marcasDe(dia)).filter(Boolean).length;
  function ultimosDias(n) {
    const out = [];
    for (let i = n - 1; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); out.push(d); }
    return out;
  }
  function racha() {
    let r = 0; const d = new Date();
    if (cuentaDe(fecha(d)) === 0) d.setDate(d.getDate() - 1); // hoy aún no cuenta en contra
    while (cuentaDe(fecha(d)) > 0) { r++; d.setDate(d.getDate() - 1); }
    return r;
  }

  function aviso(txt) {
    const el = document.getElementById("aviso");
    el.textContent = txt; el.classList.add("ver");
    clearTimeout(aviso.t); aviso.t = setTimeout(() => el.classList.remove("ver"), 1800);
  }

  // ---------- piezas ----------
  function tarjetaCurso(e, act) {
    const h = hechos.has(e.numero), a = e.numero === act, g = e.g;
    const estado = h ? `<span class="pildora estado">✓ Hecho</span>` : a ? `<span class="pildora estado">▶ Aquí vas</span>` : `<span class="pildora estado">Pendiente</span>`;
    // Color por estado: hechos en verde, pendientes en gris (la categoría se ve en la etiqueta).
    return `<a class="curso ${h ? "c-menta hecho" : "c-gris pendiente"}${a ? " actual" : ""}" href="#/e/${e.numero}">
      <div class="arriba"><span class="badge">${e.cat.icono}</span><span class="cat">${esc(e.cat.nombre)}</span>${estado}</div>
      <h3><span class="num">${e.numero}.</span>${esc(e.titulo)}</h3>
      ${g.idea ? `<p>${esc(g.idea)}</p>` : ""}
      <div class="pie">${g.practica?.length ? `<span>📝 ${g.practica.length} pasos</span>` : ""}${g.decretos?.length ? `<span>📜 ${g.decretos.length} frases</span>` : ""}${!g.idea ? "<span>Texto original</span>" : ""}</div>
    </a>`;
  }

  function filtrosHTML(sel, base) {
    const opc = [{ id: "todos", nombre: "Todos", icono: "▦" }, ...categoriasUsadas, { id: "pendientes", nombre: "Pendientes", icono: "⏳" }];
    const n = (id) => id === "todos" ? entrenamientos.length : id === "pendientes" ? entrenamientos.filter((e) => !hechos.has(e.numero)).length : entrenamientos.filter((e) => e.cat.id === id).length;
    return `<div class="filtros" role="tablist">${opc.map((c) =>
      `<button class="filtro${sel === c.id ? " activo" : ""}" data-ir="${base}/${c.id}"><span class="i">${c.icono}</span>${esc(c.nombre)} <span class="cuenta">${n(c.id)}</span></button>`).join("")}</div>`;
  }
  const filtrar = (sel) => entrenamientos.filter((e) => sel === "pendientes" ? !hechos.has(e.numero) : !sel || sel === "todos" ? true : e.cat.id === sel);

  function decretoHTML(d, e, enlace = true) {
    return `<div class="decreto ${e ? "c-" + e.cat.color : ""}">
      <div class="nombre"><span>${esc(d.nombre || "Decreto")}</span><button class="copiar" data-copiar="${esc(d.texto)}">Copiar</button></div>
      <blockquote data-voz data-pre="${esc(d.nombre || "Decreto")}">${esc(d.texto)}</blockquote>
      ${e && enlace ? `<a class="origen" href="#/e/${e.numero}">${e.cat.icono} ${e.numero}. ${esc(e.titulo)} →</a>` : ""}
    </div>`;
  }
  const esTitulo = (t) => t.length < 90 && !t.includes("\n");
  const originalHTML = (hoja) => `<div class="original">${hoja.bloques.map((b) =>
    `<div class="bloque${esTitulo(b.texto.trim()) ? " titulo" : ""}"><span class="celda">${esc(b.celda)}</span><span data-voz>${esc(b.texto)}</span></div>`).join("")}</div>`;
  const enlaceFuente = (n) => { const e = porNumero(n); return e ? `<a href="#/e/${n}">${e.cat.icono} ${n}. ${esc(e.titulo)}</a>` : ""; };

  function anillo(valor, total) {
    const r = 46, C = 2 * Math.PI * r, p = total ? valor / total : 0;
    return `<div class="anillo" role="img" aria-label="${valor} de ${total} entrenamientos completados">
      <svg viewBox="0 0 112 112"><circle cx="56" cy="56" r="${r}" fill="none" stroke="var(--panel-2)" stroke-width="12"/>
      <circle cx="56" cy="56" r="${r}" fill="none" stroke="var(--negro)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${(C * p).toFixed(1)} ${C.toFixed(1)}"/></svg>
      <div class="centro"><b>${Math.round(p * 100)}%</b><span>${valor} de ${total}</span></div></div>`;
  }

  function actividadHTML() {
    const dias = ultimosDias(7), datos = dias.map((d) => ({ d, n: cuentaDe(fecha(d)) }));
    const max = Math.max(totalRutina, 1), suma = datos.reduce((s, x) => s + x.n, 0), hk = hoy();
    return `<div class="caja">
      <div class="actividad-cab"><b>Rutina · últimos 7 días</b><a class="nota" href="#/rutina">Abrir →</a></div>
      <div class="actividad-num"><b>${suma}</b><span class="pildora" style="background:var(--menta);color:var(--menta-t)">🔥 Racha: ${racha()} día${racha() === 1 ? "" : "s"}</span></div>
      <div class="barras" role="img" aria-label="Prácticas de rutina marcadas por día">
        ${datos.map((x) => `<div class="col${fecha(x.d) === hk ? " hoy" : ""}" tabindex="0"><i style="height:${Math.max(2, (x.n / max) * 100)}%"></i><span class="tip">${DIAS[x.d.getDay()]} ${x.d.getDate()}: ${x.n} de ${totalRutina}</span></div>`).join("")}
      </div>
      <div class="dias">${datos.map((x) => `<span class="${fecha(x.d) === hk ? "hoy" : ""}">${fecha(x.d) === hk ? "Hoy" : DIAS[x.d.getDay()]}</span>`).join("")}</div>
    </div>`;
  }

  // ---------- vistas ----------
  function saludoHora() {
    const h = new Date().getHours();
    return h < 12 ? "Buenos días 👋" : h < 19 ? "Buenas tardes 👋" : "Buenas noches 🌙";
  }

  function vistaPanel(filtro) {
    const total = entrenamientos.length, nH = entrenamientos.filter((e) => hechos.has(e.numero)).length;
    const act = actual(), eAct = porNumero(act), hoyN = cuentaDe(hoy());
    const nDecretos = entrenamientos.reduce((s, e) => s + (e.g.decretos?.length || 0), 0);
    const sel = filtro || "todos";
    const lista = filtrar(sel);
    return `
      <p class="saludo">${saludoHora()}</p>
      <h1 class="titulo-grande">Tu camino de<br>Despertar</h1>
      <section class="kpis">
        <div class="kpi"><div class="ico" style="background:var(--lila)">📚</div><div><div class="et">Entrenamientos</div><div class="val">${nH}<small> / ${total}</small></div><div class="det">${total - nH ? `Te faltan ${total - nH}` : "¡Al día!"}</div></div></div>
        <div class="kpi"><div class="ico" style="background:var(--durazno)">🎯</div><div><div class="et">Vas en el</div><div class="val">${act ?? "✓"}</div><div class="det">${eAct ? esc(eAct.titulo) : "Completaste todo"}</div></div></div>
        <div class="kpi"><div class="ico" style="background:var(--menta)">🕰️</div><div><div class="et">Rutina de hoy</div><div class="val">${hoyN}<small> / ${totalRutina}</small></div><div class="det">Racha: ${racha()} días</div></div></div>
        <div class="kpi"><div class="ico" style="background:var(--rosa)">📜</div><div><div class="et">Decretos</div><div class="val">${nDecretos}</div><div class="det">Listos para copiar</div></div></div>
      </section>
      <div class="tablero">
        <section>
          <div class="seccion"><span>Entrenamientos</span><a href="#/entrenamientos">Ver todos →</a></div>
          ${filtrosHTML(sel, "#/panel")}
          <div class="cuadricula">${lista.map((e) => tarjetaCurso(e, act)).join("") || `<p class="nota">No hay entrenamientos aquí.</p>`}</div>
        </section>
        <aside class="derecha">
          ${eAct ? `<a class="continuar c-${eAct.cat.color}" href="#/e/${act}">
            <div class="et">Continúa donde quedaste</div>
            <h3>${act}. ${esc(eAct.titulo)}</h3>
            <p>${esc(eAct.g.idea || "")}</p>
            <span class="boton chico">Seguir leyendo →</span></a>` : ""}
          <div class="caja">
            <b>Tu avance</b>
            <div class="anillo-fila" style="margin-top:12px">${anillo(nH, total)}
              <div class="nota">Marca cada entrenamiento como hecho al terminarlo. Se guarda en este dispositivo.</div></div>
            <div class="lista-cat">${categoriasUsadas.map((c) => {
              const es = entrenamientos.filter((e) => e.cat.id === c.id), h = es.filter((e) => hechos.has(e.numero)).length;
              return `<div class="cat-fila c-${c.color}"><span>${c.icono}</span><span>${esc(c.nombre)}</span><b>${h}/${es.length}</b><div class="barra"><i style="width:${(h / es.length) * 100}%"></i></div></div>`;
            }).join("")}</div>
          </div>
          ${actividadHTML()}
          <div class="caja">
            <b>Accesos rápidos</b>
            <div class="accesos" style="margin-top:14px">
              <a class="acceso c-rosa" href="#/situaciones"><span>🧭</span>Qué hago</a>
              <a class="acceso c-menta" href="#/rutina"><span>🕰️</span>Rutina</a>
              <a class="acceso c-durazno" href="#/decretos"><span>📜</span>Decretos</a>
              <a class="acceso c-lila" href="#/respaldo"><span>💾</span>Respaldo</a>
            </div>
          </div>
        </aside>
      </div>`;
  }

  function vistaEntrenamientos(filtro) {
    const sel = filtro || "todos", act = actual();
    return `
      <h1 class="titulo-pag">Entrenamientos</h1>
      <p class="sub">Los ${entrenamientos.length} entrenamientos agrupados por tema. Toca uno para ver su resumen o el texto original.</p>
      ${filtrosHTML(sel, "#/entrenamientos")}
      <div class="cuadricula amplia">${filtrar(sel).map((e) => tarjetaCurso(e, act)).join("") || `<p class="nota">No hay entrenamientos aquí.</p>`}</div>`;
  }

  function vistaEntrenamiento(n, pestana) {
    const e = porNumero(n);
    if (!e) return `<p>No encontré ese entrenamiento.</p><a class="boton chico" href="#/">Volver</a>`;
    const g = e.g, h = hechos.has(n), ant = porNumero(n - 1), sig = porNumero(n + 1);
    const tieneResumen = !!g.idea, tab = tieneResumen ? (pestana || "resumen") : "original";
    const cc = "c-" + e.cat.color;
    let cuerpo;
    if (tab === "original") {
      cuerpo = `<div class="apilado"><p class="nota" style="margin:0">Texto completo tal cual está en tu Excel (hoja «${esc(e.hoja)}»).</p>${originalHTML(e)}</div>`;
    } else {
      cuerpo = `<div class="apilado">
        ${g.tarea ? `<div class="caja tarea ${cc}"><div class="bloque-tit"><span style="background:var(--panel)">💼</span>Tarea</div><div data-voz data-pre="Tarea">${esc(g.tarea)}</div></div>` : ""}
        ${g.claves?.length ? `<div class="caja ${cc}"><div class="bloque-tit"><span>💡</span><span data-voz>Puntos clave</span></div><ul class="puntos">${g.claves.map((c) => `<li data-voz>${esc(c)}</li>`).join("")}</ul></div>` : ""}
        ${g.practica?.length ? `<div class="caja ${cc}"><div class="bloque-tit"><span>📝</span><span data-voz>Qué hacer. Práctica</span></div><ol class="pasos">${g.practica.map((c, i) => `<li data-voz data-pre="Paso ${i + 1}">${esc(c)}</li>`).join("")}</ol></div>` : ""}
        ${g.decretos?.length ? `<div><div class="bloque-tit ${cc}"><span>📜</span><span data-voz>Frases y decretos</span></div><div class="apilado" style="gap:12px">${g.decretos.map((d) => decretoHTML(d, e, false)).join("")}</div></div>` : ""}
      </div>`;
    }
    return `
      <section class="hero ${cc}">
        <div class="migas"><a class="pildora" href="#/entrenamientos">← Entrenamientos</a><span class="pildora">${e.cat.icono} ${esc(e.cat.nombre)}</span><span class="pildora">#${n}</span></div>
        <h1 data-voz data-pre="Entrenamiento ${n}">${esc(e.titulo)}</h1>
        ${g.idea ? `<p class="idea" data-voz>${esc(g.idea)}</p>` : `<div style="height:14px"></div>`}
        <div class="acciones">
          ${tieneResumen ? `<div class="pestanas" role="tablist">
            <button class="${tab === "resumen" ? "activo" : ""}" data-ir="#/e/${n}">Resumen</button>
            <button class="${tab === "original" ? "activo" : ""}" data-ir="#/e/${n}/original">Texto original</button></div>` : ""}
          <button class="boton claro" id="escuchar" type="button">🔊 Escuchar ${tab === "original" ? "texto original" : "resumen"}</button>
          <button class="boton ${h ? "claro" : ""}" data-hecho="${n}">${h ? "✓ Hecho" : "Marcar como hecho"}</button>
        </div>
      </section>
      <div class="detalle">
        <div>${cuerpo}</div>
        <aside>
          ${g.codigos?.length ? `<div class="caja ${cc}"><div class="bloque-tit"><span>🔢</span>Números y códigos</div><div class="chips">${g.codigos.map((c) => `<span class="chip">${esc(c)}</span>`).join("")}</div></div>` : ""}
          <div class="caja"><div class="bloque-tit"><span>📊</span>Este entrenamiento</div>
            <div class="nota">${e.bloques.length} bloques de texto · ${g.practica?.length || 0} pasos · ${g.decretos?.length || 0} frases</div></div>
          <div class="nav-entre">
            ${ant ? `<a href="#/e/${ant.numero}"><small>← Anterior</small>${ant.numero}. ${esc(ant.titulo)}</a>` : "<span></span>"}
            ${sig ? `<a href="#/e/${sig.numero}" style="text-align:right"><small>Siguiente →</small>${sig.numero}. ${esc(sig.titulo)}</a>` : ""}
          </div>
        </aside>
      </div>`;
  }

  function vistaSituaciones() {
    return `
      <h1 class="titulo-pag">¿Qué hago si…?</h1>
      <p class="sub">Tu hoja «QUE HACER», ordenada por situación. Abre la que necesites en el momento.</p>
      <div class="situaciones">
      ${G.situaciones.map((s, i) => {
        const c = s.fuentes?.length ? catDe(s.fuentes[0]).color : "gris";
        const conNum = s.pasos.some((p) => /^\d/.test(p));
        return `<details class="situacion c-${c}"${i === 0 ? " open" : ""}>
          <summary><span class="ico">${s.icono || "•"}</span>${esc(s.titulo)}<span class="flecha">›</span></summary>
          <div class="cuerpo">
            ${conNum ? `<ul class="puntos">${s.pasos.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : `<ol class="pasos">${s.pasos.map((p) => `<li>${esc(p)}</li>`).join("")}</ol>`}
            ${s.frase ? decretoHTML({ nombre: "Frase", texto: s.frase }) : ""}
            ${s.fuentes?.length ? `<div class="fuentes">Viene de: ${s.fuentes.map(enlaceFuente).join("")}</div>` : ""}
          </div></details>`;
      }).join("")}
      </div>
      ${hojaQueHacer ? `<div class="seccion">Tu hoja original</div><details class="situacion c-gris"><summary><span class="ico">📄</span>Ver la hoja «QUE HACER» completa, tal cual<span class="flecha">›</span></summary><div class="cuerpo">${originalHTML(hojaQueHacer)}</div></details>` : ""}`;
  }

  const COLORES_RUTINA = ["durazno", "menta", "lila", "rosa", "lila", "gris"];
  function vistaRutina() {
    const m = marcasDe(hoy()), n = Object.values(m).filter(Boolean).length;
    return `
      <h1 class="titulo-pag">Rutina del día</h1>
      <p class="sub">Lo que piden los entrenamientos, ordenado por hora. Las marcas se reinician cada día y alimentan tu gráfico de actividad.</p>
      <div class="resumen-dia"><b id="rutina-cnt">${n} / ${totalRutina}</b><div class="barra-dia"><i id="rutina-barra" style="width:${(n / Math.max(totalRutina, 1)) * 100}%"></i></div><span class="pildora" style="background:var(--menta);color:var(--menta-t)">🔥 ${racha()} días</span></div>
      <div class="rutina">
      ${G.rutina.map((mo, i) => {
        const hechosM = mo.items.filter((_, j) => m[i + "-" + j]).length;
        return `<div class="momento c-${COLORES_RUTINA[i % COLORES_RUTINA.length]}">
          <div class="cab"><span class="ico">${mo.icono}</span><h3>${esc(mo.momento)}</h3><span class="pildora cnt" style="background:var(--panel-2)">${hechosM}/${mo.items.length}</span></div>
          ${mo.items.map((it, j) => {
            const id = i + "-" + j, ok = !!m[id];
            return `<label class="item-rutina${ok ? " listo" : ""}"><input type="checkbox" data-rutina="${id}" ${ok ? "checked" : ""}><span class="txt">${esc(it.t)}</span>${it.f ? `<a href="#/e/${it.f}">#${it.f}</a>` : ""}</label>`;
          }).join("")}
        </div>`;
      }).join("")}
      </div>`;
  }

  function vistaDecretos(filtro) {
    const sel = filtro || "todos";
    const todos = entrenamientos.filter((e) => sel === "todos" || e.cat.id === sel).flatMap((e) => (e.g.decretos || []).map((d) => ({ d, e })));
    const opc = [{ id: "todos", nombre: "Todos", icono: "▦" }, ...categoriasUsadas];
    return `
      <h1 class="titulo-pag">Decretos y frases</h1>
      <p class="sub">Todas las frases de los entrenamientos en un solo lugar. Toca «Copiar» para llevarla a donde quieras.</p>
      <div class="filtros">${opc.map((c) => `<button class="filtro${sel === c.id ? " activo" : ""}" data-ir="#/decretos/${c.id}"><span class="i">${c.icono}</span>${esc(c.nombre)}</button>`).join("")}</div>
      <div class="cols-decretos">${todos.map(({ d, e }) => decretoHTML(d, e)).join("")}</div>`;
  }

  function vistaBuscar(q) {
    return `
      <h1 class="titulo-pag">Buscar</h1>
      <p class="sub">Busca en todo el texto original de tu Excel.</p>
      <div id="resultados"></div>`;
  }
  function buscar(q) {
    const cont = document.getElementById("resultados");
    if (!cont) return;
    const nq = norm(q.trim());
    if (nq.length < 2) { cont.innerHTML = `<p class="nota">Escribe al menos 2 letras en la barra de arriba.</p>`; return; }
    const res = [];
    for (const h of CONT) {
      const e = porNumero(h.numero);
      const href = h.numero == null ? "#/situaciones" : `#/e/${h.numero}/original`;
      const de = h.numero == null ? "📄 Hoja QUE HACER" : `${e.cat.icono} ${h.numero}. ${e.titulo}`;
      for (const b of h.bloques) {
        const i = norm(b.texto).indexOf(nq);
        if (i >= 0) res.push({ de, href, texto: b.texto, i });
      }
    }
    const pinta = (t, i) => {
      const a = Math.max(0, i - 70), z = Math.min(t.length, i + nq.length + 120);
      return (a > 0 ? "…" : "") + esc(t.slice(a, i)) + "<mark>" + esc(t.slice(i, i + nq.length)) + "</mark>" + esc(t.slice(i + nq.length, z)) + (z < t.length ? "…" : "");
    };
    cont.innerHTML = `<p class="nota">${res.length} resultado${res.length === 1 ? "" : "s"} para «${esc(q.trim())}»</p>` +
      res.slice(0, 100).map((r) => `<a class="resultado" href="${r.href}"><div class="de">${esc(r.de)}</div><div class="frag">${pinta(r.texto, r.i)}</div></a>`).join("");
  }

  function vistaRespaldo() {
    const total = CONT.reduce((s, h) => s + h.bloques.length, 0);
    return `
      <h1 class="titulo-pag">Respaldo</h1>
      <p class="sub">Copia completa de tu Excel: ${CONT.length} hojas y ${total} bloques de texto, sin cambios.</p>
      <div class="cuadricula">
        <div class="caja"><div class="bloque-tit c-lila"><span>⬇️</span>Descargar copia</div>
          <p class="nota">Un archivo con todo el texto original y los resúmenes. Sirve aunque se pierda el Excel o el grupo.</p>
          <button class="boton chico" id="descargar">Descargar (.json)</button></div>
        <div class="caja"><div class="bloque-tit c-durazno"><span>🖨️</span>Imprimir o PDF</div>
          <p class="nota">Todo el contenido en una sola página, listo para «Guardar como PDF».</p>
          <button class="boton chico claro" data-ir="#/todo">Ver todo</button></div>
        <div class="caja"><div class="bloque-tit c-menta"><span>📈</span>Mi progreso</div>
          <p class="nota">Se guarda en cada dispositivo por separado (cel y compu no se sincronizan).</p>
          <button class="boton chico claro" id="reiniciar">Volver al inicial (${G.progresoInicial || 0} hechos)</button></div>
        <div class="caja"><div class="bloque-tit c-rosa"><span>➕</span>Agregar un entrenamiento</div>
          <ol class="pasos"><li>En el Excel, crea la hoja «18. NOMBRE» y pega el texto.</li><li>Corre <code>python herramientas/generar_datos.py</code> (o pídeselo a Claude).</li><li>Opcional: agrega su resumen y categoría en <code>docs/datos/guia.js</code>.</li></ol></div>
      </div>`;
  }

  function vistaTodo() {
    return `<a class="pildora oculto-impresion" href="#/respaldo">← Respaldo</a>
      <h1 class="titulo-pag">Todo el contenido</h1>
      <p class="sub">Usa Imprimir del navegador (Ctrl+P) y elige «Guardar como PDF».</p>
      <button class="boton chico oculto-impresion" onclick="window.print()">🖨️ Imprimir / PDF</button>
      ${CONT.map((h) => `<div class="seccion" style="font-size:20px">${h.numero != null ? h.numero + ". " + esc(porNumero(h.numero).titulo) : "Hoja QUE HACER"}</div>${originalHTML(h)}`).join("")}`;
  }

  // ---------- enrutador ----------
  const buscador = document.getElementById("buscar-global");
  function render() {
    const [, base, a, b] = (location.hash || "#/").slice(1).split("/");
    let html, activa = base || "inicio";
    switch (base) {
      case undefined: case "": html = vistaPanel(); activa = "inicio"; break;
      case "panel": html = vistaPanel(a); activa = "inicio"; break;
      case "entrenamientos": html = vistaEntrenamientos(a); break;
      case "e": html = vistaEntrenamiento(parseInt(a, 10), b); activa = "entrenamientos"; break;
      case "situaciones": html = vistaSituaciones(); break;
      case "rutina": html = vistaRutina(); break;
      case "decretos": html = vistaDecretos(a); break;
      case "buscar": html = vistaBuscar(); break;
      case "respaldo": html = vistaRespaldo(); break;
      case "todo": html = vistaTodo(); activa = "respaldo"; break;
      default: html = vistaPanel(); activa = "inicio";
    }
    const mismaVista = render.ultima === base + "/" + a && base === "panel";
    app.innerHTML = html;
    document.querySelectorAll("[data-ruta]").forEach((x) => x.classList.toggle("activo", x.dataset.ruta === activa));
    if (base === "buscar") { const q = decodeURIComponent(a || ""); if (buscador.value !== q) buscador.value = q; buscar(q); }
    if (!mismaVista && base !== "panel") window.scrollTo(0, 0);
    render.ultima = base + "/" + a;
  }

  // Búsqueda global (barra superior)
  buscador.addEventListener("input", () => {
    const q = buscador.value;
    if (!location.hash.startsWith("#/buscar")) location.hash = "#/buscar/" + encodeURIComponent(q);
    else { history.replaceState(null, "", "#/buscar/" + encodeURIComponent(q)); buscar(q); }
  });
  document.getElementById("form-buscar").addEventListener("submit", (e) => e.preventDefault());

  // Tema claro / oscuro
  function pintarTema() {
    const osc = document.documentElement.dataset.tema === "oscuro";
    document.querySelector("#tema .i").textContent = osc ? "☀️" : "🌙";
    document.querySelector("#tema span:last-child").textContent = osc ? "Modo claro" : "Modo oscuro";
    document.getElementById("tema-movil").textContent = osc ? "☀️" : "🌙";
    document.querySelector('meta[name="theme-color"]').content = osc ? "#141312" : "#f6f1ea";
  }
  function cambiarTema() {
    const osc = document.documentElement.dataset.tema !== "oscuro";
    if (osc) document.documentElement.dataset.tema = "oscuro"; else delete document.documentElement.dataset.tema;
    localStorage.setItem("despertar.tema", osc ? "oscuro" : "claro");
    pintarTema();
  }
  document.getElementById("tema").addEventListener("click", cambiarTema);
  document.getElementById("tema-movil").addEventListener("click", cambiarTema);
  pintarTema();

  // ---------- eventos ----------
  app.addEventListener("click", (ev) => {
    if (Voz.activo && !ev.target.closest("a, button, input, select")) {
      const v = ev.target.closest("[data-voz]") || ev.target.closest("li, .bloque, .decreto")?.querySelector("[data-voz]");
      if (v && Voz.tocar(v)) return;
    }
    const t = ev.target.closest("button, input");
    if (!t) return;
    if (t.id === "escuchar") {
      Voz.alternar(app, t);
    } else if (t.dataset.copiar != null) {
      ev.preventDefault();
      navigator.clipboard?.writeText(t.dataset.copiar).then(() => aviso("Copiado ✓"), () => aviso("No se pudo copiar"));
    } else if (t.dataset.hecho) {
      const n = +t.dataset.hecho;
      hechos.has(n) ? hechos.delete(n) : hechos.add(n);
      guardarHechos(); render(); aviso(hechos.has(n) ? "Marcado como hecho ✓" : "Marcado como pendiente");
    } else if (t.dataset.ir) {
      location.hash = t.dataset.ir;
    } else if (t.dataset.rutina) {
      const clave = "despertar.rutina." + hoy(), m = marcasDe(hoy());
      m[t.dataset.rutina] = t.checked; localStorage.setItem(clave, JSON.stringify(m));
      t.closest(".item-rutina").classList.toggle("listo", t.checked);
      const n = Object.values(m).filter(Boolean).length;
      document.getElementById("rutina-cnt").textContent = `${n} / ${totalRutina}`;
      document.getElementById("rutina-barra").style.width = (n / Math.max(totalRutina, 1)) * 100 + "%";
      const mo = t.closest(".momento"), cks = mo.querySelectorAll("input");
      mo.querySelector(".cnt").textContent = `${[...cks].filter((c) => c.checked).length}/${cks.length}`;
    } else if (t.id === "descargar") {
      const blob = new Blob([JSON.stringify({ generado: new Date().toISOString(), hojas: CONT, guia: G }, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = `despertar-respaldo-${hoy()}.json`; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    } else if (t.id === "reiniciar") {
      localStorage.removeItem(CLAVE); hechos = leerHechos(); aviso("Progreso reiniciado"); render();
    }
  });

  window.addEventListener("hashchange", () => { Voz.detener(); render(); });
  render();

}

/* ---------- Candado: descifra el contenido con la contraseña ---------- */
(function () {
  "use strict";
  if ("serviceWorker" in navigator && location.protocol === "https:") {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
  const CLAVE_LLAVE = "despertar.llave";
  const marco = document.querySelector(".marco"), nav = document.querySelector(".nav-movil"), candado = document.getElementById("candado");
  const desde64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const a64 = (u8) => btoa(String.fromCharCode(...u8));

  function abrir(datos) {
    window.CONTENIDO = datos.CONTENIDO; window.GUIA = datos.GUIA;
    candado.hidden = true; marco.hidden = false; nav.hidden = false;
    iniciarApp();
  }
  async function descifrar(llave) {
    const C = window.CIFRADO;
    const plano = await crypto.subtle.decrypt({ name: "AES-GCM", iv: desde64(C.iv) }, llave, desde64(C.datos));
    return JSON.parse(new TextDecoder().decode(plano));
  }
  async function llaveDeClave(clave) {
    const C = window.CIFRADO;
    const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(clave.normalize("NFC")), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey({ name: "PBKDF2", salt: desde64(C.sal), iterations: C.iter, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, true, ["decrypt"]);
  }

  // Modo local de desarrollo: si los datos ya vienen sin cifrar, no se pide contraseña.
  if (window.CONTENIDO && window.GUIA) { abrir({ CONTENIDO: window.CONTENIDO, GUIA: window.GUIA }); return; }
  if (!window.CIFRADO) { candado.querySelector(".error").textContent = "No se encontró el contenido (datos/cifrado.js)."; return; }

  marco.hidden = true; nav.hidden = true; candado.hidden = false;
  const form = candado.querySelector("form"), campo = form.querySelector("input[type=password]"), err = candado.querySelector(".error"), btn = form.querySelector("button");

  // ¿Hay una llave recordada en este dispositivo?
  (async () => {
    try {
      const guardada = localStorage.getItem(CLAVE_LLAVE);
      if (!guardada) return campo.focus();
      const llave = await crypto.subtle.importKey("raw", desde64(guardada), "AES-GCM", false, ["decrypt"]);
      abrir(await descifrar(llave));
    } catch (e) { localStorage.removeItem(CLAVE_LLAVE); campo.focus(); }
  })();

  form.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    err.textContent = ""; btn.disabled = true; btn.textContent = "Abriendo…";
    try {
      const llave = await llaveDeClave(campo.value);
      const datos = await descifrar(llave);
      if (form.querySelector("#recordar").checked) {
        localStorage.setItem(CLAVE_LLAVE, a64(new Uint8Array(await crypto.subtle.exportKey("raw", llave))));
      }
      abrir(datos);
    } catch (e) {
      err.textContent = "Contraseña incorrecta. Intenta de nuevo.";
      campo.select();
    } finally { btn.disabled = false; btn.textContent = "Entrar"; }
  });
})();
