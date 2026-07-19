/**
 * core/router.js
 * ------------------------------------------------------------------
 * Router mínimo basado en el hash de la URL (#estudio, #examen,
 * #historial, #biblioteca). No hay necesidad de un router más
 * complejo: la app es de una sola página con 4 secciones que se
 * muestran/ocultan, nunca hay navegación a otra URL.
 *
 * Cada sección debe existir en el HTML como <section data-seccion="X">.
 * El router se limita a mostrar la que corresponde y actualizar
 * MedIntState; los módulos (estudio.js, examen.js, etc.) son
 * responsables de poblar el contenido de su propia sección la
 * primera vez que se vuelve visible.
 * ------------------------------------------------------------------
 */

const MedIntRouter = (function () {
  const SECCIONES_VALIDAS = ["estudio", "examen", "historial", "biblioteca"];

  function seccionDesdeHash() {
    const hash = window.location.hash.replace("#", "");
    return SECCIONES_VALIDAS.includes(hash) ? hash : "estudio";
  }

  function aplicarSeccion(seccion) {
    document.querySelectorAll("[data-seccion]").forEach((el) => {
      el.hidden = el.dataset.seccion !== seccion;
    });
    document.querySelectorAll("[data-nav-link]").forEach((el) => {
      el.classList.toggle("activo", el.dataset.navLink === seccion);
    });
    MedIntState.update({ seccionActiva: seccion });
    window.dispatchEvent(new CustomEvent("medint:seccion-cambiada", { detail: { seccion } }));
  }

  function navegarA(seccion) {
    if (!SECCIONES_VALIDAS.includes(seccion)) return;
    window.location.hash = seccion;
  }

  function iniciar() {
    aplicarSeccion(seccionDesdeHash());
    window.addEventListener("hashchange", () => {
      aplicarSeccion(seccionDesdeHash());
    });

    document.querySelectorAll("[data-nav-link]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        navegarA(el.dataset.navLink);
      });
    });
  }

  return { iniciar, navegarA };
})();
