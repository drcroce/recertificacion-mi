/**
 * core/state.js
 * ------------------------------------------------------------------
 * Estado global de la aplicación en memoria, con un patrón simple de
 * publish/subscribe para que la UI se re-renderice cuando algo
 * cambia (tema, sección activa, sesión de examen en curso), sin
 * necesidad de un framework como React/Vue.
 *
 * No confundir con core/storage.js: state.js es el estado *en
 * memoria mientras la app está abierta*; storage.js es lo que
 * persiste entre sesiones. Los módulos que necesitan persistencia
 * leen de storage al arrancar, escriben su copia en memoria aquí, y
 * guardan de vuelta a storage cuando hay un cambio relevante.
 * ------------------------------------------------------------------
 */

const MedIntState = (function () {
  const state = {
    tema: "claro", // 'claro' | 'oscuro'
    seccionActiva: "estudio", // 'estudio' | 'examen' | 'historial' | 'biblioteca'
    banco: [], // banco de preguntas cargado en memoria (ver bank-loader.js)
    filtros: {
      especialidad: null,
      tema: null,
      nivel: null,
      tipo: null,
      soloFavoritas: false,
      soloDificiles: false,
      soloRepasar: false,
      busqueda: "",
    },
    examenActivo: null, // objeto de sesión de examen en curso, o null
  };

  const listeners = [];

  function subscribe(fn) {
    listeners.push(fn);
    return function unsubscribe() {
      const i = listeners.indexOf(fn);
      if (i >= 0) listeners.splice(i, 1);
    };
  }

  function notify() {
    listeners.forEach((fn) => fn(state));
  }

  /** Modifica el estado con un merge superficial y notifica a los suscriptores. */
  function update(partial) {
    Object.assign(state, partial);
    notify();
  }

  function get() {
    return state;
  }

  return { get, update, subscribe };
})();
