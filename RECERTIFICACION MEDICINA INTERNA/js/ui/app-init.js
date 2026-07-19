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

  MedIntThemeToggle.iniciar();
  MedIntFullscreenToggle.iniciar();
  MedIntRouter.iniciar();
  MedIntBackupControls.iniciar();
  MedIntEstudio.iniciar();
  MedIntExamen.iniciar();
  MedIntHistorial.iniciar();
  MedIntBiblioteca.iniciar();

  console.info(
    `[MedInt Recert] Banco cargado: ${resumen.validas}/${resumen.total} preguntas válidas.`
  );

  renderizarEstadoDeArranque(resumen);
  renderizarPanelResumen(banco);
});

/**
 * Puebla las stat-cards del dashboard de Estudio. En la Fase 1/2 la
 * mayoría de los contadores son 0 porque los módulos que los generan
 * (favoritos, repaso, historial de intentos) llegan en fases
 * posteriores — se muestran igual para validar el layout del
 * dashboard con datos reales de estructura, no solo maquetados.
 */
function renderizarPanelResumen(banco) {
  const favoritas = MedIntStorage.get("progreso:favoritas", []);
  const dificiles = MedIntStorage.get("progreso:dificiles", []);
  const repasar = MedIntStorage.get("progreso:repasar", []);
  const intentos = MedIntStorage.get("progreso:intentos", []);

  const setStat = (nombre, valor) => {
    const el = document.querySelector(`[data-stat="${nombre}"]`);
    if (el) el.textContent = valor;
  };

  setStat("total-preguntas", banco.length);
  setStat("favoritas", favoritas.length);
  setStat("dificiles", dificiles.length);
  setStat("repasar", repasar.length);
  setStat("intentos", intentos.length);
}

/**
 * Placeholder de la Fase 1: muestra el estado de carga del banco en
 * cada sección para confirmar que toda la cadena (storage → schema →
 * loader → state → router) funciona de punta a punta. Se reemplaza
 * por contenido real en las Fases 3-8.
 */
function renderizarEstadoDeArranque(resumen) {
  const mensaje =
    resumen.total === 0
      ? "Banco de preguntas vacío por ahora — se carga en la Fase 3."
      : `Banco cargado: ${resumen.validas} preguntas válidas de ${resumen.total}.`;

  document.querySelectorAll("[data-placeholder-banco]").forEach((el) => {
    el.textContent = mensaje;
  });
}
