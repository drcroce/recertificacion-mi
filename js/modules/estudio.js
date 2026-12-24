/**
 * modules/estudio.js
 * ------------------------------------------------------------------
 * Modo Estudio: filtros, respuesta con corrección inmediata, marcas y
 * registro en core/progreso.js. Inicio puede abrirlo con una lista
 * concreta (repaso de hoy, falladas, una especialidad) con abrir().
 * ------------------------------------------------------------------
 */
const MedIntEstudio = (function () {
  const $ = (s) => document.querySelector(s);
  const MARCAS = { favorito: "progreso:favoritas", dificil: "progreso:dificiles", repasar: "progreso:repasar" };
  const VACIOS = { especialidad: "", tema: "", nivel: "", tipo: "", estado: "", busqueda: "" };

  let lista = [];
  let indice = 0;
  let orden = null;
  let elegida = null;
  let explicacion = false;
  let opcionesVistas = false;
  let filtros = { ...VACIOS };
  let sesion = { hechas: 0, bien: 0 };

  const marcas = (clave) => new Set(MedIntStorage.get(clave, []) || []);

  function alternarMarca(clave, id) {
    const s = marcas(clave);
    if (s.has(id)) s.delete(id);
    else s.add(id);
    MedIntStorage.set(clave, [...s]);
  }

  // --- Filtros ---

  function opcionesDe(valores, vacio) {
    return `<option value="">${vacio}</option>` + valores.map((v) => `<option value="${MedIntUtil.escapar(v)}">${MedIntUtil.escapar(v)}</option>`).join("");
  }
  function poblarSelectores() {
    const banco = MedIntState.get().banco;
    const unicos = (k) => [...new Set(banco.map((q) => q[k]))];
    const es = (a, b) => a.localeCompare(b, "es");
    $("[data-filtro-especialidad]").innerHTML = opcionesDe(unicos("especialidad").sort(es), "Todas las especialidades");
    $("[data-filtro-nivel]").innerHTML = opcionesDe(unicos("nivel").sort(MedIntUtil.ordenNivel), "Todos los niveles");
    $("[data-filtro-tipo]").innerHTML = opcionesDe(unicos("tipo").sort(es), "Todos los tipos");
    poblarTemas();
  }
  function poblarTemas() {
    const base = MedIntState.get().banco.filter((q) => !filtros.especialidad || q.especialidad === filtros.especialidad);
    $("[data-filtro-tema]").innerHTML = opcionesDe([...new Set(base.map((q) => q.tema))].sort((a, b) => a.localeCompare(b, "es")), "Todos los temas");
    $("[data-filtro-tema]").value = filtros.tema;
  }

  function textoDe(q) {
    if (!q._busca) Object.defineProperty(q, "_busca", { value: MedIntUtil.normalizar([q.id, q.enunciado, q.tema, q.especialidad, Object.values(q.opciones).join(" "), q.explicacion, q.pearls.join(" ")].join(" ")) });
    return q._busca;
  }

  function filtrar() {
    const r = MedIntProgreso.todas();
    const fav = marcas(MARCAS.favorito), dif = marcas(MARCAS.dificil), rep = marcas(MARCAS.repasar);
    const palabras = MedIntUtil.normalizar(filtros.busqueda).split(/\s+/).filter(Boolean);
    const porEstado = {
      nuevas: (q) => !r[q.id],
      falladas: (q) => r[q.id] && !r[q.id].ok,
      pendientes: (q) => MedIntProgreso.vence(r[q.id]),
      favoritas: (q) => fav.has(q.id),
      dificiles: (q) => dif.has(q.id),
      repasar: (q) => rep.has(q.id),
    }[filtros.estado];
    return MedIntState.get().banco.filter(
      (q) =>
        ["especialidad", "tema", "nivel", "tipo"].every((k) => !filtros[k] || q[k] === filtros[k]) &&
        (!porEstado || porEstado(q)) &&
        palabras.every((p) => textoDe(q).includes(p))
    );
  }

  function aplicarFiltros() {
    lista = filtrar();
    if ($("[data-estudio-mezclar]").checked) lista = MedIntUtil.barajar(lista);
    indice = 0;
    sesion = { hechas: 0, bien: 0 };
    prepararPregunta();
    renderizar();
  }

  function sincronizarControles() {
    Object.keys(VACIOS).forEach((k) => {
      const el = $(`[data-filtro-${k}]`);
      if (el) el.value = filtros[k];
    });
    const activos = Object.values(filtros).filter(Boolean).length;
    $("[data-filtros-cuenta]").textContent = activos ? `(${activos})` : "";
  }

  /** Abre el modo con filtros concretos. Ej.: abrir({ estado: "pendientes" }) */
  function abrir(nuevos) {
    filtros = { ...VACIOS, ...nuevos };
    poblarTemas();
    sincronizarControles();
    aplicarFiltros();
    MedIntRouter.navegarA("estudio");
  }

  // --- Pregunta ---

  function prepararPregunta() {
    orden = MedIntRenderPregunta.nuevoOrden();
    elegida = null;
    explicacion = false;
    opcionesVistas = !$("[data-estudio-recordar]").checked;
  }

  function renderizar() {
    const cont = $("[data-estudio-pregunta]");
    const vacio = $("[data-estudio-vacio]");
    vacio.hidden = lista.length > 0;
    cont.hidden = lista.length === 0;
    $("[data-estudio-anterior]").disabled = indice === 0;
    $("[data-estudio-siguiente]").disabled = indice >= lista.length - 1;
    if (!lista.length) {
      vacio.textContent =
        filtros.estado === "pendientes" ? "No tiene preguntas para repasar hoy." : "Ninguna pregunta coincide con los filtros. Pruebe a quitar alguno.";
      $("[data-estudio-progreso]").textContent = "0 preguntas";
      return;
    }
    const q = lista[indice];
    cont.innerHTML = MedIntRenderPregunta.crearHTML(q, {
      modo: "estudio",
      orden,
      respuestaSeleccionada: elegida,
      mostrarExplicacion: explicacion,
      ocultarOpciones: !opcionesVistas,
      favorita: marcas(MARCAS.favorito).has(q.id),
      dificil: marcas(MARCAS.dificil).has(q.id),
      repasar: marcas(MARCAS.repasar).has(q.id),
    });
    $("[data-estudio-progreso]").textContent =
      `${indice + 1} de ${lista.length}` + (sesion.hechas ? `, ${sesion.bien} de ${sesion.hechas} correctas` : "");
  }

  function responder(letra) {
    const q = lista[indice];
    if (!q || elegida || !opcionesVistas || explicacion) return;
    elegida = letra;
    explicacion = true;
    const ok = letra === q.respuestaCorrecta;
    sesion.hechas++;
    if (ok) sesion.bien++;
    MedIntProgreso.registrar([{ id: q.id, ok }]);
    renderizar();
  }

  function mover(paso) {
    const n = indice + paso;
    if (n < 0 || n >= lista.length) return;
    indice = n;
    prepararPregunta();
    renderizar();
    $("[data-estudio-navegacion]").scrollIntoView({ block: "start" });
  }

  function alClic(e) {
    const op = e.target.closest("[data-opcion]");
    if (op && !op.disabled) return responder(op.dataset.opcion);
    const accion = e.target.closest("[data-accion]")?.dataset.accion;
    if (!accion) return;
    if (accion === "ver-opciones") opcionesVistas = true;
    else if (accion === "toggle-explicacion") explicacion = !explicacion;
    else if (MARCAS[accion]) alternarMarca(MARCAS[accion], lista[indice].id);
    renderizar();
  }

  function alTeclado(e) {
    if ($("[data-seccion='estudio']").hidden || e.ctrlKey || e.metaKey || e.altKey) return;
    if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
    const n = "abcde".indexOf(e.key.toLowerCase());
    const i = n >= 0 ? n : "12345".indexOf(e.key);
    if (i >= 0 && e.key.length === 1) {
      if (!opcionesVistas) return;
      responder(orden[i]);
    } else if (e.key === "ArrowRight") mover(1);
    else if (e.key === "ArrowLeft") mover(-1);
  }

  function iniciar() {
    poblarSelectores();
    let espera;
    Object.keys(VACIOS).forEach((k) => {
      const el = $(`[data-filtro-${k}]`);
      el.addEventListener(k === "busqueda" ? "input" : "change", () => {
        clearTimeout(espera);
        espera = setTimeout(
          () => {
            filtros[k] = el.value;
            if (k === "especialidad") {
              filtros.tema = "";
              poblarTemas();
            }
            sincronizarControles();
            aplicarFiltros();
          },
          k === "busqueda" ? 250 : 0
        );
      });
    });
    $("[data-filtro-limpiar]").addEventListener("click", () => {
      filtros = { ...VACIOS };
      poblarTemas();
      sincronizarControles();
      aplicarFiltros();
    });
    ["mezclar", "recordar"].forEach((k) => {
      const el = $(`[data-estudio-${k}]`);
      el.checked = MedIntStorage.get(`config:${k}`, k === "mezclar");
      el.addEventListener("change", () => {
        MedIntStorage.set(`config:${k}`, el.checked);
        if (k === "mezclar") aplicarFiltros();
        else if (!elegida) {
          opcionesVistas = !el.checked;
          renderizar();
        }
      });
    });
    $("[data-estudio-anterior]").addEventListener("click", () => mover(-1));
    $("[data-estudio-siguiente]").addEventListener("click", () => mover(1));
    $("[data-estudio-pregunta]").addEventListener("click", alClic);
    document.addEventListener("keydown", alTeclado);
    aplicarFiltros();
  }

  return { iniciar, abrir };
})();
