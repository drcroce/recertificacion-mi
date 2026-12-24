/**
 * data/questions/hematologia.js
 * Referencias: ASH guidelines (VTE 2020, transfusión de glóbulos
 * rojos 2025 -confirmar en cada consulta futura-), anemia ferropénica
 * (guías de práctica clínica generales).
  * Revisión de contenido: diciembre de 2026.
 */

const PREGUNTAS_HEMATOLOGIA = [
  {
    id: "HEMA-0001",
    especialidad: "Hematología",
    tema: "Anemia",
    nivel: "Básico",
    tipo: "Diagnóstico",
    enunciado: "Paciente con anemia microcítica hipocrómica, ferritina sérica baja, e hierro sérico bajo con capacidad total de fijación de hierro elevada. ¿Cuál es el diagnóstico más probable y el siguiente paso apropiado?",
    opciones: {
      A: "Anemia de enfermedad crónica; no requiere estudio adicional",
      B: "Anemia ferropénica; buscar la causa, sobre todo sangrado digestivo oculto",
      C: "Talasemia; iniciar suplementación de hierro sin más evaluación",
      D: "Anemia megaloblástica por déficit de vitamina B12",
      E: "Anemia hemolítica autoinmune",
    },
    respuestaCorrecta: "B",
    explicacion: "El patrón de ferritina baja, hierro sérico bajo y capacidad total de fijación de hierro elevada es característico de anemia ferropénica (a diferencia de la anemia de enfermedad crónica, donde la ferritina suele estar normal o elevada y la capacidad de fijación de hierro está baja o normal). En un adulto sin causa evidente de pérdida de hierro, debe buscarse activamente la causa subyacente, siendo el sangrado gastrointestinal oculto una causa importante a descartar, especialmente en hombres y mujeres postmenopáusicas.",
    justificacionDistractores: {
      A: "La anemia de enfermedad crónica típicamente muestra ferritina normal o elevada (reactante de fase aguda) con capacidad de fijación de hierro baja o normal, un patrón opuesto al descrito en este caso.",
      C: "En la talasemia, la ferritina y el hierro sérico suelen ser normales o elevados (no bajos), y el diagnóstico requiere estudios específicos (electroforesis de hemoglobina), no debe tratarse empíricamente con hierro sin confirmar el diagnóstico correcto.",
      D: "El déficit de vitamina B12 causa anemia macrocítica (no microcítica), con un patrón de laboratorio completamente distinto al descrito.",
      E: "La anemia hemolítica autoinmune se caracteriza por signos de hemólisis (reticulocitosis, LDH elevada, haptoglobina baja, bilirrubina indirecta elevada) y prueba de Coombs positiva, no por el patrón de deficiencia de hierro descrito.",
    },
    pearls: [
      "En un hombre adulto o mujer postmenopáusica con anemia ferropénica sin causa evidente (por ejemplo, dietética), siempre debe descartarse una fuente de sangrado gastrointestinal, incluyendo evaluación endoscópica según el contexto clínico.",
      "La AGA usa ferritina <45 ng/mL como corte para diagnosticar ferropenia en una persona con anemia. El hierro oral se da una vez al día o en días alternos: más dosis no aumentan la absorción.",
    ],
    referencias: [
      {
        guia: "American Gastroenterological Association Institute Guideline on the Gastrointestinal Evaluation of Iron Deficiency Anemia",
        anio: 2020,
        organizacion: "AGA",
      },
    ],
  },
  {
    id: "HEMA-0002",
    especialidad: "Hematología",
    tema: "Tromboembolismo venoso",
    nivel: "Intermedio",
    tipo: "Tratamiento",
    enunciado: "Paciente con trombosis venosa profunda proximal no provocada, sin cáncer activo ni otras contraindicaciones para anticoagulación prolongada. ¿Cuál es la duración mínima recomendada del tratamiento anticoagulante, y qué debe considerarse después de ese período?",
    opciones: {
      A: "6 semanas, con ecografía de control para suspender",
      B: "Al menos 3 meses y luego valorar tratamiento indefinido según el riesgo de sangrado",
      C: "12 meses fijos y suspender",
      D: "Indefinido en todos los casos, sin reevaluación",
      E: "3 meses y después aspirina de por vida",
    },
    respuestaCorrecta: "B",
    explicacion: "En trombosis venosa profunda proximal no provocada, se recomienda un mínimo de 3 meses de anticoagulación. Dado que se trata de un evento no provocado (mayor riesgo de recurrencia que los eventos provocados por factores transitorios), debe reevaluarse después de ese período si el paciente es candidato a anticoagulación extendida indefinida, balanceando el riesgo de recurrencia trombótica contra el riesgo de sangrado del tratamiento prolongado.",
    justificacionDistractores: {
      A: "Es insuficiente en una trombosis proximal, y la ecografía normal no predice por sí sola la ausencia de recurrencia.",
      C: "Tras un evento no provocado, el riesgo de recurrencia reaparece al suspender, sea cual sea la duración.",
      D: "La extensión se decide y se revisa al menos una vez al año según el riesgo de sangrado.",
      E: "La aspirina reduce menos la recurrencia que un anticoagulante oral en dosis reducida.",
    },
    pearls: [
      "Los eventos trombóticos 'no provocados' (sin un factor de riesgo transitorio claro identificable) tienen mayor tasa de recurrencia tras suspender la anticoagulación que los 'provocados', lo cual influye directamente en la decisión de extender el tratamiento.",
      "Pasados 6 meses puede usarse dosis reducida: apixabán 2.5 mg dos veces al día o rivaroxabán 10 mg al día.",
    ],
    referencias: [
      {
        guia: "American Society of Hematology 2020 Guidelines for Management of Venous Thromboembolism: Treatment of Deep Vein Thrombosis and Pulmonary Embolism",
        anio: 2020,
        organizacion: "ASH",
      },
    ],
  },
  {
    id: "HEMA-0003",
    especialidad: "Hematología",
    tema: "Transfusión sanguínea",
    nivel: "Intermedio",
    tipo: "Tratamiento",
    enunciado: "Paciente hospitalizado, hemodinámicamente estable, sin cardiopatía isquémica activa ni sangrado agudo, con hemoglobina de 7.2 g/dL en un control de rutina. ¿Cuál es la conducta más apropiada respecto a la transfusión de glóbulos rojos según el enfoque restrictivo actual?",
    opciones: {
      A: "Transfundir 1 unidad y repetir la hemoglobina",
      B: "No transfundir por ahora; umbral de 7 g/dL y vigilancia de síntomas",
      C: "Transfundir 2 unidades para llegar a 9 g/dL",
      D: "Eritropoyetina subcutánea",
      E: "Transfundir solo si baja de 5 g/dL",
    },
    respuestaCorrecta: "B",
    explicacion: "La evidencia actual respalda una estrategia transfusional restrictiva en la mayoría de los pacientes hospitalizados estables, con un umbral habitual alrededor de 7 g/dL (pudiendo ser algo más alto, cercano a 8 g/dL, en contextos específicos como cirugía cardiaca u ortopédica), transfundiendo según la combinación de valor de hemoglobina y contexto clínico (síntomas, comorbilidades) más que como una corrección automática de un número aislado.",
    justificacionDistractores: {
      A: "Está por encima del umbral y sin síntomas. La unidad única es la forma correcta de transfundir cuando sí hay indicación.",
      C: "La estrategia liberal no mejora los desenlaces en pacientes estables.",
      D: "Tarda semanas en actuar y no corrige una anemia hospitalaria aguda.",
      E: "El umbral aceptado en el paciente estable es 7 g/dL.",
    },
    pearls: [
      "La estrategia restrictiva de transfusión ha demostrado ser al menos igual de segura (y en algunos contextos superior) que la estrategia liberal, reduciendo la exposición innecesaria a los riesgos asociados a la transfusión de hemoderivados.",
      "Umbrales AABB 2023: 7 g/dL en general, 7.5 en cirugía cardiaca, 8 en cirugía ortopédica o cardiopatía previa. En el infarto agudo con anemia, el ensayo MINT inclina a mantenerla cerca de 10.",
    ],
    referencias: [
      {
        guia: "Red Blood Cell Transfusion: 2023 AABB International Guidelines",
        anio: 2023,
        organizacion: "AABB",
      },
    ],
  },
  {
    id: "HEMA-0004",
    especialidad: "Hematología",
    tema: "Púrpura trombocitopénica inmune",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado: "Paciente con trombocitopenia aislada (plaquetas 18,000/µL), sin anemia ni leucopenia, sin esplenomegalia, sin otros hallazgos sistémicos, y frotis de sangre periférica sin esquistocitos. ¿Cuál es el diagnóstico más probable y su naturaleza?",
    opciones: {
      A: "Púrpura trombocitopénica trombótica; requiere plasmaféresis urgente",
      B: "Púrpura trombocitopénica inmune, un diagnóstico de exclusión",
      C: "Coagulación intravascular diseminada; iniciar reposición agresiva de factores de coagulación",
      D: "Leucemia aguda; requiere quimioterapia inmediata sin más estudios",
      E: "Anemia hemolítica microangiopática; iniciar tratamiento con eculizumab de inmediato",
    },
    respuestaCorrecta: "B",
    explicacion: "La trombocitopenia aislada, sin anemia, sin esquistocitos en el frotis (que descartan microangiopatías trombóticas), sin organomegalia ni otros hallazgos sistémicos, es característica de la púrpura trombocitopénica inmune (PTI), que es un diagnóstico de exclusión tras descartar otras causas de trombocitopenia (medicamentosa, infecciosa, autoinmune sistémica, neoplásica, microangiopática).",
    justificacionDistractores: {
      A: "La púrpura trombocitopénica trombótica típicamente cursa con anemia hemolítica microangiopática (con esquistocitos presentes en el frotis) además de trombocitopenia, hallazgo ausente en este caso.",
      C: "La coagulación intravascular diseminada se asocia a alteración de múltiples parámetros de coagulación (tiempo de protrombina, fibrinógeno, dímero D) y habitualmente un contexto clínico desencadenante (sepsis, trauma grave), no una trombocitopenia aislada sin otros hallazgos.",
      D: "La leucemia aguda característicamente se presenta con alteraciones en más de una línea celular (anemia, trombocitopenia, y hallazgos en el recuento/frotis de leucocitos como blastos), no con trombocitopenia aislada sin otros hallazgos.",
      E: "La anemia hemolítica microangiopática (como en síndrome hemolítico urémico) requiere evidencia de hemólisis y esquistocitos, ausentes en este caso; el eculizumab no es tratamiento de primera línea sin ese diagnóstico confirmado.",
    },
    pearls: [
      "La PTI es un diagnóstico de exclusión: no existe una prueba confirmatoria específica, por lo que siempre debe descartarse activamente otras causas de trombocitopenia antes de establecer el diagnóstico.",
      "En adultos con menos de 30 000 plaquetas/µL se trata con un curso corto de corticoides, de 6 semanas o menos (prednisona, o dexametasona 40 mg por 4 días). La ASH 2026 sugiere combinarlo desde el inicio con rituximab o un agente trombopoyético. Pida siempre VIH y hepatitis C.",
      "Si el sangrado amenaza la vida se combinan corticoide en dosis alta, inmunoglobulina IV, plaquetas, ácido tranexámico y un agonista de trombopoyetina.",
    ],
    referencias: [
      {
        guia: "American Society of Hematology 2026 guidelines for immune thrombocytopenia: initial and second-line therapy for adults",
        organizacion: "ASH",
        anio: 2026,
        comentario: "Actualización parcial de la de 2019. DOI 10.1182/bloodadvances.2026021269",
      },
      {
        guia: "American Society of Hematology 2019 Guidelines for Immune Thrombocytopenia",
        organizacion: "ASH",
        anio: 2019,
        comentario: "Siguen vigentes el umbral de tratamiento y la duración del corticoide.",
      },
    ],
  },
  {
    id: "HEMA-0005",
    especialidad: "Hematología",
    tema: "Mieloma múltiple",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado: "Paciente de 68 años con dolor óseo, anemia, insuficiencia renal, e hipercalcemia. El estudio muestra 15% de células plasmáticas clonales en médula ósea y un pico monoclonal significativo en electroforesis de proteínas séricas. ¿Qué acrónimo agrupa los criterios de daño de órgano que, junto con la clonalidad plasmática, definen el diagnóstico de mieloma múltiple sintomático?",
    opciones: {
      A: "CRAB: hipercalcemia, insuficiencia renal, anemia y lesiones óseas",
      B: "SLiM: plasmocitos ≥60%, cadenas ligeras ≥100 y lesiones focales en resonancia",
      C: "POEMS: polineuropatía, organomegalia, endocrinopatía, proteína M y piel",
      D: "ISS: albúmina y beta-2 microglobulina",
      E: "MGUS: proteína M <3 g/dL y plasmocitos <10%",
    },
    respuestaCorrecta: "A",
    explicacion: "El acrónimo CRAB (hiperCalcemia, insuficiencia Renal, Anemia, lesiones óseas líticas —Bone—) agrupa los criterios clásicos de daño de órgano relacionado con el mieloma. Junto con la evidencia de clonalidad de células plasmáticas (≥10% en médula ósea, o plasmocitoma confirmado por biopsia), la presencia de al menos uno de estos criterios (o de los biomarcadores adicionales definidos por el International Myeloma Working Group) establece el diagnóstico de mieloma múltiple sintomático que requiere iniciar tratamiento, diferenciándolo de la gammapatía monoclonal de significado incierto o el mieloma indolente, que no requieren tratamiento inmediato.",
    justificacionDistractores: {
      B: "Son biomarcadores que también definen mieloma activo, pero no miden daño de órgano.",
      C: "Es un síndrome paraneoplásico distinto.",
      D: "Es un sistema de estadificación pronóstica.",
      E: "Es la fase previa, sin daño de órgano.",
    },
    pearls: [
      "La actualización 2024 de las guías NCCN incorporó el uso de terapia cuádruple (agregando un cuarto fármaco al esquema tradicional de tres) como tratamiento primario preferido en pacientes candidatos a trasplante autólogo de células madre, y recomienda fuertemente el PET/CT basal, dado su valor tanto diagnóstico como pronóstico.",
      "Los criterios actuales son SLiM-CRAB: basta uno. SLiM incluye plasmocitos ≥60%, cociente de cadenas ligeras ≥100 y más de una lesión focal ≥5 mm en resonancia.",
    ],
    referencias: [
      {
        guia: "NCCN Clinical Practice Guidelines in Oncology: Multiple Myeloma",
        anio: 2024,
        organizacion: "NCCN",
      },
    ],
  },
  {
    id: "HEMA-0006",
    especialidad: "Hematología",
    tema: "Leucemia mieloide aguda",
    nivel: "Avanzado",
    tipo: "Urgencias",
    enunciado: "Paciente con leucemia mieloide aguda de reciente diagnóstico presenta recuento de leucocitos de 150,000/µL, con síntomas de confusión y disnea. ¿Qué complicación debe sospecharse con máxima urgencia, y cuál es una medida a evitar en su manejo inicial?",
    opciones: {
      A: "Leucostasis; evitar la transfusión de glóbulos rojos que no sea urgente",
      B: "Los síntomas descritos no tienen relación con el recuento de leucocitos extremadamente elevado",
      C: "Se debe transfundir glóbulos rojos de inmediato como primera medida, independientemente del nivel de hemoglobina, para mejorar la oxigenación tisular",
      D: "La leucostasis no es una complicación reconocida de la leucemia mieloide aguda con hiperleucocitosis",
      E: "El manejo de la leucostasis no requiere ninguna medida urgente y puede diferirse varios días sin consecuencias",
    },
    respuestaCorrecta: "A",
    explicacion: "Un recuento de leucocitos extremadamente elevado (hiperleucocitosis, generalmente >100,000/µL) con síntomas de compromiso de órganos (confusión por compromiso del sistema nervioso central, disnea por compromiso pulmonar) sugiere leucostasis, una emergencia oncológica causada por la obstrucción de la microcirculación por los blastos leucémicos. El manejo urgente puede incluir leucaféresis e inicio temprano de citorreducción (hidroxiurea o quimioterapia), y se debe evitar la transfusión de glóbulos rojos no urgente, ya que aumentar la viscosidad sanguínea puede empeorar paradójicamente la leucostasis.",
    justificacionDistractores: {
      B: "Los síntomas de confusión y disnea en el contexto de hiperleucocitosis extrema son precisamente las manifestaciones clásicas de leucostasis por obstrucción microvascular, con relación causal directa reconocida.",
      C: "Transfundir glóbulos rojos de forma no urgente en este contexto puede aumentar la viscosidad sanguínea y empeorar la leucostasis; se debe ser cauteloso con las transfusiones en este escenario específico, reservándolas para cuando sean clínicamente indispensables.",
      D: "La leucostasis es una complicación bien reconocida y potencialmente fatal de la hiperleucocitosis en leucemias agudas, particularmente la mieloide, y requiere reconocimiento y manejo urgente.",
      E: "La leucostasis es una verdadera emergencia oncológica que requiere manejo urgente inmediato, no puede diferirse varios días sin riesgo de deterioro clínico significativo o muerte.",
    },
    pearls: [
      "La leucostasis es más frecuente y de mayor riesgo en la leucemia mieloide aguda que en la linfoide, dado el mayor tamaño y la menor deformabilidad de los blastos mieloides comparados con los linfoides.",
    ],
    referencias: [
      {
        guia: "NCCN Clinical Practice Guidelines in Oncology: Acute Myeloid Leukemia",
        anio: 2024,
        organizacion: "NCCN",
      },
    ],
  },
  {
    id: "HEMA-0007",
    especialidad: "Hematología",
    tema: "Leucemia linfocítica crónica",
    nivel: "Intermedio",
    tipo: "Tratamiento",
    enunciado: "Paciente con leucemia linfocítica crónica de reciente diagnóstico, asintomático, con linfocitosis leve y sin citopenias, adenopatías significativas, ni organomegalia. ¿Cuál es la conducta apropiada respecto al inicio de tratamiento?",
    opciones: {
      A: "Observación, sin tratamiento inmediato",
      B: "Iniciar quimioinmunoterapia agresiva de inmediato en todo paciente con diagnóstico de LLC, independientemente de la presencia de síntomas o citopenias",
      C: "El trasplante alogénico de células madre es el tratamiento de primera línea en todos los pacientes con LLC de reciente diagnóstico",
      D: "La ausencia de síntomas descarta por completo el diagnóstico de leucemia linfocítica crónica",
      E: "Se debe iniciar un inhibidor de BTK inmediatamente en todos los casos asintomáticos para prevenir la progresión de la enfermedad",
    },
    respuestaCorrecta: "A",
    explicacion: "En pacientes con leucemia linfocítica crónica asintomática y de bajo riesgo (sin citopenias significativas, adenopatías voluminosas, organomegalia sintomática, u otros criterios de progresión), la conducta estándar es la observación activa ('watch and wait'), ya que el inicio temprano de tratamiento no ha demostrado mejorar la supervivencia global comparado con diferir el tratamiento hasta que aparezcan indicaciones específicas basadas en síntomas o progresión de la enfermedad.",
    justificacionDistractores: {
      B: "Iniciar tratamiento agresivo de inmediato en todo paciente diagnosticado, independientemente de síntomas o citopenias, contradice el principio establecido de observación activa en la enfermedad asintomática de bajo riesgo.",
      C: "El trasplante alogénico no es el tratamiento de primera línea estándar para la LLC de reciente diagnóstico; se reserva para casos seleccionados de alto riesgo o enfermedad refractaria, después de haber agotado otras líneas de tratamiento.",
      D: "La leucemia linfocítica crónica puede ser completamente asintomática al momento del diagnóstico, identificada incidentalmente por linfocitosis en un hemograma de rutina; la ausencia de síntomas no descarta el diagnóstico.",
      E: "Los inhibidores de BTK y otras terapias dirigidas se reservan para cuando existe indicación de tratamiento (síntomas o progresión), no se inician de rutina en todo paciente asintomático solo para 'prevenir' la progresión, dado que el beneficio de esa estrategia no está establecido.",
    },
    pearls: [
      "El tratamiento de la LLC ha evolucionado significativamente en la última década, con un desplazamiento desde la quimioinmunoterapia tradicional hacia terapias dirigidas (inhibidores de BTK, inhibidores de BCL-2) cuando el tratamiento sí está indicado.",
    ],
    referencias: [
      {
        guia: "Chronic Lymphocytic Leukemia: 2025 Update on the Epidemiology, Pathogenesis, Diagnosis, and Therapy",
        anio: 2025,
        organizacion: "American Journal of Hematology",
      },
    ],
  },
  {
    id: "HEMA-0008",
    especialidad: "Hematología",
    tema: "Linfoma de Hodgkin",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado: "Paciente joven presenta adenopatía cervical indolora, fiebre, sudoración nocturna, y pérdida de peso. La biopsia ganglionar confirma linfoma de Hodgkin, con células de Reed-Sternberg identificadas. ¿Qué sistema se utiliza para la estadificación, y qué estudio de imagen es fundamental en este proceso?",
    opciones: {
      A: "Clasificación de Lugano (Ann Arbor modificada), con PET/CT",
      B: "Clasificación de Lugano, con biopsia de médula ósea obligatoria",
      C: "Sistema de Rai, con hemograma y examen físico",
      D: "Índice pronóstico IPI, con LDH",
      E: "Ann Arbor, con resonancia de cuerpo entero como primera opción",
    },
    respuestaCorrecta: "A",
    explicacion: "El linfoma de Hodgkin se estadifica utilizando el sistema de Ann Arbor (con la modificación de la clasificación de Lugano para linfomas, que incorpora el uso rutinario de PET/CT). El PET/CT es fundamental tanto para la estadificación inicial (identificando la extensión de la enfermedad, incluyendo sitios extraganglionares) como para la evaluación de la respuesta durante y después del tratamiento, siendo una herramienta central en el manejo moderno de esta enfermedad.",
    justificacionDistractores: {
      B: "Con PET/CT, la biopsia de médula ya no es necesaria de rutina en el linfoma de Hodgkin.",
      C: "Se usa en la leucemia linfocítica crónica.",
      D: "Estima pronóstico en linfoma difuso de células B grandes; no estadifica.",
      E: "La resonancia es una alternativa en el embarazo. El estándar es el PET/CT.",
    },
    pearls: [
      "La presencia de células de Reed-Sternberg (células grandes binucleadas, con apariencia característica en 'ojos de búho') en la biopsia es el hallazgo histopatológico distintivo que confirma el diagnóstico de linfoma de Hodgkin clásico.",
    ],
    referencias: [
      {
        guia: "NCCN Clinical Practice Guidelines in Oncology: Hodgkin Lymphoma",
        anio: 2024,
        organizacion: "NCCN",
      },
    ],
  },
  {
    id: "HEMA-0009",
    especialidad: "Hematología",
    tema: "Anemia de células falciformes",
    nivel: "Intermedio",
    tipo: "Urgencias",
    enunciado: "Paciente con anemia de células falciformes conocida presenta dolor óseo intenso generalizado, similar a episodios previos de crisis vasooclusiva. ¿Cuál es el pilar del manejo agudo de esta crisis?",
    opciones: {
      A: "Analgesia rápida, casi siempre con opioides, hidratación y búsqueda de complicaciones",
      B: "Los opioides están completamente contraindicados en el manejo del dolor de la crisis vasooclusiva, independientemente de la intensidad",
      C: "La transfusión de intercambio (exanguinotransfusión) es siempre el primer paso obligatorio en toda crisis vasooclusiva no complicada",
      D: "El manejo del dolor debe retrasarse hasta confirmar mediante estudios de imagen que se trata efectivamente de una crisis vasooclusiva",
      E: "La hidroxiurea es el tratamiento del episodio agudo de crisis vasooclusiva",
    },
    respuestaCorrecta: "A",
    explicacion: "El pilar del manejo agudo de la crisis vasooclusiva dolorosa en anemia de células falciformes es la analgesia agresiva y oportuna (frecuentemente requiriendo opioides dada la intensidad característica del dolor), junto con hidratación intravenosa y oxígeno suplementario si hay hipoxemia, mientras se investigan activamente posibles factores precipitantes o complicaciones asociadas, como el síndrome torácico agudo, que requiere reconocimiento temprano dado su potencial gravedad.",
    justificacionDistractores: {
      B: "Los opioides no están contraindicados en el manejo de la crisis vasooclusiva; de hecho, son frecuentemente necesarios dada la intensidad severa del dolor característico de estos episodios, y su uso oportuno y adecuado es parte del estándar de manejo.",
      C: "La transfusión de intercambio no es el primer paso obligatorio en toda crisis vasooclusiva no complicada; se reserva para situaciones específicas más graves, como el síndrome torácico agudo severo, el accidente cerebrovascular agudo, o el priapismo refractario.",
      D: "El manejo del dolor no debe retrasarse esperando confirmación por imagen en un paciente con historia conocida de anemia de células falciformes y presentación típica de crisis vasooclusiva; el tratamiento analgésico oportuno es prioritario.",
      E: "La hidroxiurea es un tratamiento preventivo a largo plazo que reduce la frecuencia de crisis vasooclusivas futuras, no es el tratamiento del episodio agudo en curso.",
    },
    pearls: [
      "El síndrome torácico agudo (nuevo infiltrado pulmonar con síntomas respiratorios en un paciente con anemia de células falciformes) es una complicación grave que puede desarrollarse durante una crisis vasooclusiva y requiere vigilancia activa, dado su potencial de progresión rápida y mayor mortalidad asociada.",
      "La primera dosis de analgésico debe darse en la primera hora desde la llegada. Hidrate sin exceso: la sobrecarga favorece el síndrome torácico agudo.",
    ],
    referencias: [
      {
        guia: "Evidence-Based Management of Sickle Cell Disease: Expert Panel Report",
        anio: 2014,
        organizacion: "National Heart, Lung, and Blood Institute",
      },
      {
        guia: "American Society of Hematology 2020 guidelines for sickle cell disease: management of acute and chronic pain",
        organizacion: "ASH",
        anio: 2020,
        comentario: "DOI 10.1182/bloodadvances.2020001851",
      },
    ],
  },
  {
    id: "HEMA-0010",
    especialidad: "Hematología",
    tema: "Policitemia vera",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado: "Paciente presenta prurito acuagénico (tras el baño), eritromelalgia, y hematocrito elevado de forma persistente. Se sospecha policitemia vera. ¿Qué mutación genética se identifica en la gran mayoría de los casos, y qué complicación debe vigilarse activamente dado el riesgo asociado a esta enfermedad?",
    opciones: {
      A: "JAK2 V617F; trombosis arterial y venosa",
      B: "CALR; sangrado digestivo",
      C: "JAK2 V617F; transformación a mieloma",
      D: "BCR::ABL1; crisis blástica",
      E: "MPL; infarto esplénico",
    },
    respuestaCorrecta: "A",
    explicacion: "La mutación JAK2 (V617F, en el exón 14, en cerca del 95% de los casos, y mutaciones del exón 12 en la mayoría de los restantes) se identifica en la gran mayoría de los pacientes con policitemia vera, siendo un criterio diagnóstico mayor según los criterios de la OMS. El principal riesgo asociado a esta enfermedad es el tromboembólico (tanto arterial como venoso), que constituye la principal causa de morbimortalidad, por lo que el manejo incluye estrategias para reducir este riesgo (flebotomía terapéutica, aspirina en dosis baja, y citorreducción en pacientes de alto riesgo).",
    justificacionDistractores: {
      B: "CALR aparece en trombocitemia esencial y mielofibrosis, casi nunca en policitemia vera.",
      C: "La policitemia vera puede evolucionar a mielofibrosis o leucemia mieloide aguda, no a mieloma.",
      D: "BCR::ABL1 define la leucemia mieloide crónica.",
      E: "MPL se encuentra en trombocitemia esencial y mielofibrosis.",
    },
    pearls: [
      "El prurito acuagénico (desencadenado característicamente por el contacto con agua, especialmente el baño) es un síntoma relativamente específico y frecuentemente reportado en la policitemia vera, útil como pista clínica en la evaluación.",
      "Meta de hematocrito menor de 45% (CYTO-PV). Aspirina en dosis baja para todos, salvo contraindicación, y citorreducción si hay más de 60 años o trombosis previa.",
    ],
    referencias: [
      {
        guia: "NCCN Clinical Practice Guidelines in Oncology: Myeloproliferative Neoplasms",
        anio: 2024,
        organizacion: "NCCN",
      },
    ],
  },
  {
    id: "HEMA-0011",
    especialidad: "Hematología",
    tema: "Coagulación intravascular diseminada",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado: "Paciente con sepsis desarrolla sangrado en varios sitios de punción, trombocitopenia progresiva, tiempo de protrombina y TTPa prolongados, dímero D muy elevado y fibrinógeno bajo. ¿Cuál es el diagnóstico y el principio del tratamiento?",
    opciones: {
      A: "Coagulación intravascular diseminada; tratar la sepsis y transfundir solo si sangra o tiene alto riesgo",
      B: "CID; plasma y plaquetas hasta normalizar los valores",
      C: "Púrpura trombótica trombocitopénica; recambio plasmático",
      D: "Coagulopatía por hepatopatía; vitamina K",
      E: "CID; heparina a dosis plena",
    },
    respuestaCorrecta: "A",
    explicacion: "El patrón de laboratorio descrito (trombocitopenia, prolongación de PT y TTPa, dímero D elevado, fibrinógeno bajo) en el contexto de sepsis es característico de coagulación intravascular diseminada. El principio fundamental del manejo es tratar agresivamente la causa subyacente (en este caso, la sepsis), ya que la CID es un síndrome secundario a un proceso desencadenante; el soporte transfusional (plaquetas, plasma fresco congelado, crioprecipitado según los déficits específicos identificados) se reserva para pacientes con sangrado activo clínicamente significativo o alto riesgo de sangrado, no se administra de forma rutinaria solo por anormalidades de laboratorio sin sangrado.",
    justificacionDistractores: {
      B: "No se corrigen cifras: los hemoderivados se dan por sangrado o antes de un procedimiento.",
      C: "En la PTT el tiempo de protrombina, el TTPa y el fibrinógeno son normales.",
      D: "El dímero D muy alto con caída progresiva del fibrinógeno y las plaquetas en sepsis orienta a CID.",
      E: "Se considera cuando predomina la trombosis. Aquí hay sangrado.",
    },
    pearls: [
      "La CID puede presentarse con un espectro que va desde predominio hemorrágico hasta predominio trombótico, dependiendo de la causa subyacente y la fase del proceso, lo que influye en las decisiones específicas de manejo más allá del principio general de tratar la causa.",
      "Metas orientativas en la CID con sangrado: plaquetas >50 000/µL y fibrinógeno >150 mg/dL.",
    ],
    referencias: [
      {
        guia: "Guidance for Diagnosis and Treatment of DIC from Harmonization of the Recommendations from Three Guidelines",
        anio: 2013,
        organizacion: "International Society on Thrombosis and Haemostasis",
      },
      {
        guia: "Updated definition and scoring of disseminated intravascular coagulation in 2025",
        organizacion: "ISTH",
        anio: 2025,
        comentario: "Propone detectar la fase temprana según la enfermedad de base. DOI 10.1016/j.jtha.2025.03.038",
      },
    ],
  },
  {
    id: "HEMA-0012",
    especialidad: "Hematología",
    tema: "Anemia megaloblástica",
    nivel: "Básico",
    tipo: "Diagnóstico",
    enunciado: "Paciente con anemia macrocítica, glositis y parestesias en manos y pies. El frotis muestra neutrófilos hipersegmentados. ¿Cuál es la deficiencia más probable y qué complicación neurológica hay que buscar, aunque la anemia sea leve?",
    opciones: {
      A: "Vitamina B12; degeneración combinada subaguda de la médula",
      B: "Folato; degeneración combinada subaguda",
      C: "Vitamina B1; encefalopatía de Wernicke",
      D: "Cobre; neuropatía óptica",
      E: "Hierro; síndrome de piernas inquietas",
    },
    respuestaCorrecta: "A",
    explicacion: "El cuadro de anemia macrocítica con neutrófilos hipersegmentados, glositis, y síntomas neurológicos (parestesias) es característico de la deficiencia de vitamina B12. Es importante investigar activamente la degeneración combinada subaguda de la médula espinal (que afecta los cordones posteriores y laterales, causando alteración de la propiocepción/vibración y signos de neurona motora superior), ya que esta complicación neurológica puede presentarse incluso antes de que se manifieste la anemia franca, y si no se trata oportunamente con reposición de B12, puede dejar secuelas neurológicas permanentes.",
    justificacionDistractores: {
      B: "El déficit de folato produce la misma anemia, pero no la lesión medular característica.",
      C: "Cursa con confusión, ataxia y oftalmoplejía, sin anemia megaloblástica.",
      D: "Puede imitar la mielopatía, pero es mucho menos frecuente y no produce hipersegmentación típica.",
      E: "La ferropenia da microcitosis.",
    },
    pearls: [
      "A diferencia de la deficiencia de folato, la deficiencia de vitamina B12 puede causar manifestaciones neurológicas significativas (degeneración combinada subaguda); por ello, nunca debe tratarse empíricamente solo con ácido fólico sin descartar o corregir simultáneamente un posible déficit de B12, ya que el folato puede corregir la anemia mientras el daño neurológico subyacente continúa progresando sin ser detectado.",
      "La metformina y los inhibidores de bomba de protones usados por años son causas frecuentes. Según NICE, una B12 total menor de 180 pg/mL confirma el déficit y una mayor de 350 lo hace poco probable. Entre ambas, pida ácido metilmalónico. Un hemograma normal no lo descarta. El óxido nitroso puede precipitar el cuadro.",
    ],
    referencias: [
      {
        guia: "Vitamin B12 deficiency in over 16s: diagnosis and management (NG239)",
        organizacion: "NICE",
        anio: 2024,
      },
      {
        guia: "Guidelines for the diagnosis and treatment of cobalamin and folate disorders",
        organizacion: "British Society for Haematology",
        anio: 2014,
        comentario: "DOI 10.1111/bjh.12959",
      },
    ],
  },
];

MedIntBankLoader.registrarLote(PREGUNTAS_HEMATOLOGIA);
