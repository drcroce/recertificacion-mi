/**
 * modules/biblioteca.js
 * Tarjetas (una por pregunta, con repaso programado), tablas,
 * algoritmos, cambios de guías, recursos y preparación.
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
      // Una tarjeta por pregunta. Se conserva el id "-pearl-0" para no perder
      // el calendario de repaso guardado con la versión anterior.
      mazo.push({
        id: `${pregunta.id}-pearl-0`,
        preguntaId: pregunta.id,
        especialidad: pregunta.especialidad,
        tema: pregunta.tema,
        frente: pregunta.enunciado,
        reverso: pregunta.opciones[pregunta.respuestaCorrecta],
        perlas: pregunta.pearls,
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

  function tarjetaHTML(carta, dificil) {
    return `
      <button type="button" class="flashcard ${volteada ? "flashcard--volteada" : ""}" data-flashcard-superficie>
        <span class="flashcard__pista">${escaparTexto(carta.especialidad)}${dificil ? ", marcada como difícil" : ""}</span>
        <span class="flashcard__texto">${escaparTexto(carta.frente)}</span>
        ${
          volteada
            ? `<span class="flashcard__respuesta">${escaparTexto(carta.reverso)}</span>
               ${carta.perlas.map((p) => `<span class="flashcard__perla">${escaparTexto(p)}</span>`).join("")}`
            : '<span class="flashcard__pista">Responda mentalmente y toque para ver la respuesta</span>'
        }
      </button>`;
  }

  function renderizarFlashcardActual() {
    const cont = document.querySelector("[data-biblio-flashcard]");
    const contProgreso = document.querySelector("[data-biblio-flashcard-progreso]");
    document.querySelector("[data-biblio-nav-libre]").hidden = false;
    marcarModo();
    if (flashcardsFiltradas.length === 0) {
      cont.innerHTML = '<p class="estado-vacio">No hay tarjetas para este filtro.</p>';
      contProgreso.textContent = "";
      return;
    }
    cont.innerHTML = tarjetaHTML(flashcardsFiltradas[indiceFlashcard], false);
    contProgreso.textContent = `Tarjeta ${indiceFlashcard + 1} de ${flashcardsFiltradas.length}`;
    cont.querySelector("[data-flashcard-superficie]").addEventListener("click", () => {
      volteada = !volteada;
      renderizarFlashcardActual();
    });
    actualizarBotonesFlashcard();
  }

  function marcarModo() {
    const repaso = modoFlashcards === "repaso";
    [["[data-biblio-modo-repaso]", repaso], ["[data-biblio-modo-libre]", !repaso]].forEach(([sel, on]) => {
      const b = document.querySelector(sel);
      b.classList.toggle("btn--primario", on);
      b.classList.toggle("btn--secundario", !on);
      b.setAttribute("aria-pressed", on);
    });
    document.querySelector("[data-biblio-flashcard-barajar]").hidden = repaso;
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
    el.textContent = pendientes === 0 ? "Nada pendiente hoy" : `${pendientes} para hoy`;
  }

  function iniciarModoRepaso() {
    modoFlashcards = "repaso";
    const mazoCompleto = barajar(construirMazoCompleto()).filter((c) => !filtroEspecialidad || c.especialidad === filtroEspecialidad);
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
    marcarModo();
    if (!cont) return;

    if (colaRepaso.length === 0) {
      cont.innerHTML = '<p class="estado-vacio">No hay tarjetas para hoy. Puede seguir en "Explorar".</p>';
      if (contProgreso) contProgreso.textContent = "";
      return;
    }

    if (indiceRepaso >= colaRepaso.length) {
      cont.innerHTML = '<p class="estado-vacio">Terminó el repaso de hoy.</p>';
      if (contProgreso) contProgreso.textContent = "";
      actualizarContadorPendientes();
      return;
    }

    const actual = colaRepaso[indiceRepaso];
    const dificiles = new Set(MedIntStorage.get("progreso:dificiles", []));
    const esDificil = dificiles.has(actual.preguntaId);

    cont.innerHTML = `
      ${tarjetaHTML(actual, esDificil)}
      ${
        volteada
          ? `
        <div class="repaso-calificacion">
          <p class="repaso-calificacion__pregunta">¿Cuánto le costó recordarla?</p>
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
        if (calificacion === 0) colaRepaso.push(actual); // vuelve al final de esta misma sesión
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

  // --- Tablas de referencia rápida ---

  const TABLAS_REFERENCIA = [
    {
      titulo: "GOLD 2027: grupos ABE de EPOC",
      filas: [
        ["A", "Sin exacerbaciones en el último año, mMRC 0-1 y CAT <10. Un broncodilatador."],
        ["B", "Sin exacerbaciones, mMRC ≥2 o CAT ≥10. LABA + LAMA."],
        ["E", "Una o más exacerbaciones moderadas o graves en el último año. LABA + LAMA; triple terapia si los eosinófilos son ≥300/µL."],
        ["Cambio", "Hasta 2025 el grupo E pedía 2 moderadas o 1 con hospitalización."],
      ],
    },
    {
      titulo: "Potasio en la cetoacidosis (consenso 2024)",
      filas: [
        ["<3.5 mEq/L", "Reponer a 10 mEq/h y retrasar la insulina"],
        ["3.5-5.0 mEq/L", "Insulina y potasio en los líquidos, por lo común 20-30 mEq por litro; meta 4-5"],
        [">5.0 mEq/L", "Insulina sin potasio; medir a las 2 horas y luego cada 4"],
      ],
    },
    {
      titulo: "Compensación ácido-base",
      filas: [
        ["Acidosis metabólica", "PaCO2 = 1.5 × HCO3 + 8 ± 2 (Winter)"],
        ["Alcalosis metabólica", "PaCO2 = 40 + 0.7 × (HCO3 − 24) ± 2"],
        ["Acidosis respiratoria", "HCO3 sube 1 (aguda) o 4 (crónica) por cada 10 mmHg"],
        ["Alcalosis respiratoria", "HCO3 baja 2 (aguda) o 5 (crónica) por cada 10 mmHg"],
        ["Anion gap", "Na − (Cl + HCO3), normal 8-12. Sume 2.5 por cada 1 g/dL de albúmina bajo 4"],
        ["PaCO2 fuera de rango", "Menor que la esperada: alcalosis respiratoria añadida. Mayor: acidosis respiratoria añadida"],
      ],
    },
    {
      titulo: "Vigilancia tras polipectomía (USMSTF 2020)",
      filas: [
        ["1-2 adenomas <10 mm", "7-10 años"],
        ["3-4 adenomas <10 mm", "3-5 años"],
        ["5-10, o ≥10 mm, velloso o displasia de alto grado", "3 años"],
        ["Más de 10", "1 año"],
      ],
    },
    {
      titulo: "Presión arterial: metas en urgencias",
      filas: [
        ["Emergencia hipertensiva", "Bajar no más de 25% en la primera hora"],
        ["Disección aórtica", "Sistólica <120 mmHg y frecuencia ≤60 lpm"],
        ["Hemorragia intracerebral", "Sistólica 130-140 mmHg en 30-60 min (AHA/ASA 2026)"],
        ["Ictus isquémico con trombólisis", "<185/110 antes y <180/105 durante 24 horas"],
        ["Shock séptico", "PAM 65 mmHg; 60-65 en ≥65 años (SSC 2026)"],
      ],
    },
    {
      titulo: "CHA2DS2-VA (ESC 2024)",
      filas: [
        ["C, H, D, V", "Insuficiencia cardiaca, hipertensión, diabetes, enfermedad vascular: 1 punto cada una"],
        ["A2 / A", "75 años o más: 2 puntos / 65-74 años: 1 punto"],
        ["S2", "Ictus, AIT o embolia previos: 2 puntos"],
        ["Conducta", "2 o más: anticoagular. 1: considerar"],
      ],
    },
    {
      titulo: "Criterios de Light",
      filas: [
        ["Exudado si cumple al menos 1", "Proteína pleural/sérica >0.5; LDH pleural/sérica >0.6; LDH pleural mayor de dos tercios del límite superior sérico"],
        ["Si toma diuréticos", "Gradiente de albúmina suero-pleura >1.2 g/dL sugiere trasudado"],
      ],
    },
    {
      titulo: "Endocarditis: Duke-ISCVID 2023",
      filas: [
        ["Definitiva", "2 mayores, 1 mayor + 3 menores, o 5 menores"],
        ["Posible", "1 mayor + 1 menor, o 3 menores"],
        ["Mayores", "Microbiología, imagen (ecocardiograma, TC o PET/CT) o hallazgo quirúrgico"],
      ],
    },
    {
      titulo: "Lesión renal aguda (KDIGO)",
      filas: [
        ["Estadio 1", "Creatinina 1.5-1.9 × basal o +0.3 mg/dL en 48 h; diuresis <0.5 mL/kg/h por 6-12 h"],
        ["Estadio 2", "2.0-2.9 × basal; diuresis <0.5 mL/kg/h por 12 h o más"],
        ["Estadio 3", "3 × basal, creatinina ≥4 mg/dL o diálisis; <0.3 mL/kg/h por 24 h o anuria 12 h"],
      ],
    },
    {
      titulo: "Tamizajes con cambios recientes",
      filas: [
        ["Mama", "40-74 años, mamografía cada 2 años (2024)"],
        ["Colon", "45-75 años (2021)"],
        ["Cuello uterino", "30-65 años, prueba de VPH cada 5 años, también con autotoma (HRSA 2026)"],
        ["Pulmón", "50-80 años con ≥20 paquetes-año, tomografía de baja dosis anual (2021)"],
        ["Diabetes tipo 2", "35-70 años con sobrepeso u obesidad (2021)"],
        ["Aorta abdominal", "Hombres de 65-75 años que han fumado, una ecografía (2019)"],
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

  // --- Algoritmos ---

  const ALGORITMOS = [
    {
      titulo: "STEMI: decisión de reperfusión",
      pasos: [
        "ECG en los primeros 10 minutos; añadir V3R-V4R si es inferior",
        "¿Angioplastia posible en menos de 120 minutos desde el diagnóstico? Sí: angioplastia primaria (meta <60 min en centro con hemodinámica, <90 min si se traslada)",
        "No, y con menos de 12 horas de síntomas: fibrinólisis en los 10 minutos siguientes al diagnóstico",
        "Trasladar de inmediato tras la fibrinólisis y repetir el ECG a los 60-90 minutos",
        "Si el ST baja menos de 50%: angioplastia de rescate. Si baja: coronariografía entre 2 y 24 horas",
      ],
    },
    {
      titulo: "Sepsis y shock séptico (SSC 2026)",
      pasos: [
        "Medir lactato y tomar hemocultivos sin retrasar el antibiótico",
        "Antibiótico en la primera hora si hay shock o sepsis probable",
        "Cristaloides en bolo; revalorar con llenado capilar, lactato y medidas dinámicas",
        "Norepinefrina si persiste la hipotensión, por vía periférica si el acceso central demora",
        "Meta de PAM 65 mmHg; 60-65 desde los 65 años",
        "Dosis en ascenso: añadir vasopresina. Shock que sigue con vasopresor: hidrocortisona 200 mg al día",
        "Controlar el foco lo antes posible",
      ],
    },
    {
      titulo: "Cetoacidosis diabética (consenso 2024)",
      pasos: [
        "Confirmar: glucosa ≥200 mg/dL o diabetes conocida, cetonas ≥3 mmol/L, y pH <7.3 o bicarbonato <18 mEq/L",
        "Cristaloides 500-1000 mL/h las primeras 2-4 horas, ajustados a cardiopatía y función renal",
        "Potasio antes de la insulina: si es <3.5 mEq/L, reponer y esperar",
        "Insulina 0.1 UI/kg/h IV",
        "Añadir dextrosa cuando la glucosa baje de 250 mg/dL, o desde el inicio si es euglucémica",
        "Resolución: cetonas <0.6 mmol/L y pH ≥7.3 o bicarbonato ≥18. Insulina subcutánea 1-2 horas antes de cerrar la infusión",
      ],
    },
    {
      titulo: "Anafilaxia",
      pasos: [
        "Epinefrina 0.01 mg/kg IM (máximo 0.5 mg) en la cara anterolateral del muslo",
        "Acostado con piernas elevadas; sentado si predomina la disnea. No ponerlo de pie de golpe",
        "Oxígeno y cristaloides 500-1000 mL si hay hipotensión",
        "Repetir la epinefrina cada 5-15 minutos; infusión IV si no responde a 2-3 dosis",
        "Antihistamínico y corticoide solo después, como complemento",
        "Observar al menos 1 hora si fue leve y resolvió con una dosis; 6 horas o más si fue grave o necesitó varias",
      ],
    },
    {
      titulo: "Estado epiléptico",
      pasos: [
        "0-5 min: vía aérea, oxígeno, glucemia capilar, acceso venoso",
        "5-20 min: lorazepam 4 mg IV o midazolam 10 mg IM; repetir una vez el lorazepam",
        "20-40 min: levetiracetam 60 mg/kg, valproato 40 mg/kg o fosfenitoína 20 mg/kg IV",
        "Más de 40 min: anestésico en infusión, intubación y EEG continuo",
      ],
    },
    {
      titulo: "Hiperpotasemia con cambios en el ECG",
      pasos: [
        "Gluconato de calcio al 10%, 30 mL IV en 10 minutos; repetir si persisten los cambios",
        "Insulina regular 10 UI IV con 25 g de glucosa; si la glucemia previa es <126 mg/dL, seguir con glucosa al 10% a 50 mL/h por 5 horas. Vigilar la glucemia 6 horas",
        "Salbutamol nebulizado 10-20 mg, junto con la insulina y nunca solo",
        "Bicarbonato solo si hay acidosis metabólica grave",
        "Eliminar: diurético si orina, quelante nuevo (ciclosilicato de sodio y circonio o patirómero), y diálisis si no cede o hay anuria",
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

  // --- Cambios de guías 2024-2026 ---

  const NOVEDADES = [
    ["EPOC", "Grupo E con 2 exacerbaciones moderadas", "Basta 1 exacerbación moderada", "GOLD 2026 y 2027", "NEUMO-0001"],
    ["Hemorragia intracerebral", "Sistólica de 140 mmHg (130-150)", "130-140 mmHg en 30-60 minutos", "AHA/ASA 2026", "NEURO-0017"],
    ["Crisis de asma", "Saturación de 93-95%", "92-95%; oxígeno solo si baja de 92%", "GINA 2026", "NEUMO-0012"],
    ["Trombocitopenia inmune", "Corticoide solo al inicio", "Se sugiere añadir rituximab o un agente trombopoyético", "ASH 2026", "HEMA-0004"],
    ["Encefalopatía hepática", "Rifaximina solo si hay recurrencia", "Se sugiere añadirla también en el episodio agudo", "ACG 2026", "HEPATO-0001"],
    ["Hepatitis B inmunotolerante", "Observar", "Se sugiere tratar si hay más de 40 años, inflamación o fibrosis", "AASLD/IDSA 2025", "HEPATO-0004"],
    ["Enfermedad celíaca en adultos", "Biopsia siempre", "Sin biopsia en casos seleccionados con anticuerpos ≥10 veces el límite (Europa)", "ESsCD 2025 y BSG 2026", "GASTRO-0006"],
    ["Neumonía de la comunidad", "Mínimo 5 días de antibiótico", "3 a 5 días si hay estabilidad clínica", "ATS 2025", "NEUMO-0005"],
    ["Cuello uterino", "Citología, VPH o ambas, sin preferencia", "Prueba de VPH preferida, con autotoma como opción", "HRSA 2026 y ACS 2025", "ONCO-0005"],
    ["Cáncer colorrectal", "Heces o colonoscopia", "Prueba en sangre, solo si rechaza las demás", "ACS 2026", "ONCO-0002"],
    ["Polimialgia reumática", "Prednisona 12.5-25 mg", "15-25 mg; anti-IL-6 en casos seleccionados", "EULAR 2025", "REUMA-0006"],
    ["Artritis reumatoide", "Biológico o inhibidor de JAK si falla el metotrexato", "Biológico; el inhibidor de JAK, tras valorar sus riesgos", "EULAR 2025", "REUMA-0002"],
    ["Voluntad anticipada en Ecuador", "Sin ley específica", "Reconocida al final de la vida, incluida la no reanimación", "Ley de Cuidados Paliativos 2025", "ETICA-0003"],
    ["Sepsis", "PAM 65 mmHg para todos", "60-65 mmHg desde los 65 años", "SSC 2026", "INFE-0001"],
    ["Riesgo cardiovascular", "Pooled Cohort Equations, umbral de 7.5%", "PREVENT; riesgo intermedio desde 5%", "ACC/AHA 2026", "PREV-0002"],
    ["Colesterol", "Umbral de 70 mg/dL en prevención secundaria (ACC/AHA)", "Meta <55 mg/dL en muy alto riesgo", "ACC/AHA 2026", "CARD-0008"],
    ["Insuficiencia cardiaca", "Tres fenotipos, con FEVI ligeramente reducida", "Dos: FEVI <50% y ≥50%", "ESC 2026", "CARD-0005"],
    ["Embolia pulmonar", "Masiva, submasiva y de bajo riesgo", "Categorías A a E (ESC 2019 sigue con tres niveles)", "AHA/ACC 2026", "CARD-0015"],
    ["Ictus menor", "Doble antiagregación con NIHSS ≤3 en 24 horas", "NIHSS ≤5 y hasta 72 horas", "AHA/ASA 2026", "NEURO-0013"],
    ["Trauma", "ABCDE", "xABCDE: primero la hemorragia exanguinante", "ATLS 11, 2025", "URG-0006"],
    ["Hemorragia digestiva baja", "Colonoscopia en 24 horas", "Durante el ingreso, sin urgencia", "ACG 2023", "GASTRO-0012"],
    ["Cetoacidosis", "Potasio <3.3 mEq/L para retrasar la insulina", "<3.5 mEq/L", "Consenso ADA/EASD 2024", "ENDO-0003"],
    ["SCA sin elevación del ST", "Coronariografía en 24 horas, clase I en alto riesgo", "Clase IIa: debe considerarse", "ESC 2023", "CARD-0002"],
    ["Infección urinaria", "Complicada: hombre, diabetes o anomalía urológica", "Complicada: la que sobrepasa la vejiga, en ambos sexos", "IDSA 2025", "INFE-0002"],
    ["Malaria por P. vivax", "Primaquina 14 días", "Tafenoquina en dosis única como alternativa en Sudamérica", "OMS 2025", "INFE-0012"],
    ["Síndrome hepatorrenal", "48 horas de albúmina antes del diagnóstico", "24 horas según ADQI/ICA; en discusión", "ADQI/ICA 2024", "NEFR-0012"],
    ["iSGLT2 antes de cirugía", "Suspender 3 días (ertugliflozina 4)", "Individualizar; la ficha de la FDA mantiene los 3-4 días", "ADA 2027", "ENDO-0018"],
    ["Migraña aguda", "Cambiar el AINE por un triptán", "Añadir el triptán al AINE", "ACP 2025", "NEURO-0007"],
    ["Colangitis biliar primaria", "Ácido obeticólico en segunda línea", "Retirado; elafibranor o seladelpar", "AGA/AASLD 2026", "HEPATO-0010"],
    ["Esclerosis múltiple", "Cuatro localizaciones y diseminación en tiempo", "Cinco, con nervio óptico; el tiempo no siempre se exige", "McDonald 2024", "NEURO-0005"],
    ["Diabetes insípida", "Central y nefrogénica", "Deficiencia y resistencia a la vasopresina", "Cambio de nombre, 2022", "HIDRO-0006"],
    ["Paro por hipotermia (<30 °C)", "Hasta tres descargas antes de recalentar", "Una descarga; las siguientes y la epinefrina, desde 30 °C (Europa admite tres)", "AHA 2025", "URG-0005"],
    ["Hipertensión portal", "Baveno VII", "Baveno VIII: carvedilol para prevenir la descompensación, y la rigidez del bazo ayuda a estimar el riesgo", "Baveno VIII, 2026", "HEPATO-0003"],
    ["Hígado graso", "Hígado graso no alcohólico (NAFLD)", "Enfermedad esteatósica metabólica (MASLD)", "Consenso 2023", "HEPATO-0007"],
  ];

  function renderizarNovedades() {
    document.querySelector("[data-biblio-novedades]").innerHTML = NOVEDADES.map(
      ([tema, antes, ahora, fuente, id]) => `
        <li class="novedad">
          <h4>${escaparTexto(tema)}</h4>
          <dl><div><dt>Antes</dt><dd>${escaparTexto(antes)}</dd></div><div><dt>Ahora</dt><dd><strong>${escaparTexto(ahora)}</strong></dd></div></dl>
          <p>${escaparTexto(fuente)}. <button type="button" class="enlace" data-novedad="${id}">Ver la pregunta</button></p>
        </li>`
    ).join("");
  }

  // --- Recursos externos ---

  const RECURSOS = {
    "Guías clínicas": [
      { nombre: "ESC Guidelines", desc: "Guías europeas de cardiología, texto completo", url: "https://www.escardio.org/guidelines" },
      { nombre: "ADA Standards of Care", desc: "Diabetes, se actualiza cada diciembre", url: "https://diabetesjournals.org/care" },
      { nombre: "KDIGO", desc: "Guías de nefrología", url: "https://kdigo.org/guidelines/" },
      { nombre: "GOLD", desc: "Informe anual de EPOC", url: "https://goldcopd.org" },
      { nombre: "GINA", desc: "Informe anual de asma", url: "https://ginasthma.org" },
      { nombre: "USPSTF", desc: "Tamizajes y prevención", url: "https://www.uspreventiveservicestaskforce.org" },
    ],
    "Práctica y autoevaluación": [
      { nombre: "ACP: MKSAP", desc: "Autoevaluación de medicina interna, de pago", url: "https://www.acponline.org" },
      { nombre: "Radiopaedia", desc: "Casos de imagen de acceso abierto", url: "https://radiopaedia.org" },
      { nombre: "Aprende Fácil EKG", desc: "Guía de electrocardiografía del Dr. Luis Croce", url: "https://www.drluiscroce.com/ekg/" },
    ],
    "Riesgo cardiovascular": [
      { nombre: "Calculadora PREVENT", desc: "American Heart Association", url: "https://professional.heart.org/en/guidelines-and-statements/prevent-calculator" },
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
      titulo: "Antes del examen",
      puntos: [
        "Responda preguntas en vez de releer. Recuperar la información de memoria fija mejor que repasarla con la vista.",
        "Mezcle especialidades. Cuesta más que estudiar por bloques, pero se retiene mejor.",
        "Espacie el repaso. Lo que falle volverá al día siguiente, y lo que acierte tardará cada vez más.",
        "Haga un simulacro completo por semana en el último mes, con el mismo tiempo por pregunta que el examen real.",
      ],
    },
    {
      titulo: "Manejo del tiempo",
      puntos: [
        "Calcule su ritmo: tiempo total entre número de preguntas.",
        "Si a los 90 segundos no ve el camino, marque su mejor opción, señálela y siga.",
        "Mire el reloj cada cuarta parte del examen.",
        "Use los últimos minutos para las señaladas, no para releer todo.",
      ],
    },
    {
      titulo: "Cómo leer el caso",
      puntos: [
        "Lea primero la pregunta final y después el caso.",
        "Ubique qué le piden: paso inicial, tratamiento definitivo o conducta cuando falló lo anterior.",
        "Fíjese en edad, sexo, embarazo, función renal y anticoagulantes: suelen decidir entre dos opciones razonables.",
        "Si la pregunta cita una guía, responda según esa guía. Europa y Estados Unidos difieren en hipertensión, fibrilación auricular y embolia pulmonar.",
      ],
    },
    {
      titulo: "Al elegir",
      puntos: [
        "Piense la respuesta antes de mirar las opciones y búsquela después.",
        "Lea todas las opciones aunque la primera le convenza.",
        "La opción más agresiva o más completa no es siempre la correcta.",
        "Cambie una respuesta si encuentra una razón. Al revisar exámenes reales, la mayoría de los cambios pasan de incorrecto a correcto (Kruger y cols., 2005).",
        "No deje preguntas en blanco si el examen no resta puntos.",
      ],
    },
    {
      titulo: "Si aparece la ansiedad",
      puntos: [
        "Pare 15 segundos, suelte los hombros y alargue la espiración.",
        "Una pregunta difícil no dice nada de la siguiente.",
        "Si se bloquea, salte a una pregunta de un tema que domine y vuelva después.",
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
      el.setAttribute("aria-pressed", el.dataset.biblioTab === nombre);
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
      if (modoFlashcards === "repaso") iniciarModoRepaso();
      else aplicarFiltroFlashcards();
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
    renderizarNovedades();
    renderizarRecursos();
    renderizarPreparacion();
    document.querySelector("[data-biblio-novedades]").addEventListener("click", (e) => {
      const b = e.target.closest("[data-novedad]");
      if (b) MedIntEstudio.abrir({ busqueda: b.dataset.novedad });
    });
    mostrarPestana("flashcards");
  }

  return { iniciar };
})();
