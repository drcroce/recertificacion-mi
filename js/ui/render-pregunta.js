/**
 * ui/render-pregunta.js
 * ------------------------------------------------------------------
 * Genera el HTML de una tarjeta de pregunta a partir de un objeto
 * pregunta (schema de data/schema.js) y un estado de UI. Es un
 * renderer puro (recibe datos, devuelve HTML string) para poder
 * reutilizarse sin cambios en el Modo Examen (Fase 6), donde la
 * lógica de qué pasa al responder es distinta (no se revela la
 * respuesta correcta hasta el final), pero la tarjeta visual es la
 * misma.
 *
 * Los botones de acción usan atributos data-* para que el módulo que
 * llama (estudio.js) pueda delegar eventos sin tener que volver a
 * enlazar listeners en cada re-render.
 * ------------------------------------------------------------------
 */

const MedIntRenderPregunta = (function () {
  const OPCIONES = ["A", "B", "C", "D", "E"];

  function claseNivel(nivel) {
    const mapa = {
      Básico: "badge--nivel-basico",
      Intermedio: "badge--nivel-intermedio",
      Avanzado: "badge--nivel-avanzado",
    };
    return mapa[nivel] || "";
  }

  function escapar(texto) {
    const div = document.createElement("div");
    div.textContent = texto;
    return div.innerHTML;
  }

  /**
   * @param {object} pregunta - objeto validado contra data/schema.js
   * @param {object} estado - { mostrarExplicacion, respuestaSeleccionada, favorita, dificil, repasar, modo, permitirExplicacion }
   *   modo: 'estudio' (revela correcta/incorrecta al seleccionar) | 'examen' (no revela hasta corregir) | 'revision' (post-examen: siempre muestra correcta/incorrecta, incluso sin respuesta)
   */
  function crearHTML(pregunta, estado) {
    const {
      mostrarExplicacion = false,
      respuestaSeleccionada = null,
      favorita = false,
      dificil = false,
      repasar = false,
      modo = "estudio",
      permitirExplicacion = modo !== "examen",
    } = estado || {};

    const modoRevision = modo === "revision";
    const yaRespondida = (modo === "estudio" && respuestaSeleccionada !== null) || modoRevision;

    const opcionesHTML = OPCIONES.map((letra) => {
      const esCorrecta = letra === pregunta.respuestaCorrecta;
      const esSeleccionada = letra === respuestaSeleccionada;

      let clases = "opcion-item";
      if (yaRespondida) {
        if (esCorrecta) clases += " opcion-item--correcta";
        else if (esSeleccionada) clases += " opcion-item--incorrecta";
      } else if (esSeleccionada) {
        clases += " opcion-item--seleccionada";
      }

      return `
        <button type="button" class="${clases}" data-opcion="${letra}" ${yaRespondida ? "disabled" : ""}>
          <span class="opcion-item__letra">${letra}</span>
          <span class="opcion-item__texto">${escapar(pregunta.opciones[letra])}</span>
        </button>`;
    }).join("");

    const distractoresHTML = OPCIONES.filter((l) => l !== pregunta.respuestaCorrecta)
      .map(
        (letra) => `
        <li><strong>${letra}.</strong> ${escapar(pregunta.justificacionDistractores[letra])}</li>`
      )
      .join("");

    const pearlsHTML = pregunta.pearls.map((p) => `<li>${escapar(p)}</li>`).join("");

    const referenciasHTML = pregunta.referencias
      .map(
        (ref) =>
          `<li><strong>${escapar(ref.guia)}</strong> — ${escapar(ref.organizacion)}, ${escapar(String(ref.anio))}${
            ref.comentario ? `<br><span class="referencia-comentario">${escapar(ref.comentario)}</span>` : ""
          }</li>`
      )
      .join("");

    const explicacionHTML = permitirExplicacion && mostrarExplicacion
      ? `
      <div class="explicacion-panel">
        <h4>Explicación</h4>
        <p>${escapar(pregunta.explicacion)}</p>

        <h4>Por qué las otras opciones son incorrectas</h4>
        <ul class="distractores-lista">${distractoresHTML}</ul>

        <h4>Pearls clínicos</h4>
        <ul class="pearls-lista">${pearlsHTML}</ul>

        <h4>Referencias</h4>
        <ul class="referencias-lista">${referenciasHTML}</ul>
      </div>`
      : "";

    const botonExplicacionHTML = permitirExplicacion
      ? `
          <button type="button" class="btn btn--secundario" data-accion="toggle-explicacion">
            ${mostrarExplicacion ? "Ocultar explicación" : "Mostrar explicación"}
          </button>`
      : "";

    return `
      <article class="pregunta-card" data-pregunta-id="${escapar(pregunta.id)}">
        <header class="pregunta-card__header">
          <span class="badge ${claseNivel(pregunta.nivel)}">${escapar(pregunta.nivel)}</span>
          <span class="badge badge--neutro">${escapar(pregunta.especialidad)}</span>
          <span class="badge badge--neutro">${escapar(pregunta.tipo)}</span>
          <span class="pregunta-card__tema">${escapar(pregunta.tema)}</span>
        </header>

        <p class="pregunta-card__enunciado">${escapar(pregunta.enunciado)}</p>

        <div class="opciones-lista">${opcionesHTML}</div>

        <div class="pregunta-card__acciones">
          <button type="button" class="btn-marca ${favorita ? "activo" : ""}" data-accion="favorito" title="Favorita">
            ${favorita ? "⭐" : "☆"} Favorita
          </button>
          <button type="button" class="btn-marca ${dificil ? "activo" : ""}" data-accion="dificil" title="Difícil">
            ⚠️ Difícil
          </button>
          <button type="button" class="btn-marca ${repasar ? "activo" : ""}" data-accion="repasar" title="Para repasar">
            📌 Repasar
          </button>
          ${botonExplicacionHTML}
        </div>

        ${explicacionHTML}
      </article>`;
  }

  return { crearHTML };
})();
