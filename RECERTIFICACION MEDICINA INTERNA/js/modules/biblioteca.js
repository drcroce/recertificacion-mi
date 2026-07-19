/**
 * modules/biblioteca.js
 * ------------------------------------------------------------------
 * Biblioteca de apoyo. Cinco pestañas:
 *   1. Flashcards — generadas DINÁMICAMENTE a partir del campo
 *      `pearls` del banco de preguntas. Tienen dos modos:
 *      - Libre: navegación y barajado manual (Fase 9 original).
 *      - Repaso programado: repetición espaciada real (algoritmo en
 *        core/spaced-repetition.js), con intercalado natural entre
 *        especialidades y priorización de tarjetas cuya pregunta de
 *        origen está marcada como "difícil" en Modo Estudio.
 *   2. Tablas de referencia rápida.
 *   3. Algoritmos.
 *   4. Recursos externos.
 *   5. Preparación para el examen — estrategia de manejo del tiempo,
 *      identificación de distractores, y manejo de la ansiedad.
 * ------------------------------------------------------------------
 */

const MedIntBiblioteca = (function () {
  let pestanaActiva = "flashcards";
  let flashcardsFiltradas = [];
  let indiceFlashcard = 0;
  let volteada = false;
  let filtroEspecialidad = "";
  let modoFlashcards = "libre"; // 'libre' | 'repaso'
  let colaRepaso = [];
  let indiceRepaso = 0;

  // --- Construcción del mazo de flashcards a partir del banco ---

  function construirMazoCompleto() {
    const banco = MedIntState.get().banco;
    const mazo = [];
    banco.forEach((pregunta) => {
      pregunta.pearls.forEach((pearl, i) => {
        mazo.push({
          id: `${pregunta.id}-pearl-${i}`,
          preguntaId: pregunta.id,
          especialidad: pregunta.especialidad,
          tema: pregunta.tema,
          frente: `${pregunta.especialidad} — ${pregunta.tema}`,
          reverso: pearl,
        });
      });
    });
    return mazo;
  }

  function barajar(array) {
    const copia = array.slice();
    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
  }

  function aplicarFiltroFlashcards() {
    modoFlashcards = "libre";
    const mazoCompleto = construirMazoCompleto();
    flashcardsFiltradas = filtroEspecialidad
      ? mazoCompleto.filter((f) => f.especialidad === filtroEspecialidad)
      : mazoCompleto;
    flashcardsFiltradas = barajar(flashcardsFiltradas);
    indiceFlashcard = 0;
    volteada = false;
    renderizarFlashcardActual();
  }

  function renderizarFlashcardActual() {
    const cont = document.querySelector("[data-biblio-flashcard]");
    const contProgreso = document.querySelector("[data-biblio-flashcard-progreso]");
    const navLibre = document.querySelector("[data-biblio-nav-libre]");
    if (navLibre) navLibre.hidden = false;
    if (!cont) return;

    if (flashcardsFiltradas.length === 0) {
      cont.innerHTML = '<p class="estado-vacio">No hay flashcards para este filtro.</p>';
      if (contProgreso) contProgreso.textContent = "";
      return;
    }

    const actual = flashcardsFiltradas[indiceFlashcard];
    cont.innerHTML = `
      <div class="flashcard ${volteada ? "flashcard--volteada" : ""}" data-flashcard-superficie>
        <p class="flashcard__texto">${volteada ? escaparTexto(actual.reverso) : escaparTexto(actual.frente)}</p>
        <span class="flashcard__pista">${volteada ? "Toca para ver el tema" : "Toca para ver la perla clínica"}</span>
      </div>
    `;
    if (contProgreso) {
      contProgreso.textContent = `Tarjeta ${indiceFlashcard + 1} de ${flashcardsFiltradas.length}`;
    }

    cont.querySelector("[data-flashcard-superficie]").addEventListener("click", () => {
      volteada = !volteada;
      renderizarFlashcardActual();
    });

    actualizarBotonesFlashcard();
  }

  function actualizarBotonesFlashcard() {
    const btnAnterior = document.querySelector("[data-biblio-flashcard-anterior]");
    const btnSiguiente = document.querySelector("[data-biblio-flashcard-siguiente]");
    if (btnAnterior) btnAnterior.disabled = indiceFlashcard === 0;
    if (btnSiguiente) btnSiguiente.disabled = indiceFlashcard >= flashcardsFiltradas.length - 1;
  }

  // --- Modo de repaso programado (repetición espaciada) ---

  function actualizarContadorPendientes() {
    const el = document.querySelector("[data-biblio-repaso-contador]");
    if (!el) return;
    const mazoCompleto = construirMazoCompleto();
    const pendientes = MedIntRepeticion.contarPendientes(mazoCompleto);
    el.textContent = pendientes === 0 ? "No hay tarjetas pendientes de repaso hoy" : `${pendientes} tarjeta(s) pendiente(s) de repaso hoy`;
  }

  function iniciarModoRepaso() {
    modoFlashcards = "repaso";
    const mazoCompleto = construirMazoCompleto();
    colaRepaso = MedIntRepeticion.construirColaDeRepaso(mazoCompleto);
    indiceRepaso = 0;
    volteada = false;
    actualizarContadorPendientes();
    renderizarTarjetaRepaso();
  }

  function volverAModoLibre() {
    modoFlashcards = "libre";
    aplicarFiltroFlashcards();
  }

  function renderizarTarjetaRepaso() {
    const cont = document.querySelector("[data-biblio-flashcard]");
    const contProgreso = document.querySelector("[data-biblio-flashcard-progreso]");
    const navLibre = document.querySelector("[data-biblio-nav-libre]");
    if (navLibre) navLibre.hidden = true;
    if (!cont) return;

    if (colaRepaso.length === 0) {
      cont.innerHTML = '<p class="estado-vacio">🎉 No hay tarjetas pendientes de repaso por ahora. Vuelve mañana, o cambia a "Explorar libremente" para repasar sin restricción.</p>';
      if (contProgreso) contProgreso.textContent = "";
      return;
    }

    if (indiceRepaso >= colaRepaso.length) {
      cont.innerHTML = '<p class="estado-vacio">✅ Terminaste tu repaso programado de hoy. Buen trabajo.</p>';
      if (contProgreso) contProgreso.textContent = "";
      actualizarContadorPendientes();
      return;
    }

    const actual = colaRepaso[indiceRepaso];
    const dificiles = new Set(MedIntStorage.get("progreso:dificiles", []));
    const esDificil = dificiles.has(actual.preguntaId);

    cont.innerHTML = `
      <div class="flashcard ${volteada ? "flashcard--volteada" : ""}" data-flashcard-superficie>
        ${esDificil ? '<span class="flashcard__etiqueta-dificil">⚠️ Marcada como difícil</span>' : ""}
        <p class="flashcard__texto">${volteada ? escaparTexto(actual.reverso) : escaparTexto(actual.frente)}</p>
        <span class="flashcard__pista">${volteada ? "" : "Toca para ver la perla clínica"}</span>
      </div>
      ${
        volteada
          ? `
        <div class="repaso-calificacion">
          <p class="repaso-calificacion__pregunta">¿Qué tan bien la recordabas?</p>
          <div class="repaso-calificacion__botones">
            <button type="button" class="btn-calificacion btn-calificacion--otra-vez" data-calificar="0">Otra vez</button>
            <button type="button" class="btn-calificacion btn-calificacion--dificil" data-calificar="1">Difícil</button>
            <button type="button" class="btn-calificacion btn-calificacion--bien" data-calificar="2">Bien</button>
            <button type="button" class="btn-calificacion btn-calificacion--facil" data-calificar="3">Fácil</button>
          </div>
        </div>`
          : ""
      }
    `;

    if (contProgreso) {
      contProgreso.textContent = `Repaso ${indiceRepaso + 1} de ${colaRepaso.length}`;
    }

    cont.querySelector("[data-flashcard-superficie]").addEventListener("click", () => {
      if (volteada) return; // ya volteada: la interacción ahora es calificar, no volver a tocar la tarjeta
      volteada = true;
      renderizarTarjetaRepaso();
    });

    cont.querySelectorAll("[data-calificar]").forEach((boton) => {
      boton.addEventListener("click", () => {
        const calificacion = parseInt(boton.dataset.calificar, 10);
        MedIntRepeticion.registrarRespuesta(actual.id, calificacion);
        indiceRepaso++;
        volteada = false;
        renderizarTarjetaRepaso();
      });
    });
  }

  // --- Fin modo de repaso programado ---

  function escaparTexto(texto) {
    const div = document.createElement("div");
    div.textContent = texto;
    return div.innerHTML;
  }

  function poblarFiltroEspecialidad() {
    const banco = MedIntState.get().banco;
    const especialidades = [...new Set(banco.map((q) => q.especialidad))].sort();
    const sel = document.querySelector("[data-biblio-flashcard-especialidad]");
    if (!sel) return;
    sel.innerHTML =
      '<option value="">Todas las especialidades</option>' +
      especialidades.map((e) => `<option value="${e}">${e}</option>`).join("");
  }

  // --- Tablas de referencia rápida (contenido estático, ya verificado dentro del banco) ---

  const TABLAS_REFERENCIA = [
    {
      titulo: "CURB-65 — Gravedad de neumonía adquirida en la comunidad",
      filas: [
        ["Criterio (1 punto c/u)", "Confusión, Urea elevada, FR ≥30/min, PA sistólica <90 o diastólica ≤60, Edad ≥65"],
        ["0-1 punto", "Riesgo bajo — manejo ambulatorio"],
        ["2 puntos", "Riesgo moderado — considerar hospitalización"],
        ["3-5 puntos", "Riesgo alto — hospitalización, considerar UCI si 4-5"],
      ],
    },
    {
      titulo: "CHA2DS2-VA — Riesgo tromboembólico en fibrilación auricular (ESC 2024)",
      filas: [
        ["C", "Insuficiencia cardiaca / disfunción de VI — 1 punto"],
        ["H", "Hipertensión — 1 punto"],
        ["A2", "Edad ≥75 años — 2 puntos"],
        ["D", "Diabetes — 1 punto"],
        ["S2", "ACV/AIT/tromboembolismo previo — 2 puntos"],
        ["V", "Enfermedad vascular — 1 punto"],
        ["A", "Edad 65-74 años — 1 punto"],
        ["Nota", "Ya no incluye el punto por sexo femenino (a diferencia del CHA2DS2-VASc previo)"],
      ],
    },
    {
      titulo: "Criterios de Light — Trasudado vs. exudado pleural",
      filas: [
        ["Exudado si cumple ≥1 de:", "Proteína pleural/sérica >0.5"],
        ["", "LDH pleural/sérica >0.6"],
        ["", "LDH pleural > 2/3 del límite superior normal de LDH sérica"],
      ],
    },
    {
      titulo: "Duke-ISCVID 2023 — Endocarditis infecciosa definitiva",
      filas: [
        ["2 criterios mayores", "Hemocultivos positivos típicos + evidencia ecocardiográfica de afectación endocárdica"],
        ["1 mayor + 3 menores", "Alternativa diagnóstica"],
        ["5 criterios menores", "Alternativa diagnóstica sin criterio mayor"],
      ],
    },
    {
      titulo: "Anion gap y fórmula de Winter (compensación respiratoria esperada)",
      filas: [
        ["Anion gap", "Na⁺ − (Cl⁻ + HCO3⁻); normal ≈ 8-12"],
        ["Winter (acidosis metabólica)", "PaCO2 esperada = (1.5 × HCO3⁻) + 8 ± 2"],
      ],
    },
    {
      titulo: "GOLD 2026 — Clasificación ABE de EPOC",
      filas: [
        ["Grupo A", "Bajo riesgo de exacerbación, síntomas leves"],
        ["Grupo B", "Bajo riesgo de exacerbación, mayor carga sintomática"],
        ["Grupo E", "≥2 exacerbaciones moderadas o ≥1 con hospitalización en el último año"],
      ],
    },
    {
      titulo: "Nomograma de Rumack-Matthew — Intoxicación por acetaminofén",
      filas: [
        ["Momento de medición", "Nivel sérico válido a partir de 4 horas post-ingesta"],
        ["Uso", "Graficar nivel vs. tiempo para decidir necesidad de N-acetilcisteína"],
      ],
    },
    {
      titulo: "AKI — Criterios KDIGO (estadio 1)",
      filas: [
        ["Creatinina", "↑ ≥0.3 mg/dL en 48h, o ≥1.5x el basal en 7 días"],
        ["Diuresis", "<0.5 mL/kg/h por 6-12 horas"],
      ],
    },
  ];

  function renderizarTablas() {
    const cont = document.querySelector("[data-biblio-tablas]");
    if (!cont) return;
    cont.innerHTML = TABLAS_REFERENCIA
      .map(
        (tabla) => `
        <div class="card tabla-referencia">
          <h4>${escaparTexto(tabla.titulo)}</h4>
          <table class="analisis-tabla">
            <tbody>
              ${tabla.filas.map((fila) => `<tr><td><strong>${escaparTexto(fila[0])}</strong></td><td>${escaparTexto(fila[1])}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>`
      )
      .join("");
  }

  // --- Algoritmos (pasos clave, contenido ya coherente con el banco auditado) ---

  const ALGORITMOS = [
    {
      titulo: "STEMI — Decisión de reperfusión",
      pasos: [
        "Confirmar STEMI: dolor torácico + elevación del ST en ECG",
        "¿PCI disponible en <120 min desde el primer contacto médico?",
        "Sí → Angioplastia primaria (PCI)",
        "No → Fibrinólisis dentro de los primeros 10 min del diagnóstico",
        "Reevaluar respuesta a fibrinólisis a los 60-90 min; si falla, PCI de rescate",
      ],
    },
    {
      titulo: "Sepsis / shock séptico — Primeras medidas",
      pasos: [
        "Sospecha de sepsis → hemocultivos antes de antibióticos (sin retrasar su inicio)",
        "Antibiótico empírico de amplio espectro lo antes posible",
        "Cristaloides 30 mL/kg si hay hipoperfusión",
        "Si persiste hipotensión pese a líquidos → norepinefrina, meta PAM 65 mmHg",
        "Control de la fuente de infección (drenaje, retiro de dispositivo, etc.)",
      ],
    },
    {
      titulo: "Cetoacidosis diabética — Manejo inicial",
      pasos: [
        "Confirmar: glucemia alta + acidosis + cetonas positivas",
        "Verificar potasio sérico ANTES de insulina",
        "K+ <3.3 → reponer potasio primero, retrasar insulina",
        "K+ 3.3-5.3 → reponer potasio junto con insulina",
        "K+ >5.3 → iniciar insulina, monitorizar potasio",
        "Hidratación con solución salina isotónica en paralelo",
      ],
    },
    {
      titulo: "Anafilaxia — Tratamiento inmediato",
      pasos: [
        "Reconocer: piel/mucosas + compromiso respiratorio o cardiovascular",
        "Epinefrina intramuscular en cara anterolateral del muslo — de inmediato",
        "Posición supina con piernas elevadas si hay hipotensión",
        "Oxígeno suplementario si hay dificultad respiratoria",
        "Antihistamínico y corticoide como adyuvantes (no reemplazan la epinefrina)",
        "Observar 4-6h por riesgo de reacción bifásica",
      ],
    },
    {
      titulo: "Estado epiléptico — Manejo por tiempo",
      pasos: [
        "0-5 min: asegurar vía aérea, oxígeno, glucemia capilar",
        "5 min: benzodiacepina (lorazepam IV, o midazolam IM si no hay acceso)",
        "20 min si persiste: segunda línea — fenitoína, ácido valproico o levetiracetam IV",
        "40 min si persiste: considerar anestesia general (estado refractario)",
      ],
    },
  ];

  function renderizarAlgoritmos() {
    const cont = document.querySelector("[data-biblio-algoritmos]");
    if (!cont) return;
    cont.innerHTML = ALGORITMOS
      .map(
        (algo) => `
        <div class="card algoritmo-card">
          <h4>${escaparTexto(algo.titulo)}</h4>
          <ol class="algoritmo-pasos">
            ${algo.pasos.map((paso) => `<li>${escaparTexto(paso)}</li>`).join("")}
          </ol>
        </div>`
      )
      .join("");
  }

  // --- Recursos externos curados (fuentes explícitamente confiables) ---

  const RECURSOS = {
    "Videos educativos": [
      { nombre: "Osmosis", desc: "Videos animados de fisiopatología y manejo clínico", url: "https://www.osmosis.org" },
      { nombre: "Strong Medicine", desc: "Canal de medicina interna basada en evidencia", url: "https://www.youtube.com/@StrongMed" },
      { nombre: "ACP (American College of Physicians)", desc: "Recursos educativos oficiales de medicina interna", url: "https://www.acponline.org" },
      { nombre: "NEJM Videos in Clinical Medicine", desc: "Videos de procedimientos y casos del New England Journal of Medicine", url: "https://www.nejm.org/multimedia/medical-videos" },
    ],
    "Lecturas de referencia": [
      { nombre: "MKSAP (ACP)", desc: "Programa de autoevaluación de medicina interna, el más usado para certificación en EE.UU.", url: "https://www.acponline.org/featured-products/mksap-19" },
      { nombre: "Harrison's Principles of Internal Medicine", desc: "Texto de referencia clásico de medicina interna", url: "" },
      { nombre: "Oxford Handbook of Clinical Medicine", desc: "Manual de bolsillo de referencia rápida", url: "" },
    ],
    "Simuladores y práctica": [
      { nombre: "Mayo Clinic — ECG Library", desc: "Casos de electrocardiograma para práctica de interpretación", url: "https://www.mayoclinic.org" },
      { nombre: "Radiopaedia", desc: "Casos de radiología (radiografía, tomografía) de acceso abierto", url: "https://radiopaedia.org" },
      { nombre: "ABG Ninja", desc: "Simulador interactivo de interpretación de gasometría arterial", url: "https://www.abgninja.com" },
    ],
  };

  function renderizarRecursos() {
    const cont = document.querySelector("[data-biblio-recursos]");
    if (!cont) return;
    cont.innerHTML = Object.entries(RECURSOS)
      .map(
        ([categoria, items]) => `
        <div class="card recursos-categoria">
          <h4>${escaparTexto(categoria)}</h4>
          <ul class="recursos-lista">
            ${items
              .map(
                (r) => `
              <li>
                <strong>${r.url ? `<a href="${r.url}" target="_blank" rel="noopener noreferrer">${escaparTexto(r.nombre)}</a>` : escaparTexto(r.nombre)}</strong>
                <span class="recursos-lista__desc">${escaparTexto(r.desc)}</span>
              </li>`
              )
              .join("")}
          </ul>
        </div>`
      )
      .join("");
  }

  // --- Preparación para el examen (estrategia de examen, no contenido médico) ---

  const PREPARACION = [
    {
      titulo: "Manejo del tiempo durante el examen",
      puntos: [
        "Calcula tu ritmo antes de empezar: divide el tiempo total entre el número de preguntas para saber cuánto tiempo tienes por pregunta en promedio.",
        "No te quedes atascado: si una pregunta te toma más de 90 segundos sin que veas el camino claro, marca tu mejor opción, señálala para revisión, y continúa. Puedes volver al final si sobra tiempo.",
        "Revisa el reloj cada 25-30% del examen (no constantemente), para corregir el ritmo sin perder concentración.",
        "Deja los últimos minutos para revisar únicamente las preguntas que marcaste como dudosas, no para releer todo el examen desde el inicio.",
      ],
    },
    {
      titulo: "Cómo identificar distractores",
      puntos: [
        "Desconfía de las opciones con palabras absolutas ('siempre', 'nunca', 'todos los casos') — la medicina rara vez es tan categórica, y suelen ser la opción incorrecta.",
        "Las opciones que sí tienen matices o condiciones específicas ('en pacientes con...', 'salvo que...') suelen reflejar mejor la evidencia clínica real.",
        "Si dos opciones dicen prácticamente lo mismo con palabras distintas, generalmente ninguna de las dos es la respuesta — la respuesta correcta suele distinguirse claramente del resto.",
        "Cuidado con la opción 'obviamente correcta a primera vista': en preguntas bien diseñadas, el distractor más tentador suele ser el que parece correcto por una asociación superficial, no por el razonamiento clínico completo.",
        "Vuelve a leer el enunciado buscando la palabra clave que cambia todo (por ejemplo 'inicial' vs. 'definitivo', o 'más probable' vs. 'más grave') — muchas preguntas se fallan por no captar esa palabra, no por falta de conocimiento.",
      ],
    },
    {
      titulo: "Cómo priorizar información en el enunciado",
      puntos: [
        "Lee primero la pregunta final (qué te están pidiendo) antes de leer todo el caso clínico — así lees el caso ya sabiendo qué buscar.",
        "Distingue entre datos que cambian la conducta y datos de contexto: no toda la información del caso es igual de relevante para la respuesta.",
        "En preguntas de manejo, identifica si te preguntan por el paso INICIAL, el tratamiento DEFINITIVO, o la conducta ante FALLA del tratamiento inicial — son preguntas distintas aunque el caso sea el mismo.",
        "Si el caso incluye múltiples hallazgos anormales, pregúntate cuál de ellos es el que define la urgencia o la gravedad — frecuentemente ese es el dato que orienta la respuesta correcta.",
      ],
    },
    {
      titulo: "Manejo de la ansiedad durante el examen",
      puntos: [
        "Es normal no saber inmediatamente algunas preguntas — un examen bien diseñado incluye preguntas de distintos niveles de dificultad a propósito.",
        "Si sientes que la ansiedad sube, haz una pausa de 15-20 segundos: respira lento, relaja los hombros, y vuelve a la pregunta con la mente más clara.",
        "No dejes que una pregunta difícil 'contamine' tu confianza para las siguientes — cada pregunta es independiente.",
        "Confía en tu primera impresión razonada: cambiar respuestas por pura duda (sin un nuevo dato o razonamiento) suele empeorar el resultado más que ayudarlo.",
      ],
    },
    {
      titulo: "Errores frecuentes en exámenes de certificación",
      puntos: [
        "Responder según lo que 'siempre se ha hecho' en la práctica personal, en vez de según la guía o evidencia más actual — el examen evalúa el estándar vigente, no la costumbre local.",
        "Elegir la opción más agresiva o invasiva asumiendo que es la 'más completa' — en medicina basada en evidencia, la respuesta correcta suele ser la más apropiada para ese escenario específico, no la más exhaustiva.",
        "No leer todas las opciones antes de elegir: a veces la primera opción parece razonable, pero una posterior es más precisa para el caso descrito.",
        "Ignorar los datos demográficos del caso (edad, sexo, comorbilidades) — frecuentemente son la clave que distingue la respuesta correcta entre dos opciones clínicamente plausibles.",
      ],
    },
  ];

  function renderizarPreparacion() {
    const cont = document.querySelector("[data-biblio-preparacion]");
    if (!cont) return;
    cont.innerHTML = PREPARACION
      .map(
        (bloque) => `
        <div class="card preparacion-card">
          <h4>${escaparTexto(bloque.titulo)}</h4>
          <ul class="preparacion-lista">
            ${bloque.puntos.map((punto) => `<li>${escaparTexto(punto)}</li>`).join("")}
          </ul>
        </div>`
      )
      .join("");
  }

  // --- Navegación entre pestañas ---

  function mostrarPestana(nombre) {
    pestanaActiva = nombre;
    document.querySelectorAll("[data-biblio-panel]").forEach((el) => {
      el.hidden = el.dataset.biblioPanel !== nombre;
    });
    document.querySelectorAll("[data-biblio-tab]").forEach((el) => {
      el.classList.toggle("activo", el.dataset.biblioTab === nombre);
    });
  }

  function iniciar() {
    const seccion = document.querySelector("[data-seccion='biblioteca']");
    if (!seccion) return;

    document.querySelectorAll("[data-biblio-tab]").forEach((el) => {
      el.addEventListener("click", () => mostrarPestana(el.dataset.biblioTab));
    });

    document.querySelector("[data-biblio-flashcard-especialidad]")?.addEventListener("change", (e) => {
      filtroEspecialidad = e.target.value;
      aplicarFiltroFlashcards();
    });
    document.querySelector("[data-biblio-flashcard-siguiente]")?.addEventListener("click", () => {
      if (modoFlashcards !== "libre") return;
      if (indiceFlashcard < flashcardsFiltradas.length - 1) {
        indiceFlashcard++;
        volteada = false;
        renderizarFlashcardActual();
      }
    });
    document.querySelector("[data-biblio-flashcard-anterior]")?.addEventListener("click", () => {
      if (modoFlashcards !== "libre") return;
      if (indiceFlashcard > 0) {
        indiceFlashcard--;
        volteada = false;
        renderizarFlashcardActual();
      }
    });
    document.querySelector("[data-biblio-flashcard-barajar]")?.addEventListener("click", () => {
      aplicarFiltroFlashcards();
    });

    document.querySelector("[data-biblio-modo-repaso]")?.addEventListener("click", () => {
      iniciarModoRepaso();
    });
    document.querySelector("[data-biblio-modo-libre]")?.addEventListener("click", () => {
      volverAModoLibre();
    });

    poblarFiltroEspecialidad();
    aplicarFiltroFlashcards();
    actualizarContadorPendientes();
    renderizarTablas();
    renderizarAlgoritmos();
    renderizarRecursos();
    renderizarPreparacion();
    mostrarPestana("flashcards");
  }

  return { iniciar };
})();
