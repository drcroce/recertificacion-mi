/**
 * ui/theme-toggle.js
 * ------------------------------------------------------------------
 * Alterna entre tema claro/oscuro. El tema se aplica poniendo
 * data-tema="oscuro" en <html>, y todas las variables de color viven
 * en css/base.css bajo ese selector. Este archivo NO define ningún
 * color: solo decide cuál set de variables está activo.
 * ------------------------------------------------------------------
 */

const MedIntThemeToggle = (function () {
  function aplicar(tema) {
    document.documentElement.dataset.tema = tema;
    const boton = document.querySelector("[data-theme-toggle]");
    if (boton) {
      boton.textContent = tema === "oscuro" ? "Modo claro" : "Modo oscuro";
      boton.setAttribute(
        "aria-label",
        tema === "oscuro" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"
      );
    }
  }

  function alternar() {
    const actual = MedIntState.get().tema;
    const nuevo = actual === "oscuro" ? "claro" : "oscuro";
    MedIntState.update({ tema: nuevo });
    MedIntStorage.set("config:tema", nuevo);
    aplicar(nuevo);
  }

  function iniciar() {
    const guardado = MedIntStorage.get("config:tema", null) || (matchMedia("(prefers-color-scheme: dark)").matches ? "oscuro" : "claro");
    MedIntState.update({ tema: guardado });
    aplicar(guardado);

    const boton = document.querySelector("[data-theme-toggle]");
    if (boton) boton.addEventListener("click", alternar);
  }

  return { iniciar };
})();
