/**
 * data/bank-loader.js
 * ------------------------------------------------------------------
 * Punto único de ensamblaje del banco de preguntas.
 *
 * CÓMO SE AGREGA UNA ESPECIALIDAD O UN LOTE NUEVO (esto es lo que
 * hace que "agregar 50 preguntas de nefrología" no toque ningún
 * módulo funcional):
 *
 *   1. Crear/editar js/data/questions/<especialidad>.js
 *   2. Ese archivo define un array de preguntas y termina con:
 *        MedIntBankLoader.registrarLote(MIS_PREGUNTAS);
 *   3. Agregar un <script src="js/data/questions/<especialidad>.js">
 *      en index.html (después de bank-loader.js, antes de app-init).
 *
 * No se usa `fetch()` para leer los datos porque el archivo debe
 * poder abrirse con doble clic (protocolo file://) sin servidor
 * local: fetch() a archivos locales está bloqueado por CORS en la
 * mayoría de navegadores. Por eso cada archivo de preguntas es un
 * <script> normal que se autorregistra al cargar.
 * ------------------------------------------------------------------
 */

const MedIntBankLoader = (function () {
  let bancoCrudo = [];
  let cargaFinalizada = false;

  /** Llamado por cada archivo js/data/questions/*.js al cargar. */
  function registrarLote(preguntas) {
    if (cargaFinalizada) {
      console.warn(
        "[MedIntBankLoader] Se intentó registrar un lote después de finalizarCarga(). Ignorado."
      );
      return;
    }
    if (!Array.isArray(preguntas)) {
      console.error("[MedIntBankLoader] registrarLote() esperaba un array.");
      return;
    }
    bancoCrudo = bancoCrudo.concat(preguntas);
  }

  /**
   * Se llama UNA vez, al final de la cadena de <script> de preguntas,
   * desde el arranque de la app (ver js/ui/app-init.js en fases
   * posteriores). Valida todo el banco combinado y lo deja listo
   * para que MedIntState lo consuma.
   */
  function finalizarCarga() {
    cargaFinalizada = true;
    const resultado = validateQuestionBank(bancoCrudo); // definido en data/schema.js

    if (resultado.invalidas > 0) {
      console.error(
        `[MedIntBankLoader] ${resultado.invalidas} pregunta(s) inválida(s) de ${resultado.total}. ` +
          `No se agregarán al banco activo. Detalle:`,
        resultado.detalles
      );
    }

    // Solo entran al banco activo las preguntas que pasaron validación.
    const idsInvalidos = new Set(resultado.detalles.map((d) => d.id));
    const bancoValido = bancoCrudo.filter((q) => !idsInvalidos.has(q.id));

    return {
      banco: bancoValido,
      resumen: resultado,
    };
  }

  function totalRegistradoHastaAhora() {
    return bancoCrudo.length;
  }

  return { registrarLote, finalizarCarga, totalRegistradoHastaAhora };
})();
