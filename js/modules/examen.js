/**
 * modules/examen.js
 * ------------------------------------------------------------------
 * Modo Examen: configuración, cronómetro, mapa de preguntas, señales
 * para revisar, entrega y resultado. Durante el examen no se revela
 * ninguna respuesta.
 *
 * El tiempo transcurrido se guarda cada 5 segundos y al salir de la
 * página, de modo que recargar o cerrar no reinicia el cronómetro.
 * ------------------------------------------------------------------
 */
const MedIntExamen = (function () {
  const CLAVE_ACTIVO = "progreso:examenActivo";
  const CLAVE_INTENTOS = "progreso:intentos";
  const SEGUNDOS_POR_PREGUNTA = 90;
  const $ = (s) => document.querySelector(s);

  let examen = null;
  let ultimo = null;
  let reloj = null;

  const buscar = (id) => MedIntState.get().banco.find((q) => q.id === id);
  const mostrar = (sel, v) => ($(sel).hidden = !v);

  function formatearTiempo(seg) {
    const s = Math.max(0, Math.floor(seg));
    const h = Math.floor(s / 3600);
    const mm = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    return h ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
  }

  // --- Configuración ---

  function candidatas() {
    const esp = $("[data-examen-especialidad]").value;
    const nivel = $("[data-examen-nivel]").value;
    const origen = $("[data-examen-origen]").value;
    const r = MedIntProgreso.todas();
    return MedIntState.get().banco.filter(
      (q) =>
        (!esp || q.especialidad === esp) &&
        (!nivel || q.nivel === nivel) &&
        (origen === "todas" || (origen === "nuevas" ? !r[q.id] : r[q.id] && !r[q.id].ok))
    );
  }

  /** Muestra proporcional al peso de cada especialidad en el banco (restos mayores). */
  function muestraProporcional(preguntas, n) {
    if (n >= preguntas.length) return MedIntUtil.barajar(preguntas);
    const grupos = {};
    preguntas.forEach((q) => (grupos[q.especialidad] = grupos[q.especialidad] || []).push(q));
    const cuotas = MedIntUtil.barajar(Object.values(grupos)).map((g) => {
      const x = (g.length / preguntas.length) * n;
      return { g: MedIntUtil.barajar(g), k: Math.floor(x), resto: x % 1 };
    });
    let faltan = n - cuotas.reduce((s, c) => s + c.k, 0);
    cuotas.sort((a, b) => b.resto - a.resto).forEach((c) => {
      if (faltan > 0) {
        c.k++;
        faltan--;
      }
    });
    return MedIntUtil.barajar(cuotas.flatMap((c) => c.g.slice(0, c.k)));
  }

  function cantidadElegida() {
    const v = $("[data-examen-cantidad]").value;
    const total = candidatas().length;
    return v === "todo" ? total : Math.min(parseInt(v, 10), total);
  }

  function actualizarConfig() {
    const n = cantidadElegida();
    const conTiempo = $("[data-examen-temporizador-check]").checked;
    const min = $("[data-examen-temporizador-minutos]");
    min.disabled = !conTiempo;
    if (!min.dataset.manual) min.value = Math.max(1, Math.ceil((n * SEGUNDOS_POR_PREGUNTA) / 60));
    $("[data-examen-iniciar]").disabled = n === 0;
    $("[data-examen-disponibles]").textContent = n === 0 ? "No hay preguntas con esos filtros." : `Este examen tendrá ${n} ${n === 1 ? "pregunta" : "preguntas"}.`;
  }

  function prepararSimulacro() {
    if (examen) return;
    $("[data-examen-cantidad]").value = "50";
    $("[data-examen-especialidad]").value = "";
    $("[data-examen-nivel]").value = "";
    $("[data-examen-origen]").value = "todas";
    $("[data-examen-temporizador-check]").checked = true;
    delete $("[data-examen-temporizador-minutos]").dataset.manual;
    pantallaConfig();
  }

  function iniciarNuevo() {
    const n = cantidadElegida();
    if (!n) return;
    if (examenGuardado() && !confirm("Tiene un examen sin terminar. Si empieza otro, se descarta. ¿Continuar?")) return;
    const seleccion = muestraProporcional(candidatas(), n);
    const minutos = parseInt($("[data-examen-temporizador-minutos]").value, 10);
    const limite = $("[data-examen-temporizador-check]").checked && minutos > 0 ? minutos * 60 : null;
    examen = {
      configuracion: {
        especialidad: $("[data-examen-especialidad]").value,
        nivel: $("[data-examen-nivel]").value,
        origen: $("[data-examen-origen]").value,
        cantidadValor: $("[data-examen-cantidad]").value,
        tiempoLimiteSegundos: limite,
      },
      preguntasIds: seleccion.map((q) => q.id),
      ordenOpciones: Object.fromEntries(seleccion.map((q) => [q.id, MedIntRenderPregunta.nuevoOrden()])),
      señaladas: {},
      respuestas: {},
      indiceActual: 0,
      tiempoLimiteSegundos: limite,
      tiempoAcumuladoSegundosPrevio: 0,
      tiempoInicioMs: Date.now(),
      pausado: false,
      finalizado: false,
    };
    MedIntStorage.set(CLAVE_ACTIVO, examen);
    pantallaExamen();
  }

  // --- Reanudar ---

  function examenGuardado() {
    const g = MedIntStorage.get(CLAVE_ACTIVO, null);
    if (!g || g.finalizado || !Array.isArray(g.preguntasIds)) return null;
    return g.preguntasIds.some(buscar) ? g : null;
  }
  function reanudar() {
    examen = examenGuardado();
    if (!examen) return;
    examen.preguntasIds = examen.preguntasIds.filter(buscar);
    examen.indiceActual = Math.min(examen.indiceActual, examen.preguntasIds.length - 1);
    examen.señaladas = examen.señaladas || {};
    examen.ordenOpciones = examen.ordenOpciones || {};
    examen.tiempoInicioMs = Date.now();
    examen.pausado = false;
    pantallaExamen();
  }

  // --- Tiempo ---

  function transcurrido() {
    if (!examen) return 0;
    return examen.tiempoAcumuladoSegundosPrevio + (examen.pausado ? 0 : (Date.now() - examen.tiempoInicioMs) / 1000);
  }
  function guardar() {
    if (!examen) return;
    if (!examen.pausado) {
      examen.tiempoAcumuladoSegundosPrevio = transcurrido();
      examen.tiempoInicioMs = Date.now();
    }
    MedIntStorage.set(CLAVE_ACTIVO, examen);
  }
  function arrancarReloj() {
    clearInterval(reloj);
    let n = 0;
    reloj = setInterval(() => {
      if (!examen || examen.pausado) return;
      if (++n % 5 === 0) guardar();
      pintarTiempo();
      if (examen.tiempoLimiteSegundos !== null && transcurrido() >= examen.tiempoLimiteSegundos) entregar(true);
    }, 1000);
  }
  function pintarTiempo() {
    const el = $("[data-examen-tiempo]");
    const lim = examen.tiempoLimiteSegundos;
    const resta = lim === null ? null : lim - transcurrido();
    el.textContent = lim === null ? `Tiempo ${formatearTiempo(transcurrido())}` : `Quedan ${formatearTiempo(resta)}`;
    el.classList.toggle("examen-tiempo--critico", resta !== null && resta <= 300);
  }
  function alternarPausa() {
    if (!examen) return;
    if (examen.pausado) {
      examen.tiempoInicioMs = Date.now();
      examen.pausado = false;
      guardar();
    } else {
      guardar();
      examen.pausado = true;
      MedIntStorage.set(CLAVE_ACTIVO, examen);
    }
    pintar();
  }

  // --- Pregunta ---

  function pintar() {
    const ids = examen.preguntasIds;
    const id = ids[examen.indiceActual];
    const cont = $("[data-examen-pregunta]");
    if (examen.pausado) {
      cont.innerHTML = `<div class="card pausa"><p>Examen en pausa. Las preguntas se ocultan hasta que lo reanude.</p><button type="button" class="btn btn--primario" data-accion="reanudar">Reanudar</button></div>`;
    } else {
      cont.innerHTML = MedIntRenderPregunta.crearHTML(buscar(id), {
        modo: "examen",
        respuestaSeleccionada: examen.respuestas[id] || null,
        orden: examen.ordenOpciones[id],
        señalada: Boolean(examen.señaladas[id]),
      });
    }
    const n = Object.keys(examen.respuestas).length;
    $("[data-examen-progreso]").textContent = `Pregunta ${examen.indiceActual + 1} de ${ids.length}`;
    $("[data-examen-respondidas]").textContent = `${n} respondidas`;
    $("[data-examen-anterior]").disabled = examen.pausado || examen.indiceActual === 0;
    $("[data-examen-siguiente]").disabled = examen.pausado || examen.indiceActual >= ids.length - 1;
    $("[data-examen-pausar]").textContent = examen.pausado ? "Reanudar" : "Pausar";
    $("[data-examen-mapa]").innerHTML = ids
      .map((x, i) => {
        const clases = ["mapa__item", examen.respuestas[x] && "mapa__item--hecha", examen.señaladas[x] && "mapa__item--señal", i === examen.indiceActual && "mapa__item--actual"].filter(Boolean).join(" ");
        const estado = `${examen.respuestas[x] ? "respondida" : "sin responder"}${examen.señaladas[x] ? ", señalada" : ""}`;
        return `<button type="button" class="${clases}" data-ir="${i}" ${examen.pausado ? "disabled" : ""} aria-label="Pregunta ${i + 1}, ${estado}"${i === examen.indiceActual ? ' aria-current="true"' : ""}>${i + 1}</button>`;
      })
      .join("");
    pintarTiempo();
  }

  function ir(i) {
    if (!examen || examen.pausado || i < 0 || i >= examen.preguntasIds.length) return;
    examen.indiceActual = i;
    guardar();
    pintar();
    $("[data-examen-panel-progreso]").scrollIntoView({ block: "start" });
  }

  function alClic(e) {
    if (!examen) return;
    const accion = e.target.closest("[data-accion]")?.dataset.accion;
    if (accion === "reanudar") return alternarPausa();
    if (examen.pausado) return;
    const id = examen.preguntasIds[examen.indiceActual];
    const op = e.target.closest("[data-opcion]");
    if (op) {
      if (examen.respuestas[id] === op.dataset.opcion) delete examen.respuestas[id];
      else examen.respuestas[id] = op.dataset.opcion;
    } else if (accion === "señalar") {
      if (examen.señaladas[id]) delete examen.señaladas[id];
      else examen.señaladas[id] = true;
    } else return;
    guardar();
    pintar();
  }

  function alTeclado(e) {
    if (!examen || examen.pausado || $("[data-seccion='examen']").hidden || e.ctrlKey || e.metaKey || e.altKey) return;
    if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
    const i = e.key.length === 1 ? Math.max("abcde".indexOf(e.key.toLowerCase()), "12345".indexOf(e.key)) : -1;
    if (i >= 0) $("[data-examen-pregunta]").querySelectorAll("[data-opcion]")[i]?.click();
    else if (e.key === "ArrowRight") ir(examen.indiceActual + 1);
    else if (e.key === "ArrowLeft") ir(examen.indiceActual - 1);
  }

  // --- Entrega ---

  function entregar(porTiempoAgotado) {
    if (!examen) return;
    const ids = examen.preguntasIds;
    const respondidas = ids.filter((id) => examen.respuestas[id]);
    if (!porTiempoAgotado) {
      const faltan = ids.length - respondidas.length;
      const señal = Object.keys(examen.señaladas).length;
      const aviso = [faltan && `${faltan} sin responder`, señal && `${señal} señaladas para revisar`].filter(Boolean).join(" y ");
      if (!confirm(aviso ? `Le quedan ${aviso}. ¿Entregar el examen?` : "¿Entregar el examen?")) return;
    }
    clearInterval(reloj);
    const seg = porTiempoAgotado ? examen.tiempoLimiteSegundos : transcurrido();
    const acierto = (id) => examen.respuestas[id] === buscar(id).respuestaCorrecta;
    const correctas = ids.filter(acierto).length;
    ultimo = {
      id: `intento-${Date.now()}`,
      fecha: new Date().toISOString(),
      configuracion: examen.configuracion,
      preguntasIds: ids,
      ordenOpciones: examen.ordenOpciones,
      respuestas: examen.respuestas,
      tiempoUsadoSegundos: Math.round(seg),
      correctas,
      incorrectas: ids.length - correctas,
      sinResponder: ids.length - respondidas.length,
      total: ids.length,
      puntaje: Math.round((correctas / ids.length) * 100),
      porTiempoAgotado,
    };
    const intentos = MedIntStorage.get(CLAVE_INTENTOS, []) || [];
    intentos.push(ultimo);
    const guardado = MedIntStorage.set(CLAVE_INTENTOS, intentos);
    MedIntProgreso.registrar(respondidas.map((id) => ({ id, ok: acierto(id) })));
    MedIntStorage.remove(CLAVE_ACTIVO);
    examen = null;
    pantallaResultado(guardado);
  }

  function pantallaResultado(guardado = true) {
    const i = ultimo;
    const esp = {};
    i.preguntasIds.forEach((id) => {
      const q = buscar(id);
      const e = (esp[q.especialidad] = esp[q.especialidad] || { ok: 0, n: 0 });
      e.n++;
      if (i.respuestas[id] === q.respuestaCorrecta) e.ok++;
    });
    const cont = $("[data-examen-resultado]");
    cont.innerHTML = `
      ${i.porTiempoAgotado ? "<p>Se acabó el tiempo y el examen se entregó solo.</p>" : ""}
      ${guardado ? "" : '<p class="aviso-error">No se pudo guardar este resultado: el navegador no permite más almacenamiento. Exporte su progreso.</p>'}
      <p class="resultado__puntaje">${i.puntaje}%</p>
      <p class="resultado__detalle">Correctas: ${i.correctas} de ${i.total}. Incorrectas: ${i.incorrectas - i.sinResponder}. Sin responder: ${i.sinResponder}. Tiempo: ${formatearTiempo(i.tiempoUsadoSegundos)}, unos ${Math.round(i.tiempoUsadoSegundos / i.total)} segundos por pregunta.</p>
      <div class="examen-resultado__acciones">
        <button type="button" class="btn btn--primario" data-res="correccion">Ver la corrección</button>
        <button type="button" class="btn btn--secundario" data-res="analisis">Análisis de todos mis exámenes</button>
        <button type="button" class="btn btn--secundario" data-res="nuevo">Configurar otro</button>
      </div>
      <h3>Resultado por especialidad</h3>
      <table class="analisis-tabla"><tbody>${Object.entries(esp)
        .sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n)
        .map(([n, e]) => `<tr><td>${MedIntUtil.escapar(n)}</td><td class="num">${e.ok} de ${e.n}</td></tr>`)
        .join("")}</tbody></table>`;
    pantalla("[data-examen-resultado]");
  }

  function detalle(modulo, volver, ...args) {
    pantalla("[data-examen-vista-detalle]");
    modulo.render(...args, $("[data-examen-vista-detalle]"), volver);
    window.scrollTo(0, 0);
  }

  // --- Pantallas ---

  function pantalla(...visibles) {
    ["[data-examen-config]", "[data-examen-panel-progreso]", "[data-examen-pregunta]", "[data-examen-resultado]", "[data-examen-vista-detalle]"].forEach((s) => mostrar(s, visibles.includes(s)));
    if (!visibles.includes("[data-examen-config]")) mostrar("[data-examen-aviso-reanudar]", false);
  }
  function pantallaConfig() {
    pantalla("[data-examen-config]");
    const g = examenGuardado();
    mostrar("[data-examen-aviso-reanudar]", Boolean(g));
    if (g) $("[data-examen-aviso-texto]").textContent = `Tiene un examen sin terminar: ${Object.keys(g.respuestas).length} de ${g.preguntasIds.length} respondidas.`;
    actualizarConfig();
  }
  function pantallaExamen() {
    pantalla("[data-examen-panel-progreso]", "[data-examen-pregunta]");
    arrancarReloj();
    pintar();
  }

  function iniciar() {
    const banco = MedIntState.get().banco;
    const op = (v) => `<option value="${MedIntUtil.escapar(v)}">${MedIntUtil.escapar(v)}</option>`;
    $("[data-examen-especialidad]").innerHTML = '<option value="">Todas</option>' + [...new Set(banco.map((q) => q.especialidad))].sort((a, b) => a.localeCompare(b, "es")).map(op).join("");
    $("[data-examen-nivel]").innerHTML = '<option value="">Todos</option>' + [...new Set(banco.map((q) => q.nivel))].sort(MedIntUtil.ordenNivel).map(op).join("");

    $("[data-examen-config]").addEventListener("change", (e) => {
      if (e.target.matches("[data-examen-temporizador-minutos]")) e.target.dataset.manual = "1";
      actualizarConfig();
    });
    const clic = (s, f) => $(s).addEventListener("click", f);
    clic("[data-examen-iniciar]", iniciarNuevo);
    clic("[data-examen-reanudar]", reanudar);
    clic("[data-examen-descartar]", () => {
      if (!confirm("Se perderán las respuestas de ese examen. ¿Descartarlo?")) return;
      MedIntStorage.remove(CLAVE_ACTIVO);
      pantallaConfig();
    });
    clic("[data-examen-pausar]", alternarPausa);
    clic("[data-examen-anterior]", () => ir(examen.indiceActual - 1));
    clic("[data-examen-siguiente]", () => ir(examen.indiceActual + 1));
    clic("[data-examen-finalizar]", () => entregar(false));
    clic("[data-examen-pregunta]", alClic);
    clic("[data-examen-mapa]", (e) => {
      const b = e.target.closest("[data-ir]");
      if (b) ir(+b.dataset.ir);
    });
    clic("[data-examen-config-ver-analisis]", () => detalle(MedIntAnalisis, pantallaConfig));
    clic("[data-examen-resultado]", (e) => {
      const r = e.target.closest("[data-res]")?.dataset.res;
      if (r === "correccion") detalle(MedIntCorreccion, () => pantallaResultado(), ultimo);
      if (r === "analisis") detalle(MedIntAnalisis, () => pantallaResultado());
      if (r === "nuevo") pantallaConfig();
    });
    document.addEventListener("keydown", alTeclado);
    window.addEventListener("pagehide", guardar);
    document.addEventListener("visibilitychange", () => document.hidden && guardar());
    window.addEventListener("medint:seccion-cambiada", (e) => {
      if (e.detail.seccion === "examen" && !examen && !$("[data-examen-config]").hidden) pantallaConfig();
    });
    pantallaConfig();
  }

  return { iniciar, prepararSimulacro };
})();
