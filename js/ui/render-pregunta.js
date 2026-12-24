/**
 * ui/render-pregunta.js
 * ------------------------------------------------------------------
 * Única fuente de HTML para una pregunta (Estudio, Examen, Corrección).
 *
 * `orden` es un arreglo con las letras ORIGINALES del banco en el
 * orden en que se muestran. En pantalla siempre se lee A-E de arriba
 * abajo; `data-opcion` conserva la letra original, que es la que se
 * guarda y se corrige. Así la respuesta correcta no cae siempre en la
 * misma posición y los exámenes ya guardados siguen siendo válidos.
 * ------------------------------------------------------------------
 */
const MedIntRenderPregunta = (function () {
  const LETRAS = ["A", "B", "C", "D", "E"];
  const esc = MedIntUtil.escapar;
  const CLASE_NIVEL = { Básico: "badge--nivel-basico", Intermedio: "badge--nivel-intermedio", Avanzado: "badge--nivel-avanzado" };

  const nuevoOrden = () => MedIntUtil.barajar(LETRAS);

  function crearHTML(pregunta, estado) {
    const {
      mostrarExplicacion = false,
      respuestaSeleccionada = null,
      favorita = false,
      dificil = false,
      repasar = false,
      modo = "estudio",
      orden = LETRAS,
      ocultarOpciones = false,
      señalada = false,
    } = estado || {};

    const enExamen = modo === "examen";
    const resuelta = modo === "revision" || (modo === "estudio" && (respuestaSeleccionada !== null || mostrarExplicacion));
    const visible = (letra) => LETRAS[orden.indexOf(letra)];

    const opcionesHTML = orden
      .map((letra, i) => {
        const correcta = letra === pregunta.respuestaCorrecta;
        const elegida = letra === respuestaSeleccionada;
        let clase = "opcion-item";
        let nota = "";
        if (resuelta && correcta) {
          clase += " opcion-item--correcta";
          nota = elegida ? "Su respuesta, correcta" : "Correcta";
        } else if (resuelta && elegida) {
          clase += " opcion-item--incorrecta";
          nota = "Su respuesta";
        } else if (elegida) clase += " opcion-item--seleccionada";
        return `
        <button type="button" class="${clase}" data-opcion="${letra}" ${resuelta ? "disabled" : `aria-pressed="${elegida}"`}>
          <span class="opcion-item__letra">${LETRAS[i]}</span>
          <span class="opcion-item__texto">${esc(pregunta.opciones[letra])}${nota ? `<span class="opcion-item__nota">${nota}</span>` : ""}</span>
        </button>`;
      })
      .join("");

    const explicacionHTML =
      !enExamen && mostrarExplicacion
        ? `
      <div class="explicacion-panel" data-explicacion tabindex="-1">
        ${
          modo === "estudio" && respuestaSeleccionada
            ? `<p class="veredicto ${respuestaSeleccionada === pregunta.respuestaCorrecta ? "veredicto--bien" : "veredicto--mal"}" role="status">${
                respuestaSeleccionada === pregunta.respuestaCorrecta
                  ? "Correcto."
                  : `La respuesta correcta es la ${visible(pregunta.respuestaCorrecta)}. Esta pregunta volverá en el repaso.`
              }</p>`
            : ""
        }
        <h4>Explicación</h4>
        <p>${esc(pregunta.explicacion)}</p>
        <h4>Por qué no son las otras</h4>
        <ul class="distractores-lista">${orden
          .filter((l) => l !== pregunta.respuestaCorrecta)
          .map((l) => `<li><strong>${visible(l)}.</strong> ${esc(pregunta.justificacionDistractores[l])}</li>`)
          .join("")}</ul>
        <h4>Para recordar</h4>
        <ul class="pearls-lista">${pregunta.pearls.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
        <h4>Referencias</h4>
        <ul class="referencias-lista">${pregunta.referencias
          .map(
            (r) =>
              `<li>${esc(r.guia)}. ${esc(r.organizacion)}, ${esc(r.anio)}.${r.comentario ? ` <span class="referencia-comentario">${esc(r.comentario)}</span>` : ""}</li>`
          )
          .join("")}</ul>
      </div>`
        : "";

    const marca = (accion, activa, texto) =>
      `<button type="button" class="btn-marca ${activa ? "activo" : ""}" data-accion="${accion}" aria-pressed="${activa}">${texto}</button>`;

    const accionesHTML = enExamen
      ? marca("señalar", señalada, señalada ? "Señalada para revisar" : "Señalar para revisar")
      : marca("favorito", favorita, "Favorita") +
        marca("dificil", dificil, "Difícil") +
        marca("repasar", repasar, "Repasar") +
        (modo === "estudio" && !ocultarOpciones && respuestaSeleccionada === null
          ? `<button type="button" class="btn btn--secundario btn--chico" data-accion="toggle-explicacion">${mostrarExplicacion ? "Ocultar respuesta" : "Ver respuesta sin contestar"}</button>`
          : "");

    return `
      <article class="pregunta-card" data-pregunta-id="${esc(pregunta.id)}">
        <header class="pregunta-card__header">
          ${
            enExamen
              ? `<span class="badge badge--neutro">${esc(pregunta.especialidad)}</span>`
              : `<span class="badge badge--neutro">${esc(pregunta.especialidad)}</span>
          <span class="badge ${CLASE_NIVEL[pregunta.nivel] || ""}">${esc(pregunta.nivel)}</span>
          <span class="pregunta-card__tema">${ocultarOpciones ? "" : esc(pregunta.tema)}</span>`
          }
          <span class="pregunta-card__id">${esc(pregunta.id)}</span>
        </header>
        <p class="pregunta-card__enunciado">${esc(pregunta.enunciado)}</p>
        ${
          ocultarOpciones
            ? `<div class="recordar"><p>Piense su respuesta antes de seguir.</p><button type="button" class="btn btn--primario" data-accion="ver-opciones">Ver opciones</button></div>`
            : `<div class="opciones-lista">${opcionesHTML}</div>`
        }
        <div class="pregunta-card__acciones">${accionesHTML}</div>
        ${explicacionHTML}
      </article>`;
  }

  return { crearHTML, nuevoOrden, LETRAS };
})();
