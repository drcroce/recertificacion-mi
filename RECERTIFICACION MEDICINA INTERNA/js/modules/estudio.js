/**
 * modules/estudio.js
 * ------------------------------------------------------------------
 * Motor del Modo Estudio: aplica filtros sobre el banco cargado en
 * MedIntState, controla la navegación pregunta a pregunta dentro del
 * subconjunto filtrado, y persiste las marcas de favorita/difícil/
 * repasar a través de core/storage.js.
 *
 * Este módulo NO conoce los detalles internos de cómo se dibuja una
 * tarjeta de pregunta (eso vive en ui/render-pregunta.js); solo pasa
 * los datos y el estado de UI, y reacciona a los data-accion que el
 * renderer coloca en los botones.
 * ------------------------------------------------------------------
 */

const MedIntEstudio = (function () {
  let contenedor = null;
  let listaFiltrada = [];
  let indiceActual = 0;
  let mostrarExplicacion = false;
  let respuestaSeleccionada = null;

  const filtrosActuales = {
    especialidad: "",
    tema: "",
    nivel: "",
    tipo: "",
    busqueda: "",
    soloFavoritas: false,
    soloDificiles: false,
    soloRepasar: false,
  };

  // --- Persistencia de marcas (favorita/difícil/repasar) ---

  function obtenerSet(clave) {
    return new Set(MedIntStorage.get(clave, []));
  }

  function guardarSet(clave, set) {
    MedIntStorage.set(clave, Array.from(set));
  }

  function alternarMarca(clave, id) {
    const set = obtenerSet(clave);
    if (set.has(id)) set.delete(id);
    else set.add(id);
    guardarSet(clave, set);

    // El panel de resumen (dashboard) vive en app-init.js; se
    // actualiza aquí para reflejar el cambio sin recargar la página.
    if (typeof renderizarPanelResumen === "function") {
      renderizarPanelResumen(MedIntState.get().banco);
    }
  }

  // --- Filtros ---

  function poblarSelectores() {
    const banco = MedIntState.get().banco;

    const especialidades = [...new Set(banco.map((q) => q.especialidad))].sort();
    const niveles = [...new Set(banco.map((q) => q.nivel))];
    const tipos = [...new Set(banco.map((q) => q.tipo))].sort();

    const selEspecialidad = document.querySelector("[data-filtro-especialidad]");
    const selNivel = document.querySelector("[data-filtro-nivel]");
    const selTipo = document.querySelector("[data-filtro-tipo]");

    if (selEspecialidad) {
      selEspecialidad.innerHTML =
        '<option value="">Todas las especialidades</option>' +
        especialidades.map((e) => `<option value="${e}">${e}</option>`).join("");
    }
    if (selNivel) {
      selNivel.innerHTML =
        '<option value="">Todos los niveles</option>' +
        niveles.map((n) => `<option value="${n}">${n}</option>`).join("");
    }
    if (selTipo) {
      selTipo.innerHTML =
        '<option value="">Todos los tipos</option>' +
        tipos.map((t) => `<option value="${t}">${t}</option>`).join("");
    }

    actualizarSelectorTema();
  }

  /** El selector de tema depende de la especialidad elegida (o muestra todos si no hay filtro). */
  function actualizarSelectorTema() {
    const banco = MedIntState.get().banco;
    const selTema = document.querySelector("[data-filtro-tema]");
    if (!selTema) return;

    const base = filtrosActuales.especialidad
      ? banco.filter((q) => q.especialidad === filtrosActuales.especialidad)
      : banco;

    const temas = [...new Set(base.map((q) => q.tema))].sort();
    selTema.innerHTML =
      '<option value="">Todos los temas</option>' +
      temas.map((t) => `<option value="${t}">${t}</option>`).join("");
  }

  function aplicarFiltros() {
    const banco = MedIntState.get().banco;
    const favoritas = obtenerSet("progreso:favoritas");
    const dificiles = obtenerSet("progreso:dificiles");
    const repasar = obtenerSet("progreso:repasar");

    const busqueda = filtrosActuales.busqueda.trim().toLowerCase();

    listaFiltrada = banco.filter((q) => {
      if (filtrosActuales.especialidad && q.especialidad !== filtrosActuales.especialidad) return false;
      if (filtrosActuales.tema && q.tema !== filtrosActuales.tema) return false;
      if (filtrosActuales.nivel && q.nivel !== filtrosActuales.nivel) return false;
      if (filtrosActuales.tipo && q.tipo !== filtrosActuales.tipo) return false;
      if (filtrosActuales.soloFavoritas && !favoritas.has(q.id)) return false;
      if (filtrosActuales.soloDificiles && !dificiles.has(q.id)) return false;
      if (filtrosActuales.soloRepasar && !repasar.has(q.id)) return false;
      if (busqueda) {
        const texto = (q.enunciado + " " + q.tema + " " + q.especialidad).toLowerCase();
        if (!texto.includes(busqueda)) return false;
      }
      return true;
    });

    indiceActual = 0;
    mostrarExplicacion = false;
    respuestaSeleccionada = null;
    renderizar();
  }

  // --- Renderizado ---

  function renderizar() {
    const contPregunta = document.querySelector("[data-estudio-pregunta]");
    const contProgreso = document.querySelector("[data-estudio-progreso]");
    const contVacio = document.querySelector("[data-estudio-vacio]");

    if (!contPregunta) return;

    if (listaFiltrada.length === 0) {
      contPregunta.innerHTML = "";
      contPregunta.hidden = true;
      if (contVacio) contVacio.hidden = false;
      if (contProgreso) contProgreso.textContent = "0 preguntas coinciden con los filtros";
      return;
    }

    if (contVacio) contVacio.hidden = true;
    contPregunta.hidden = false;

    const pregunta = listaFiltrada[indiceActual];
    const favoritas = obtenerSet("progreso:favoritas");
    const dificiles = obtenerSet("progreso:dificiles");
    const repasar = obtenerSet("progreso:repasar");

    contPregunta.innerHTML = MedIntRenderPregunta.crearHTML(pregunta, {
      mostrarExplicacion,
      respuestaSeleccionada,
      favorita: favoritas.has(pregunta.id),
      dificil: dificiles.has(pregunta.id),
      repasar: repasar.has(pregunta.id),
      modo: "estudio",
    });

    if (contProgreso) {
      contProgreso.textContent = `Pregunta ${indiceActual + 1} de ${listaFiltrada.length}`;
    }

    actualizarBotonesNavegacion();
  }

  function actualizarBotonesNavegacion() {
    const btnAnterior = document.querySelector("[data-estudio-anterior]");
    const btnSiguiente = document.querySelector("[data-estudio-siguiente]");
    if (btnAnterior) btnAnterior.disabled = indiceActual === 0;
    if (btnSiguiente) btnSiguiente.disabled = indiceActual >= listaFiltrada.length - 1;
  }

  // --- Navegación ---

  function irASiguiente() {
    if (indiceActual < listaFiltrada.length - 1) {
      indiceActual++;
      mostrarExplicacion = false;
      respuestaSeleccionada = null;
      renderizar();
    }
  }

  function irAAnterior() {
    if (indiceActual > 0) {
      indiceActual--;
      mostrarExplicacion = false;
      respuestaSeleccionada = null;
      renderizar();
    }
  }

  // --- Delegación de eventos dentro de la tarjeta de pregunta ---

  function manejarClickEnTarjeta(evento) {
    const botonOpcion = evento.target.closest("[data-opcion]");
    const botonAccion = evento.target.closest("[data-accion]");
    const tarjeta = evento.target.closest("[data-pregunta-id]");
    if (!tarjeta) return;
    const idPregunta = tarjeta.dataset.preguntaId;

    if (botonOpcion) {
      respuestaSeleccionada = botonOpcion.dataset.opcion;
      mostrarExplicacion = true; // en Modo Estudio, responder revela la explicación de inmediato
      renderizar();
      return;
    }

    if (botonAccion) {
      const accion = botonAccion.dataset.accion;
      if (accion === "toggle-explicacion") {
        mostrarExplicacion = !mostrarExplicacion;
        renderizar();
      } else if (accion === "favorito") {
        alternarMarca("progreso:favoritas", idPregunta);
        renderizar();
      } else if (accion === "dificil") {
        alternarMarca("progreso:dificiles", idPregunta);
        renderizar();
      } else if (accion === "repasar") {
        alternarMarca("progreso:repasar", idPregunta);
        renderizar();
      }
    }
  }

  // --- Enlace de controles de filtro ---

  function enlazarFiltros() {
    const mapaSelectores = {
      especialidad: "[data-filtro-especialidad]",
      tema: "[data-filtro-tema]",
      nivel: "[data-filtro-nivel]",
      tipo: "[data-filtro-tipo]",
    };

    Object.keys(mapaSelectores).forEach((clave) => {
      const el = document.querySelector(mapaSelectores[clave]);
      if (!el) return;
      el.addEventListener("change", () => {
        filtrosActuales[clave] = el.value;
        if (clave === "especialidad") {
          actualizarSelectorTema();
          filtrosActuales.tema = "";
          const selTema = document.querySelector("[data-filtro-tema]");
          if (selTema) selTema.value = "";
        }
        aplicarFiltros();
      });
    });

    const inputBusqueda = document.querySelector("[data-filtro-busqueda]");
    if (inputBusqueda) {
      let debounce;
      inputBusqueda.addEventListener("input", () => {
        clearTimeout(debounce);
        debounce = setTimeout(() => {
          filtrosActuales.busqueda = inputBusqueda.value;
          aplicarFiltros();
        }, 250);
      });
    }

    const mapaCheckboxes = {
      soloFavoritas: "[data-filtro-favoritas]",
      soloDificiles: "[data-filtro-dificiles]",
      soloRepasar: "[data-filtro-repasar]",
    };

    Object.keys(mapaCheckboxes).forEach((clave) => {
      const el = document.querySelector(mapaCheckboxes[clave]);
      if (!el) return;
      el.addEventListener("change", () => {
        filtrosActuales[clave] = el.checked;
        aplicarFiltros();
      });
    });

    const btnLimpiar = document.querySelector("[data-filtro-limpiar]");
    if (btnLimpiar) {
      btnLimpiar.addEventListener("click", () => {
        filtrosActuales.especialidad = "";
        filtrosActuales.tema = "";
        filtrosActuales.nivel = "";
        filtrosActuales.tipo = "";
        filtrosActuales.busqueda = "";
        filtrosActuales.soloFavoritas = false;
        filtrosActuales.soloDificiles = false;
        filtrosActuales.soloRepasar = false;

        document.querySelectorAll("[data-filtro-especialidad], [data-filtro-tema], [data-filtro-nivel], [data-filtro-tipo]").forEach((el) => {
          el.value = "";
        });
        document.querySelectorAll("[data-filtro-favoritas], [data-filtro-dificiles], [data-filtro-repasar]").forEach((el) => {
          el.checked = false;
        });
        actualizarSelectorTema();
        aplicarFiltros();
      });
    }
  }

  function iniciar() {
    contenedor = document.querySelector("[data-seccion='estudio']");
    if (!contenedor) return;

    poblarSelectores();
    enlazarFiltros();

    const btnAnterior = document.querySelector("[data-estudio-anterior]");
    const btnSiguiente = document.querySelector("[data-estudio-siguiente]");
    if (btnAnterior) btnAnterior.addEventListener("click", irAAnterior);
    if (btnSiguiente) btnSiguiente.addEventListener("click", irASiguiente);

    const contPregunta = document.querySelector("[data-estudio-pregunta]");
    if (contPregunta) contPregunta.addEventListener("click", manejarClickEnTarjeta);

    aplicarFiltros();
  }

  return { iniciar };
})();
