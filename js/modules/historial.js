/**
 * modules/historial.js
 * ------------------------------------------------------------------
 * Sección Historial: tabla de todos los intentos + las gráficas
 * mínimas pedidas (curva de progreso, evolución por tema, comparación
 * entre intentos, radar de fortalezas, mapa de calor por especialidad),
 * todas construidas con ui/render-graficas.js (SVG nativo).
 *
 * Se re-renderiza automáticamente cada vez que el router notifica que
 * la sección "historial" se volvió visible (evento
 * 'medint:seccion-cambiada'), para reflejar exámenes nuevos sin
 * necesidad de recargar la página.
 * ------------------------------------------------------------------
 */

const MedIntHistorial = (function () {
  const CLAVE_INTENTOS = "progreso:intentos";
  const MAX_ESPECIALIDADES_EVOLUCION = 6; // evita saturar la gráfica de líneas

  function obtenerIntentos() {
    return MedIntStorage.get(CLAVE_INTENTOS, []);
  }

  function formatearFechaCorta(iso) {
    return new Date(iso).toLocaleDateString("es-EC", { day: "2-digit", month: "short" });
  }

  function formatearFechaHora(iso) {
    return new Date(iso).toLocaleString("es-EC", { dateStyle: "medium", timeStyle: "short" });
  }

  function formatearDuracion(segundos) {
    const mm = String(Math.floor(segundos / 60)).padStart(2, "0");
    const ss = String(Math.floor(segundos % 60)).padStart(2, "0");
    return `${mm}:${ss}`;
  }

  /** Acumula aciertos/total por especialidad a partir de un conjunto de intentos. */
  function calcularStatsEspecialidad(intentos, banco) {
    const stats = {};
    intentos.forEach((intento) => {
      intento.preguntasIds.forEach((id) => {
        const pregunta = banco.find((q) => q.id === id);
        if (!pregunta) return;
        if (!stats[pregunta.especialidad]) stats[pregunta.especialidad] = { correctas: 0, total: 0 };
        stats[pregunta.especialidad].total++;
        if (intento.respuestas[id] === pregunta.respuestaCorrecta) stats[pregunta.especialidad].correctas++;
      });
    });
    return stats;
  }

  // --- Secciones individuales de la vista ---

  function renderizarTabla(intentos) {
    if (intentos.length === 0) {
      return '<p class="estado-vacio">Todavía no has completado ningún examen. Los resultados aparecerán aquí automáticamente.</p>';
    }

    const filas = intentos
      .slice()
      .reverse() // más reciente primero
      .map(
        (i) => `
        <tr>
          <td>${formatearFechaHora(i.fecha)}</td>
          <td>${i.puntaje}%</td>
          <td>${i.correctas}/${i.total}</td>
          <td>${formatearDuracion(i.tiempoUsadoSegundos)}</td>
          <td>${i.configuracion.especialidad || "Todas"}</td>
        </tr>`
      )
      .join("");

    return `
      <table class="analisis-tabla historial-tabla">
        <thead>
          <tr><th>Fecha</th><th>Puntaje</th><th>Correctas</th><th>Tiempo</th><th>Especialidad</th></tr>
        </thead>
        <tbody>${filas}</tbody>
      </table>`;
  }

  function renderizarCurvaProgreso(intentos) {
    if (intentos.length < 2) {
      return '<p class="estado-vacio">Se necesitan al menos 2 exámenes para trazar una curva de progreso.</p>';
    }
    return MedIntGraficas.lineas({
      titulo: "Curva de progreso (puntaje por intento)",
      series: [{ nombre: "Puntaje", valores: intentos.map((i) => i.puntaje) }],
      etiquetasX: intentos.map((i) => formatearFechaCorta(i.fecha)),
      yMax: 100,
    });
  }

  function renderizarComparacionIntentos(intentos) {
    if (intentos.length === 0) {
      return '<p class="estado-vacio">Aún no hay intentos para comparar.</p>';
    }
    const ultimos = intentos.slice(-10); // los últimos 10, para no saturar el eje X
    return MedIntGraficas.barras({
      titulo: "Comparación entre los últimos intentos",
      etiquetas: ultimos.map((i) => formatearFechaCorta(i.fecha)),
      valores: ultimos.map((i) => i.puntaje),
      yMax: 100,
    });
  }

  function renderizarRadarFortalezas(intentos, banco) {
    const stats = calcularStatsEspecialidad(intentos, banco);
    const entradas = Object.entries(stats);
    if (entradas.length < 3) {
      return '<p class="estado-vacio">Se necesitan al menos 3 especialidades distintas evaluadas para dibujar el radar.</p>';
    }
    return MedIntGraficas.radar({
      titulo: "Radar de fortalezas por especialidad",
      etiquetas: entradas.map(([esp]) => esp),
      valores: entradas.map(([, s]) => Math.round((s.correctas / s.total) * 100)),
    });
  }

  function renderizarMapaCalor(intentos, banco) {
    const stats = calcularStatsEspecialidad(intentos, banco);
    const entradas = Object.entries(stats).sort((a, b) => a[1].correctas / a[1].total - b[1].correctas / b[1].total);
    if (entradas.length === 0) {
      return '<p class="estado-vacio">Aún no hay datos suficientes para el mapa de calor.</p>';
    }
    return MedIntGraficas.mapaCalor({
      titulo: "Mapa de calor por especialidad",
      items: entradas.map(([esp, s]) => ({
        etiqueta: esp,
        valor: Math.round((s.correctas / s.total) * 100),
      })),
    });
  }

  /**
   * Evolución por tema: para cada una de las especialidades más
   * evaluadas, calcula el % de acierto ACUMULADO hasta cada intento
   * (no solo el de ese intento aislado), para mostrar cómo cambia el
   * dominio de cada tema a medida que avanzas en tus exámenes.
   */
  function renderizarEvolucionPorTema(intentos, banco) {
    if (intentos.length < 2) {
      return '<p class="estado-vacio">Se necesitan al menos 2 exámenes para trazar la evolución por tema.</p>';
    }

    const statsGlobal = calcularStatsEspecialidad(intentos, banco);
    const especialidadesTop = Object.entries(statsGlobal)
      .sort((a, b) => b[1].total - a[1].total)
      .slice(0, MAX_ESPECIALIDADES_EVOLUCION)
      .map(([esp]) => esp);

    if (especialidadesTop.length === 0) {
      return '<p class="estado-vacio">Aún no hay datos suficientes para la evolución por tema.</p>';
    }

    const series = especialidadesTop.map((esp) => {
      const valores = [];
      const acumulado = { correctas: 0, total: 0 };
      intentos.forEach((intento) => {
        intento.preguntasIds.forEach((id) => {
          const pregunta = banco.find((q) => q.id === id);
          if (!pregunta || pregunta.especialidad !== esp) return;
          acumulado.total++;
          if (intento.respuestas[id] === pregunta.respuestaCorrecta) acumulado.correctas++;
        });
        valores.push(acumulado.total > 0 ? Math.round((acumulado.correctas / acumulado.total) * 100) : 0);
      });
      return { nombre: esp, valores };
    });

    return MedIntGraficas.lineas({
      titulo: "Evolución del acierto acumulado por especialidad",
      series,
      etiquetasX: intentos.map((i) => formatearFechaCorta(i.fecha)),
      yMax: 100,
    });
  }

  // --- Reset ---

  function manejarReset() {
    const confirmado = confirm(
      "Esto borrará permanentemente todo tu historial de exámenes (puntajes, tiempos, gráficas). Tus favoritas, difíciles y preguntas para repasar NO se verán afectadas. ¿Confirmas que deseas continuar? Esta acción no se puede deshacer."
    );
    if (!confirmado) return;

    MedIntStorage.remove(CLAVE_INTENTOS);
    if (typeof renderizarPanelResumen === "function") {
      renderizarPanelResumen(MedIntState.get().banco);
    }
    renderizar();
  }

  // --- Render principal ---

  function renderizar() {
    const contenedor = document.querySelector("[data-historial-contenido]");
    if (!contenedor) return;

    const intentos = obtenerIntentos();
    const banco = MedIntState.get().banco;

    contenedor.innerHTML = `
      <div class="historial-acciones">
        <button type="button" class="btn btn--secundario" data-historial-reset>🗑️ Reiniciar historial de exámenes</button>
      </div>

      <h3>Tus intentos</h3>
      ${renderizarTabla(intentos)}

      <h3>Gráficas</h3>
      <div class="historial-graficas">
        ${renderizarCurvaProgreso(intentos)}
        ${renderizarComparacionIntentos(intentos)}
        ${renderizarEvolucionPorTema(intentos, banco)}
        ${renderizarRadarFortalezas(intentos, banco)}
        ${renderizarMapaCalor(intentos, banco)}
      </div>
    `;

    contenedor.querySelector("[data-historial-reset]")?.addEventListener("click", manejarReset);
  }

  function iniciar() {
    const seccion = document.querySelector("[data-seccion='historial']");
    if (!seccion) return;

    renderizar(); // primer render, aunque la sección esté oculta al arrancar

    window.addEventListener("medint:seccion-cambiada", (evento) => {
      if (evento.detail && evento.detail.seccion === "historial") {
        renderizar(); // refresca con datos actualizados cada vez que se visita
      }
    });
  }

  return { iniciar };
})();
