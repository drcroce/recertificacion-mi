/**
 * ui/fullscreen-toggle.js
 * ------------------------------------------------------------------
 * Alterna pantalla completa sobre todo el documento usando la
 * Fullscreen API estándar. Útil para sesiones de estudio/examen sin
 * distracciones de la barra del navegador.
 *
 * Se actualiza el texto del botón según el estado real del
 * documento (no solo el que nosotros creemos que aplicamos),
 * escuchando 'fullscreenchange', porque el usuario puede salir de
 * pantalla completa con Esc sin pasar por nuestro botón.
 * ------------------------------------------------------------------
 */

const MedIntFullscreenToggle = (function () {
  function estaEnFullscreen() {
    return Boolean(document.fullscreenElement);
  }

  function actualizarBoton() {
    const boton = document.querySelector("[data-fullscreen-toggle]");
    if (!boton) return;
    boton.textContent = estaEnFullscreen() ? "⛶ Salir de pantalla completa" : "⛶ Pantalla completa";
  }

  async function alternar() {
    try {
      if (!estaEnFullscreen()) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (err) {
      // Algunos navegadores/entornos (p. ej. iframes sin permiso) bloquean
      // la API; se informa en consola en vez de romper el resto de la app.
      console.warn("[MedIntFullscreenToggle] No se pudo cambiar el modo de pantalla completa:", err);
    }
  }

  function iniciar() {
    const boton = document.querySelector("[data-fullscreen-toggle]");
    if (!boton) return;

    // Si el navegador no soporta la Fullscreen API, se oculta el botón
    // en vez de dejarlo visible sin efecto.
    if (!document.documentElement.requestFullscreen) {
      boton.hidden = true;
      return;
    }

    boton.addEventListener("click", alternar);
    document.addEventListener("fullscreenchange", actualizarBoton);
    actualizarBoton();
  }

  return { iniciar };
})();
