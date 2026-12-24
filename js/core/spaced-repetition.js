/**
 * core/spaced-repetition.js
 * ------------------------------------------------------------------
 * Algoritmo de repetición espaciada (versión simplificada de SM-2,
 * el mismo principio usado por Anki/SuperMemo) aplicado a las
 * flashcards generadas dinámicamente en modules/biblioteca.js.
 *
 * Principio: cada tarjeta tiene un estado propio (repeticiones,
 * intervalo en días, factor de facilidad) guardado en
 * core/storage.js bajo la clave 'progreso:repeticionEspaciada',
 * indexado por el id de la flashcard (que a su vez deriva del id de
 * la pregunta + índice de perla, ver biblioteca.js).
 *
 * Calificación tras cada tarjeta (estilo Anki):
 *   0 = Otra vez   → se reinicia el intervalo, vuelve a aparecer pronto
 *   1 = Difícil     → intervalo crece poco, factor de facilidad baja
 *   2 = Bien        → intervalo crece normalmente
 *   3 = Fácil       → intervalo crece más, factor de facilidad sube
 * ------------------------------------------------------------------
 */

const MedIntRepeticion = (function () {
  const CLAVE_ESTADO = "progreso:repeticionEspaciada";
  const FACTOR_FACILIDAD_MINIMO = 1.3;
  const FACTOR_FACILIDAD_INICIAL = 2.5;
  const NUEVAS_POR_DIA = 20;

  function obtenerEstadoCompleto() {
    return MedIntStorage.get(CLAVE_ESTADO, {});
  }

  function guardarEstadoCompleto(estado) {
    MedIntStorage.set(CLAVE_ESTADO, estado);
  }

  function obtenerEstadoTarjeta(idTarjeta) {
    const todos = obtenerEstadoCompleto();
    return (
      todos[idTarjeta] || {
        repeticiones: 0,
        intervaloDias: 0,
        factorFacilidad: FACTOR_FACILIDAD_INICIAL,
        fechaProxima: null, // null = nunca revisada, se considera "nueva"
        ultimaRevision: null,
      }
    );
  }

  /**
   * Calcula el nuevo estado de una tarjeta tras calificarla.
   * No guarda por sí sola; ver registrarRespuesta() para eso.
   */
  function calcularSiguienteEstado(estadoActual, calificacion) {
    let { repeticiones, factorFacilidad } = estadoActual;
    let intervaloDias;

    if (calificacion === 0) {
      // "Otra vez": reinicia el conteo de repeticiones exitosas y
      // hace que la tarjeta vuelva a aparecer casi de inmediato.
      repeticiones = 0;
      intervaloDias = 0; // 0 = disponible de nuevo en la misma sesión de repaso
    } else {
      repeticiones += 1;
      if (repeticiones === 1) {
        intervaloDias = calificacion === 3 ? 4 : 1;
      } else if (repeticiones === 2) {
        intervaloDias = 6;
      } else {
        intervaloDias = Math.round((estadoActual.intervaloDias || 1) * factorFacilidad);
      }

      // Ajuste del factor de facilidad según la calificación (1=difícil, 2=bien, 3=fácil)
      const ajustes = { 1: -0.15, 2: 0, 3: 0.15 };
      factorFacilidad = Math.max(FACTOR_FACILIDAD_MINIMO, factorFacilidad + (ajustes[calificacion] || 0));
    }

    const fechaProxima = new Date();
    fechaProxima.setDate(fechaProxima.getDate() + intervaloDias);

    return {
      repeticiones,
      intervaloDias,
      factorFacilidad,
      fechaProxima: fechaProxima.toISOString(),
      ultimaRevision: new Date().toISOString(),
    };
  }

  /** Registra la calificación del usuario para una tarjeta y persiste el nuevo estado. */
  function registrarRespuesta(idTarjeta, calificacion) {
    const todos = obtenerEstadoCompleto();
    const actual = obtenerEstadoTarjeta(idTarjeta);
    const siguiente = calcularSiguienteEstado(actual, calificacion);
    siguiente.primera = actual.primera || (actual.fechaProxima ? null : MedIntProgreso.dia());
    todos[idTarjeta] = siguiente;
    guardarEstadoCompleto(todos);
    return siguiente;
  }

  /** Una tarjeta está "pendiente de repaso hoy" si nunca se revisó, o si su fecha próxima ya pasó. */
  function estaPendiente(idTarjeta) {
    const estado = obtenerEstadoTarjeta(idTarjeta);
    if (!estado.fechaProxima) return true; // nunca revisada = nueva, cuenta como pendiente
    return MedIntProgreso.dia(new Date(estado.fechaProxima)) <= MedIntProgreso.dia(); // vence por día, no por hora
  }

  /**
   * Construye la cola de repaso del día a partir del mazo completo de flashcards.
   * Prioriza: 1) tarjetas de preguntas marcadas como difíciles, 2) tarjetas
   * vencidas hace más tiempo, 3) tarjetas nuevas. El intercalado entre
   * especialidades ocurre de forma natural (no se agrupan por especialidad).
   */
  function construirColaDeRepaso(mazoCompleto) {
    const dificiles = new Set(MedIntStorage.get("progreso:dificiles", []));

    const pendientes = mazoCompleto.filter((carta) => estaPendiente(carta.id));

    const conPrioridad = pendientes.map((carta) => {
      const estado = obtenerEstadoTarjeta(carta.id);
      const esDificil = dificiles.has(carta.preguntaId);
      const antiguedadVencimiento = estado.fechaProxima
        ? Date.now() - new Date(estado.fechaProxima).getTime()
        : 0;
      return { carta, esDificil, antiguedadVencimiento, esNueva: !estado.fechaProxima };
    });

    conPrioridad.sort((a, b) => {
      if (a.esDificil !== b.esDificil) return a.esDificil ? -1 : 1;
      if (a.esNueva !== b.esNueva) return a.esNueva ? 1 : -1; // vencidas antes que nuevas
      return b.antiguedadVencimiento - a.antiguedadVencimiento;
    });

    // Las tarjetas nuevas se dosifican: sin tope, el primer día vencerían todas.
    const nuevasHoy = Object.values(obtenerEstadoCompleto()).filter(
      (e) => e.primera === MedIntProgreso.dia()
    ).length;
    let cupo = Math.max(0, NUEVAS_POR_DIA - nuevasHoy);
    return conPrioridad.filter((item) => !item.esNueva || cupo-- > 0).map((item) => item.carta);
  }

  function contarPendientes(mazoCompleto) {
    return construirColaDeRepaso(mazoCompleto).length;
  }

  return {
    registrarRespuesta,
    estaPendiente,
    construirColaDeRepaso,
    contarPendientes,
    obtenerEstadoTarjeta,
  };
})();
