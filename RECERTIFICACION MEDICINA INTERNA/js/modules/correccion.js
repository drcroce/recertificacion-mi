/**
 * modules/correccion.js
 * ------------------------------------------------------------------
 * Revisión detallada de un intento de examen ya finalizado. Reutiliza
 * ui/render-pregunta.js en modo 'revision' (agregado en esta fase),
 * que siempre muestra cuál era la respuesta correcta y cuál marcó el
 * usuario, incluso en preguntas sin responder — sin duplicar la
 * lógica de renderizado de la tarjeta de pregunta.
 *
 * Este módulo no gestiona su propia sección de la app: recibe un
 * contenedor DOM y un intento, y se encarga de dibujarse dentro de
 * ese contenedor. Quien lo invoca (modules/examen.js) decide cuándo
 * mostrarlo y qué hacer al volver.
 * ------------------------------------------------------------------
 */

const MedIntCorreccion = (function () {
  /**
   * @param {object} intento - objeto de intento guardado en progreso:intentos
   * @param {HTMLElement} contenedor - elemento donde se dibuja la revisión
   * @param {Function} onVolver - callback al hacer clic en "Volver"
   */
  function render(intento, contenedor, onVolver) {
    const banco = MedIntState.get().banco;
    let soloIncorrectas = false;

    function dibujar() {
      const favoritas = new Set(MedIntStorage.get("progreso:favoritas", []));
      const dificiles = new Set(MedIntStorage.get("progreso:dificiles", []));
      const repasar = new Set(MedIntStorage.get("progreso:repasar", []));

      const preguntasHTML = intento.preguntasIds
        .map((id) => {
          const pregunta = banco.find((q) => q.id === id);
          if (!pregunta) return "";

          const respuestaUsuario = intento.respuestas[id] || null;
          const esCorrecta = respuestaUsuario === pregunta.respuestaCorrecta;

          if (soloIncorrectas && esCorrecta) return "";

          return MedIntRenderPregunta.crearHTML(pregunta, {
            respuestaSeleccionada: respuestaUsuario,
            mostrarExplicacion: true,
            modo: "revision",
            favorita: favoritas.has(id),
            dificil: dificiles.has(id),
            repasar: repasar.has(id),
          });
        })
        .join("");

      const fecha = new Date(intento.fecha).toLocaleString("es-EC", {
        dateStyle: "medium",
        timeStyle: "short",
      });

      contenedor.innerHTML = `
        <div class="correccion-header">
          <div>
            <h3>Revisión detallada</h3>
            <p class="correccion-header__meta">${fecha} — ${intento.correctas}/${intento.total} correctas (${intento.puntaje}%)</p>
          </div>
          <button type="button" class="btn btn--secundario" data-correccion-volver>← Volver al resultado</button>
        </div>
        <label class="correccion-filtro">
          <input type="checkbox" data-correccion-solo-incorrectas ${soloIncorrectas ? "checked" : ""} />
          Mostrar solo incorrectas o sin responder
        </label>
        <div class="correccion-lista">
          ${preguntasHTML || '<p class="estado-vacio">No hay preguntas incorrectas en este filtro — buen trabajo.</p>'}
        </div>
      `;

      contenedor
        .querySelector("[data-correccion-solo-incorrectas]")
        .addEventListener("change", (e) => {
          soloIncorrectas = e.target.checked;
          dibujar();
        });

      contenedor.querySelector("[data-correccion-volver]").addEventListener("click", onVolver);

      // Permite marcar favorita/difícil/repasar directamente desde la revisión,
      // igual que en Modo Estudio (delegación de eventos sobre el contenedor).
      contenedor.querySelectorAll("[data-pregunta-id]").forEach((tarjeta) => {
        tarjeta.addEventListener("click", (evento) => {
          const boton = evento.target.closest("[data-accion]");
          if (!boton) return;
          const accion = boton.dataset.accion;
          const idPregunta = tarjeta.dataset.preguntaId;
          const claves = {
            favorito: "progreso:favoritas",
            dificil: "progreso:dificiles",
            repasar: "progreso:repasar",
          };
          if (!claves[accion]) return;

          const set = new Set(MedIntStorage.get(claves[accion], []));
          if (set.has(idPregunta)) set.delete(idPregunta);
          else set.add(idPregunta);
          MedIntStorage.set(claves[accion], Array.from(set));

          if (typeof renderizarPanelResumen === "function") {
            renderizarPanelResumen(banco);
          }
          dibujar();
        });
      });
    }

    dibujar();
  }

  return { render };
})();
