/**
 * ui/backup-controls.js
 * ------------------------------------------------------------------
 * Conecta los botones de exportar/importar backup (sidebar) con
 * core/storage.js. Se agrega desde la Fase 2 (diseño) porque, aunque
 * el Historial completo llega en la Fase 8, tú dijiste que estudiarás
 * desde distintos equipos — conviene que la posibilidad de mover el
 * progreso exista desde temprano, aunque todavía no haya mucho que
 * exportar.
 * ------------------------------------------------------------------
 */

const MedIntBackupControls = (function () {
  function manejarExportar() {
    MedIntStorage.downloadBackup();
  }

  function manejarImportarArchivo(evento) {
    const archivo = evento.target.files[0];
    if (!archivo) return;

    if (!confirm("El progreso del archivo reemplazará al de este navegador. ¿Continuar?")) {
      evento.target.value = "";
      return;
    }
    const lector = new FileReader();
    lector.onload = () => {
      const resultado = MedIntStorage.importBackup(lector.result);
      mostrarMensaje(resultado.message, resultado.ok);
      if (resultado.ok) {
        // El estado en memoria puede haber quedado desactualizado
        // respecto a lo recién importado; recargar es la forma más
        // simple y confiable de re-sincronizar toda la UI.
        window.location.reload();
      }
    };
    lector.onerror = () => {
      mostrarMensaje("No se pudo leer el archivo seleccionado.", false);
    };
    lector.readAsText(archivo);

    // Permite volver a seleccionar el mismo archivo dos veces seguidas.
    evento.target.value = "";
  }

  function mostrarMensaje(texto, ok) {
    const el = document.querySelector("[data-backup-mensaje]");
    if (!el) return;
    el.textContent = texto;
    el.style.color = ok ? "var(--color-exito)" : "var(--color-error)";
  }

  function iniciar() {
    const botonExportar = document.querySelector("[data-backup-exportar]");
    const inputImportar = document.querySelector("[data-backup-importar]");

    if (botonExportar) botonExportar.addEventListener("click", manejarExportar);
    if (inputImportar) inputImportar.addEventListener("change", manejarImportarArchivo);
  }

  return { iniciar };
})();
