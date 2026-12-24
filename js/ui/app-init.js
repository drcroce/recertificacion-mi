/**
 * ui/app-init.js
 * ------------------------------------------------------------------
 * Orquestador de arranque. Se ejecuta al final, después de que TODOS
 * los <script> anteriores (core, schema, loader, archivos de
 * preguntas por especialidad, módulos de UI) ya cargaron.
 *
 * Orden de responsabilidades:
 *   1. Finalizar la carga del banco de preguntas (valida y consolida).
 *   2. Guardar el banco válido en el estado en memoria.
 *   3. Iniciar tema y router.
 *   4. Mostrar en pantalla un resumen de carga (temporal, útil
 *      mientras el banco está vacío en la Fase 1; en fases
 *      posteriores esto se reemplaza por el contenido real de cada
 *      módulo).
 * ------------------------------------------------------------------
 */

document.addEventListener("DOMContentLoaded", () => {
  const { banco, resumen } = MedIntBankLoader.finalizarCarga();
  MedIntState.update({ banco });
  MedIntProgreso.migrar(banco);

  MedIntThemeToggle.iniciar();
  MedIntFullscreenToggle.iniciar();
  MedIntBackupControls.iniciar();
  MedIntEstudio.iniciar();
  MedIntExamen.iniciar();
  MedIntPractica.iniciar();
  MedIntHistorial.iniciar();
  MedIntBiblioteca.iniciar();
  MedIntInicio.iniciar();
  MedIntRouter.iniciar(); // al final: ya están todos escuchando el cambio de sección

  document.querySelectorAll("[data-total-banco]").forEach((el) => (el.textContent = banco.length));
  if (resumen.invalidas) console.error("Preguntas descartadas por formato:", resumen.detalles);

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
    // La primera visita carga antes de que exista el service worker:
    // se le pide que guarde los archivos ya descargados.
    navigator.serviceWorker.ready.then((r) =>
      r.active.postMessage({ guardar: ["./", ...performance.getEntriesByType("resource").map((x) => x.name).filter((n) => n.startsWith(location.origin))] })
    );
  }
});
