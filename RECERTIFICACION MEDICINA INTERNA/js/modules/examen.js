/**
 * modules/examen.js
 * ------------------------------------------------------------------
 * Motor del Modo Examen. Responsabilidades:
 *   1. Configuración: cantidad de preguntas (20/50/100/todo el banco),
 *      filtro opcional por especialidad y nivel, temporizador opcional.
 *   2. Aleatorización real: orden distinto en cada intento (Fisher-Yates).
 *   3. Cobertura garantizada: al elegir "todo el banco", se presentan
 *      TODAS las preguntas del subconjunto filtrado exactamente una
 *      vez, nunca se repiten ni se omiten.
 *   4. Temporizador opcional con auto-entrega al agotarse el tiempo.
 *   5. Pausa/reanudación: el examen en curso se persiste en
 *      core/storage.js, sobreviviendo incluso a un cierre del navegador.
 *   6. Confirmación explícita antes de finalizar, para evitar entregas
 *      accidentales.
 *
 * La corrección detallada (revisión pregunta por pregunta) es
 * responsabilidad del módulo de Corrección (Fase 7); este módulo solo
 * calcula el resultado agregado y persiste el intento completo para
 * que Corrección/Historial lo consuman después.
 * ------------------------------------------------------------------
 */

const MedIntExamen = (function () {
  const CLAVE_EXAMEN_ACTIVO = "progreso:examenActivo";
  const CLAVE_INTENTOS = "progreso:intentos";

  let examen = null; // estado del examen en curso, o null si no hay ninguno activo
  let ultimoIntento = null; // último intento finalizado, para Corrección/Análisis
  let intervaloTimer = null;

  // --- Utilidades ---

  /** Fisher-Yates: baraja real, sin sesgo hacia el orden original. */
  function barajar(array) {
    const copia = array.slice();
    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
  }

  function formatearTiempo(segundosTotales) {
    const s = Math.max(0, Math.floor(segundosTotales));
    const mm = String(Math.floor(s / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  }

  function guardarEstadoActivo() {
    MedIntStorage.set(CLAVE_EXAMEN_ACTIVO, examen);
  }

  function limpiarEstadoActivo() {
    MedIntStorage.remove(CLAVE_EXAMEN_ACTIVO);
  }

  // --- Configuración e inicio ---

  function poblarSelectoresConfig() {
    const banco = MedIntState.get().banco;
    const especialidades = [...new Set(banco.map((q) => q.especialidad))].sort();
    const niveles = [...new Set(banco.map((q) => q.nivel))];

    const selEspecialidad = document.querySelector("[data-examen-especialidad]");
    const selNivel = document.querySelector("[data-examen-nivel]");

    if (selEspecialidad) {
      selEspecialidad.innerHTML =
        '<option value="">Todas las especialidades</option>' +
        especialidades.map((e) => `<option value="${e}">${e}</option>`).join("");
    }
    if (selNivel) {
      selNivel.innerHTML =
        '<option value="">Todos los niveles</option>' +
        niveles.map((n) => `<option value="${n}">${n}</option>`).join("");
    }
  }

  function iniciarExamenNuevo() {
    const banco = MedIntState.get().banco;
    const especialidad = document.querySelector("[data-examen-especialidad]").value;
    const nivel = document.querySelector("[data-examen-nivel]").value;
    const cantidadValor = document.querySelector("[data-examen-cantidad]").value;
    const temporizadorHabilitado = document.querySelector("[data-examen-temporizador-check]").checked;
    const minutosInput = parseInt(document.querySelector("[data-examen-temporizador-minutos]").value, 10);

    let subconjunto = banco.filter((q) => {
      if (especialidad && q.especialidad !== especialidad) return false;
      if (nivel && q.nivel !== nivel) return false;
      return true;
    });

    if (subconjunto.length === 0) {
      alert("No hay preguntas que coincidan con los filtros seleccionados.");
      return;
    }

    subconjunto = barajar(subconjunto); // orden distinto en cada intento, incluso con "todo el banco"

    let preguntasSeleccionadas;
    if (cantidadValor === "todo") {
      // Cobertura garantizada: se usa el subconjunto filtrado completo,
      // barajado, sin recortar ni repetir ninguna pregunta.
      preguntasSeleccionadas = subconjunto;
    } else {
      const cantidad = parseInt(cantidadValor, 10);
      preguntasSeleccionadas = subconjunto.slice(0, Math.min(cantidad, subconjunto.length));
    }

    const tiempoLimiteSegundos =
      temporizadorHabilitado && minutosInput > 0 ? minutosInput * 60 : null;

    examen = {
      configuracion: { especialidad, nivel, cantidadValor, tiempoLimiteSegundos },
      preguntasIds: preguntasSeleccionadas.map((q) => q.id),
      respuestas: {},
      indiceActual: 0,
      tiempoLimiteSegundos,
      tiempoAcumuladoSegundosPrevio: 0,
      tiempoInicioMs: Date.now(),
      pausado: false,
      finalizado: false,
    };

    guardarEstadoActivo();
    mostrarPantallaExamen();
    iniciarIntervaloTimer();
    renderizarPreguntaActual();
  }

  // --- Reanudación de examen pausado/interrumpido ---

  function hayExamenGuardado() {
    try {
      const guardado = MedIntStorage.get(CLAVE_EXAMEN_ACTIVO, null);
      return guardado && !guardado.finalizado ? guardado : null;
    } catch (err) {
      return null;
    }
  }

  function reanudarExamenGuardado() {
    const guardado = hayExamenGuardado();
    if (!guardado) return;
    examen = guardado;
    // Al reanudar, el reloj vuelve a arrancar desde "ahora"; el tiempo ya
    // transcurrido antes de la pausa/cierre queda en tiempoAcumuladoSegundosPrevio.
    examen.tiempoInicioMs = Date.now();
    examen.pausado = false;
    guardarEstadoActivo();
    mostrarPantallaExamen();
    iniciarIntervaloTimer();
    renderizarPreguntaActual();
  }

  function descartarExamenGuardado() {
    limpiarEstadoActivo();
    ocultarAvisoReanudacion();
  }

  // --- Cronómetro ---

  function segundosTranscurridos() {
    if (!examen) return 0;
    const enCurso = examen.pausado ? 0 : (Date.now() - examen.tiempoInicioMs) / 1000;
    return examen.tiempoAcumuladoSegundosPrevio + enCurso;
  }

  function iniciarIntervaloTimer() {
    detenerIntervaloTimer();
    intervaloTimer = setInterval(() => {
      if (!examen || examen.pausado || examen.finalizado) return;
      actualizarDisplayTiempo();

      if (examen.tiempoLimiteSegundos !== null) {
        const restante = examen.tiempoLimiteSegundos - segundosTranscurridos();
        if (restante <= 0) {
          finalizarExamen({ porTiempoAgotado: true });
        }
      }
    }, 1000);
  }

  function detenerIntervaloTimer() {
    if (intervaloTimer) {
      clearInterval(intervaloTimer);
      intervaloTimer = null;
    }
  }

  function actualizarDisplayTiempo() {
    const el = document.querySelector("[data-examen-tiempo]");
    if (!el || !examen) return;

    if (examen.tiempoLimiteSegundos !== null) {
      const restante = examen.tiempoLimiteSegundos - segundosTranscurridos();
      el.textContent = `⏱ ${formatearTiempo(restante)} restantes`;
      el.classList.toggle("examen-tiempo--critico", restante <= 60);
    } else {
      el.textContent = `⏱ ${formatearTiempo(segundosTranscurridos())} transcurridos`;
      el.classList.remove("examen-tiempo--critico");
    }
  }

  // --- Pausa ---

  function alternarPausa() {
    if (!examen) return;
    if (examen.pausado) {
      examen.tiempoInicioMs = Date.now();
      examen.pausado = false;
    } else {
      examen.tiempoAcumuladoSegundosPrevio = segundosTranscurridos();
      examen.pausado = true;
    }
    guardarEstadoActivo();
    actualizarBotonPausa();
  }

  function actualizarBotonPausa() {
    const btn = document.querySelector("[data-examen-pausar]");
    if (!btn || !examen) return;
    btn.textContent = examen.pausado ? "▶️ Reanudar" : "⏸️ Pausar";
  }

  // --- Navegación y respuesta (dentro del examen, sin revelar correcta/incorrecta) ---

  function renderizarPreguntaActual() {
    const banco = MedIntState.get().banco;
    const contPregunta = document.querySelector("[data-examen-pregunta]");
    if (!contPregunta || !examen) return;

    const idActual = examen.preguntasIds[examen.indiceActual];
    const pregunta = banco.find((q) => q.id === idActual);
    if (!pregunta) return;

    contPregunta.innerHTML = MedIntRenderPregunta.crearHTML(pregunta, {
      respuestaSeleccionada: examen.respuestas[idActual] || null,
      modo: "examen",
      permitirExplicacion: false,
    });

    const contProgreso = document.querySelector("[data-examen-progreso]");
    if (contProgreso) {
      contProgreso.textContent = `Pregunta ${examen.indiceActual + 1} de ${examen.preguntasIds.length}`;
    }

    const respondidas = Object.keys(examen.respuestas).length;
    const contRespondidas = document.querySelector("[data-examen-respondidas]");
    if (contRespondidas) {
      contRespondidas.textContent = `${respondidas} de ${examen.preguntasIds.length} respondidas`;
    }

    actualizarBotonesNavegacion();
    actualizarBotonPausa();
    actualizarDisplayTiempo();
  }

  function actualizarBotonesNavegacion() {
    const btnAnterior = document.querySelector("[data-examen-anterior]");
    const btnSiguiente = document.querySelector("[data-examen-siguiente]");
    if (btnAnterior) btnAnterior.disabled = examen.indiceActual === 0;
    if (btnSiguiente) btnSiguiente.disabled = examen.indiceActual >= examen.preguntasIds.length - 1;
  }

  function manejarClickEnPregunta(evento) {
    if (!examen || examen.pausado) return;
    const botonOpcion = evento.target.closest("[data-opcion]");
    const tarjeta = evento.target.closest("[data-pregunta-id]");
    if (!botonOpcion || !tarjeta) return;

    const idPregunta = tarjeta.dataset.preguntaId;
    examen.respuestas[idPregunta] = botonOpcion.dataset.opcion;
    guardarEstadoActivo();
    renderizarPreguntaActual();
  }

  function irASiguiente() {
    if (!examen || examen.pausado) return;
    if (examen.indiceActual < examen.preguntasIds.length - 1) {
      examen.indiceActual++;
      guardarEstadoActivo();
      renderizarPreguntaActual();
    }
  }

  function irAAnterior() {
    if (!examen || examen.pausado) return;
    if (examen.indiceActual > 0) {
      examen.indiceActual--;
      guardarEstadoActivo();
      renderizarPreguntaActual();
    }
  }

  // --- Finalización ---

  function finalizarExamen({ porTiempoAgotado = false } = {}) {
    if (!examen || examen.finalizado) return;

    if (!porTiempoAgotado) {
      const sinResponder = examen.preguntasIds.length - Object.keys(examen.respuestas).length;
      const mensaje =
        sinResponder > 0
          ? `Tienes ${sinResponder} pregunta(s) sin responder. ¿Confirmas que deseas finalizar el examen de todas formas? Esta acción no se puede deshacer.`
          : "¿Confirmas que deseas finalizar el examen? Esta acción no se puede deshacer.";
      if (!confirm(mensaje)) return;
    }

    detenerIntervaloTimer();
    examen.pausado = true; // congela el cronómetro antes de calcular el tiempo final
    const tiempoFinalSegundos = segundosTranscurridos();

    const banco = MedIntState.get().banco;
    let correctas = 0;
    examen.preguntasIds.forEach((id) => {
      const pregunta = banco.find((q) => q.id === id);
      if (pregunta && examen.respuestas[id] === pregunta.respuestaCorrecta) correctas++;
    });
    const total = examen.preguntasIds.length;
    const sinResponder = total - Object.keys(examen.respuestas).length;
    const puntaje = total > 0 ? Math.round((correctas / total) * 100) : 0;

    const intentoCompleto = {
      id: `intento-${Date.now()}`,
      fecha: new Date().toISOString(),
      configuracion: examen.configuracion,
      preguntasIds: examen.preguntasIds,
      respuestas: examen.respuestas,
      tiempoUsadoSegundos: Math.round(tiempoFinalSegundos),
      correctas,
      incorrectas: total - correctas,
      sinResponder,
      total,
      puntaje,
      porTiempoAgotado,
    };

    const intentos = MedIntStorage.get(CLAVE_INTENTOS, []);
    intentos.push(intentoCompleto);
    MedIntStorage.set(CLAVE_INTENTOS, intentos);

    limpiarEstadoActivo();
    if (typeof renderizarPanelResumen === "function") {
      renderizarPanelResumen(banco);
    }

    ultimoIntento = intentoCompleto;
    mostrarResultado(intentoCompleto, porTiempoAgotado);
    examen = null;
  }

  function mostrarResultado(intento, porTiempoAgotado) {
    ocultarPantallaExamen();
    toggle("[data-examen-vista-detalle]", false);
    const cont = document.querySelector("[data-examen-resultado]");
    if (!cont) return;

    cont.hidden = false;
    cont.innerHTML = `
      ${porTiempoAgotado ? '<p class="estado-vacio">⏱ El tiempo se agotó — el examen se entregó automáticamente.</p>' : ""}
      <div class="panel-resumen">
        <div class="stat-card">
          <span class="stat-card__valor">${intento.puntaje}%</span>
          <span class="stat-card__etiqueta">Puntaje</span>
        </div>
        <div class="stat-card">
          <span class="stat-card__valor">${intento.correctas}</span>
          <span class="stat-card__etiqueta">Correctas</span>
        </div>
        <div class="stat-card">
          <span class="stat-card__valor">${intento.incorrectas}</span>
          <span class="stat-card__etiqueta">Incorrectas / sin responder</span>
        </div>
        <div class="stat-card">
          <span class="stat-card__valor">${formatearTiempo(intento.tiempoUsadoSegundos)}</span>
          <span class="stat-card__etiqueta">Tiempo empleado</span>
        </div>
      </div>
      <div class="examen-resultado__acciones">
        <button type="button" class="btn btn--primario" data-examen-ver-correccion>🔍 Ver corrección detallada</button>
        <button type="button" class="btn btn--secundario" data-examen-ver-analisis>📊 Ver análisis de desempeño</button>
        <button type="button" class="btn btn--secundario" data-examen-nuevo>Configurar otro examen</button>
      </div>
    `;

    cont.querySelector("[data-examen-ver-correccion]")?.addEventListener("click", mostrarCorreccionDetallada);
    cont.querySelector("[data-examen-ver-analisis]")?.addEventListener("click", mostrarAnalisisDesempeno);
    cont.querySelector("[data-examen-nuevo]")?.addEventListener("click", () => {
      cont.hidden = true;
      mostrarPantallaConfiguracion();
    });
  }

  function mostrarCorreccionDetallada() {
    if (!ultimoIntento) return;
    const contResultado = document.querySelector("[data-examen-resultado]");
    const contDetalle = document.querySelector("[data-examen-vista-detalle]");
    if (!contResultado || !contDetalle) return;

    contResultado.hidden = true;
    contDetalle.hidden = false;
    MedIntCorreccion.render(ultimoIntento, contDetalle, () => {
      contDetalle.hidden = true;
      contResultado.hidden = false;
    });
  }

  function mostrarAnalisisDesempeno() {
    const contResultado = document.querySelector("[data-examen-resultado]");
    const contDetalle = document.querySelector("[data-examen-vista-detalle]");
    if (!contResultado || !contDetalle) return;

    contResultado.hidden = true;
    contDetalle.hidden = false;
    MedIntAnalisis.render(contDetalle, () => {
      contDetalle.hidden = true;
      contResultado.hidden = false;
    });
  }

  function mostrarAnalisisDesdeConfig() {
    const contDetalle = document.querySelector("[data-examen-vista-detalle]");
    if (!contDetalle) return;
    contDetalle.hidden = false;
    MedIntAnalisis.render(contDetalle, () => {
      contDetalle.hidden = true;
      mostrarPantallaConfiguracion();
    });
  }

  // --- Transiciones de pantalla dentro de la sección Examen ---

  function mostrarPantallaConfiguracion() {
    toggle("[data-examen-config]", true);
    toggle("[data-examen-panel-progreso]", false);
    toggle("[data-examen-pregunta]", false);
    toggle("[data-examen-resultado]", false);
    toggle("[data-examen-vista-detalle]", false);
    poblarSelectoresConfig();
    verificarExamenGuardadoParaAviso();
  }

  function mostrarPantallaExamen() {
    toggle("[data-examen-config]", false);
    toggle("[data-examen-panel-progreso]", true);
    toggle("[data-examen-pregunta]", true);
    toggle("[data-examen-resultado]", false);
    toggle("[data-examen-vista-detalle]", false);
    ocultarAvisoReanudacion();
  }

  function ocultarPantallaExamen() {
    toggle("[data-examen-panel-progreso]", false);
    toggle("[data-examen-pregunta]", false);
  }

  function toggle(selector, visible) {
    const el = document.querySelector(selector);
    if (el) el.hidden = !visible;
  }

  function verificarExamenGuardadoParaAviso() {
    const guardado = hayExamenGuardado();
    const aviso = document.querySelector("[data-examen-aviso-reanudar]");
    if (!aviso) return;
    aviso.hidden = !guardado;
  }

  function ocultarAvisoReanudacion() {
    const aviso = document.querySelector("[data-examen-aviso-reanudar]");
    if (aviso) aviso.hidden = true;
  }

  // --- Inicio del módulo ---

  function iniciar() {
    const seccion = document.querySelector("[data-seccion='examen']");
    if (!seccion) return;

    document.querySelector("[data-examen-iniciar]")?.addEventListener("click", iniciarExamenNuevo);
    document.querySelector("[data-examen-reanudar]")?.addEventListener("click", reanudarExamenGuardado);
    document.querySelector("[data-examen-descartar]")?.addEventListener("click", descartarExamenGuardado);
    document.querySelector("[data-examen-pausar]")?.addEventListener("click", alternarPausa);
    document.querySelector("[data-examen-anterior]")?.addEventListener("click", irAAnterior);
    document.querySelector("[data-examen-siguiente]")?.addEventListener("click", irASiguiente);
    document.querySelector("[data-examen-finalizar]")?.addEventListener("click", () => finalizarExamen());
    document.querySelector("[data-examen-pregunta]")?.addEventListener("click", manejarClickEnPregunta);
    document.querySelector("[data-examen-config-ver-analisis]")?.addEventListener("click", () => {
      toggle("[data-examen-config]", false);
      mostrarAnalisisDesdeConfig();
    });

    const checkTemporizador = document.querySelector("[data-examen-temporizador-check]");
    const inputMinutos = document.querySelector("[data-examen-temporizador-minutos]");
    if (checkTemporizador && inputMinutos) {
      checkTemporizador.addEventListener("change", () => {
        inputMinutos.disabled = !checkTemporizador.checked;
      });
    }

    mostrarPantallaConfiguracion();
  }

  return { iniciar };
})();
