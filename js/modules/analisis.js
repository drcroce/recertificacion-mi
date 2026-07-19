/**
 * modules/analisis.js
 * ------------------------------------------------------------------
 * Analiza TODOS los intentos de examen guardados (progreso:intentos)
 * para detectar:
 *   - Temas/especialidades débiles y fuertes (% de acierto acumulado).
 *   - Tipo de pregunta donde más se falla (diagnóstico, tratamiento, etc.).
 *   - Nivel de dificultad con más errores.
 *   - Tendencia general (mejorando/empeorando/estable) comparando la
 *     primera mitad de los intentos contra la segunda mitad.
 *   - Un plan de estudio sugerido, priorizando las especialidades más
 *     débiles.
 *
 * Igual que correccion.js, este módulo no gestiona su propia sección:
 * se dibuja dentro del contenedor que le pase quien lo invoque.
 * ------------------------------------------------------------------
 */

const MedIntAnalisis = (function () {
  const UMBRAL_DEBIL = 70;
  const UMBRAL_FUERTE = 85;

  function calcular() {
    const banco = MedIntState.get().banco;
    const intentos = MedIntStorage.get("progreso:intentos", []);

    const statsEspecialidad = {};
    const statsTipo = {}; // solo cuenta errores, para detectar el tipo predominante
    const statsNivel = {};

    intentos.forEach((intento) => {
      intento.preguntasIds.forEach((id) => {
        const pregunta = banco.find((q) => q.id === id);
        if (!pregunta) return;

        const respuesta = intento.respuestas[id];
        const esCorrecta = respuesta === pregunta.respuestaCorrecta;

        if (!statsEspecialidad[pregunta.especialidad]) {
          statsEspecialidad[pregunta.especialidad] = { correctas: 0, total: 0 };
        }
        statsEspecialidad[pregunta.especialidad].total++;
        if (esCorrecta) statsEspecialidad[pregunta.especialidad].correctas++;

        if (!statsNivel[pregunta.nivel]) {
          statsNivel[pregunta.nivel] = { correctas: 0, total: 0 };
        }
        statsNivel[pregunta.nivel].total++;
        if (esCorrecta) statsNivel[pregunta.nivel].correctas++;

        if (!esCorrecta) {
          statsTipo[pregunta.tipo] = (statsTipo[pregunta.tipo] || 0) + 1;
        }
      });
    });

    let tendencia = "Datos insuficientes";
    if (intentos.length >= 2) {
      const mitad = Math.floor(intentos.length / 2);
      const promedio = (arr) => arr.reduce((s, i) => s + i.puntaje, 0) / arr.length;
      const avgPrimera = promedio(intentos.slice(0, mitad));
      const avgSegunda = promedio(intentos.slice(mitad));
      const diferencia = avgSegunda - avgPrimera;

      if (diferencia >= 5) tendencia = "📈 Mejorando";
      else if (diferencia <= -5) tendencia = "📉 Empeorando";
      else tendencia = "➡️ Estable";
    }

    return { statsEspecialidad, statsTipo, statsNivel, tendencia, totalIntentos: intentos.length };
  }

  function clasificarPrioridad(pct) {
    if (pct < 60) return "Alta";
    if (pct < UMBRAL_DEBIL) return "Media";
    return "Baja";
  }

  function render(contenedor, onVolver) {
    const datos = calcular();

    if (datos.totalIntentos === 0) {
      contenedor.innerHTML = `
        <p class="estado-vacio">Aún no hay exámenes registrados para generar un análisis. Completa al menos un examen primero.</p>
        <button type="button" class="btn btn--secundario" data-analisis-volver>← Volver</button>
      `;
      contenedor.querySelector("[data-analisis-volver]").addEventListener("click", onVolver);
      return;
    }

    const filasEspecialidad = Object.entries(datos.statsEspecialidad)
      .map(([esp, s]) => ({
        especialidad: esp,
        pct: Math.round((s.correctas / s.total) * 100),
        total: s.total,
      }))
      .sort((a, b) => a.pct - b.pct);

    const debiles = filasEspecialidad.filter((f) => f.pct < UMBRAL_DEBIL);
    const fuertes = filasEspecialidad.filter((f) => f.pct >= UMBRAL_FUERTE);

    const tipoErrorPredominante = Object.entries(datos.statsTipo).sort((a, b) => b[1] - a[1])[0];

    const nivelesConDatos = Object.entries(datos.statsNivel).map(([nivel, s]) => ({
      nivel,
      pct: Math.round((s.correctas / s.total) * 100),
    }));
    const nivelPeor = nivelesConDatos.sort((a, b) => a.pct - b.pct)[0];

    const filasTablaHTML = filasEspecialidad
      .map(
        (f) => `
        <tr>
          <td>${f.especialidad}</td>
          <td>${f.pct}%</td>
          <td>${f.total}</td>
          <td><span class="badge badge--prioridad-${clasificarPrioridad(f.pct).toLowerCase()}">${clasificarPrioridad(f.pct)}</span></td>
        </tr>`
      )
      .join("");

    const planEstudioHTML =
      debiles.length > 0
        ? `<ul>${debiles
            .map(
              (f) =>
                `<li><strong>${f.especialidad}</strong> — ${f.pct}% de acierto (prioridad ${clasificarPrioridad(f.pct)}). Repasar en Modo Estudio filtrando por esta especialidad.</li>`
            )
            .join("")}</ul>`
        : `<p class="estado-vacio">No se detectaron especialidades con desempeño débil (menos de ${UMBRAL_DEBIL}%) — buen trabajo. Continúa reforzando con exámenes mixtos.</p>`;

    contenedor.innerHTML = `
      <div class="analisis-header">
        <h3>Análisis de desempeño</h3>
        <button type="button" class="btn btn--secundario" data-analisis-volver>← Volver</button>
      </div>
      <p class="analisis-header__meta">Basado en ${datos.totalIntentos} examen(es) registrado(s).</p>

      <div class="panel-resumen">
        <div class="stat-card">
          <span class="stat-card__valor">${debiles.length}</span>
          <span class="stat-card__etiqueta">Especialidades débiles (&lt;${UMBRAL_DEBIL}%)</span>
        </div>
        <div class="stat-card">
          <span class="stat-card__valor">${fuertes.length}</span>
          <span class="stat-card__etiqueta">Especialidades fuertes (≥${UMBRAL_FUERTE}%)</span>
        </div>
        <div class="stat-card">
          <span class="stat-card__valor">${nivelPeor ? nivelPeor.nivel : "—"}</span>
          <span class="stat-card__etiqueta">Nivel con más errores</span>
        </div>
        <div class="stat-card">
          <span class="stat-card__valor">${datos.tendencia}</span>
          <span class="stat-card__etiqueta">Tendencia</span>
        </div>
      </div>

      ${
        tipoErrorPredominante
          ? `<p>Tipo de pregunta donde más fallas: <strong>${tipoErrorPredominante[0]}</strong> (${tipoErrorPredominante[1]} error${tipoErrorPredominante[1] === 1 ? "" : "es"}).</p>`
          : ""
      }

      <h4>Desempeño por especialidad</h4>
      <table class="analisis-tabla">
        <thead>
          <tr><th>Especialidad</th><th>% Acierto</th><th>Preguntas</th><th>Prioridad de estudio</th></tr>
        </thead>
        <tbody>${filasTablaHTML}</tbody>
      </table>

      <h4>Plan de estudio sugerido</h4>
      ${planEstudioHTML}
    `;

    contenedor.querySelector("[data-analisis-volver]").addEventListener("click", onVolver);
  }

  return { render };
})();
