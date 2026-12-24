/**
 * data/questions/farmacologia-clinica.js
 * Contenido de principios farmacológicos generales, ampliamente
 * establecido; referencias a guías de dosificación renal y de
 * interacciones relevantes.
  * Revisión de contenido: diciembre de 2026.
 */

const PREGUNTAS_FARMACOLOGIA_CLINICA = [
  {
    id: "FARMA-0001",
    especialidad: "Farmacología clínica",
    tema: "Ajuste de dosis en insuficiencia renal",
    nivel: "Intermedio",
    tipo: "Farmacología",
    enunciado: "Paciente con TFG estimada de 25 mL/min/1.73m² requiere iniciar un antibiótico de eliminación predominantemente renal. ¿Qué principio general debe aplicarse respecto a la dosificación?",
    opciones: {
      A: "No requiere ningún ajuste de dosis, ya que la eliminación hepática siempre compensa la función renal reducida",
      B: "Ajustar la dosis, el intervalo o ambos según la función renal",
      C: "Se debe duplicar la dosis habitual para compensar la menor eliminación",
      D: "El ajuste de dosis solo es relevante en diálisis, no en enfermedad renal crónica no dialítica",
      E: "Todos los antibióticos requieren el mismo tipo de ajuste independientemente de su vía de eliminación",
    },
    respuestaCorrecta: "B",
    explicacion: "Para fármacos de eliminación predominantemente renal, la función renal reducida (TFG de 25 mL/min/1.73m² en este caso) requiere ajuste de la dosis, del intervalo de administración, o de ambos, según las recomendaciones específicas de cada fármaco, para evitar la acumulación del medicamento y el riesgo de toxicidad asociado a niveles séricos excesivos.",
    justificacionDistractores: {
      A: "La afirmación de que la eliminación hepática siempre compensa la función renal reducida es incorrecta; los fármacos de eliminación predominantemente renal dependen específicamente de la función renal para su depuración, y esta vía no se sustituye automáticamente por la hepática.",
      C: "Duplicar la dosis en un contexto de menor eliminación renal aumentaría el riesgo de acumulación y toxicidad, exactamente lo opuesto al ajuste apropiado.",
      D: "El ajuste de dosis es relevante en todo el espectro de la enfermedad renal crónica según el grado de disminución de la TFG, no solo en el contexto de diálisis; muchos fármacos requieren ajuste ya en etapas moderadas de ERC.",
      E: "El tipo y magnitud del ajuste de dosis depende de las características farmacocinéticas específicas de cada fármaco (proporción de eliminación renal vs. hepática, margen terapéutico, entre otros), no es uniforme para todos los medicamentos.",
    },
    pearls: [
      "Los fármacos con estrecho margen terapéutico y eliminación predominantemente renal (por ejemplo, ciertos antibióticos, digoxina) requieren particular atención al ajuste de dosis en insuficiencia renal, dado el mayor riesgo de toxicidad si se acumulan.",
      "En sepsis, la primera dosis de antibiótico se da completa: el ajuste renal empieza en la dosis de mantenimiento.",
    ],
    referencias: [
      {
        guia: "KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease",
        anio: 2024,
        organizacion: "KDIGO",
      },
    ],
  },
  {
    id: "FARMA-0002",
    especialidad: "Farmacología clínica",
    tema: "Interacciones medicamentosas",
    nivel: "Intermedio",
    tipo: "Farmacología",
    enunciado: "Paciente en tratamiento crónico con warfarina inicia un curso de un antibiótico que inhibe potentemente el citocromo P450 (por ejemplo, un macrólido o una fluoroquinolona con ese perfil). ¿Qué efecto es más probable sobre el INR del paciente, y qué conducta es apropiada?",
    opciones: {
      A: "El INR probablemente disminuirá, reduciendo el efecto anticoagulante, sin requerir monitorización adicional",
      B: "El INR subirá; controlarlo a los 3-5 días y ajustar la warfarina",
      C: "No existe interacción relevante entre antibióticos y warfarina",
      D: "El efecto de la interacción es impredecible y no amerita ningún ajuste en la vigilancia clínica",
      E: "Se debe duplicar la dosis de warfarina de forma preventiva ante cualquier antibiótico nuevo",
    },
    respuestaCorrecta: "B",
    explicacion: "Los inhibidores del citocromo P450 (varios macrólidos, fluoroquinolonas, azoles antifúngicos, entre otros) pueden reducir el metabolismo de la warfarina, aumentando sus niveles séricos y por tanto el INR, incrementando el riesgo de sangrado. Ante el inicio de un fármaco con potencial de interacción significativa, se recomienda monitorización más frecuente del INR durante y después del curso de tratamiento concomitante, con ajuste de dosis de warfarina según sea necesario.",
    justificacionDistractores: {
      A: "La inhibición del metabolismo de la warfarina tiende a aumentar (no disminuir) sus niveles séricos y el INR, incrementando el riesgo de sangrado, no reduciendo el efecto anticoagulante.",
      C: "Existen interacciones bien documentadas y clínicamente relevantes entre múltiples antibióticos y la warfarina, mediadas tanto por inhibición enzimática como por alteración de la flora intestinal productora de vitamina K.",
      D: "Aunque la magnitud puede variar, el efecto general de los inhibidores del CYP450 sobre la warfarina es predecible en dirección (aumento del INR) y sí amerita vigilancia clínica activa, no ausencia de monitorización.",
      E: "Duplicar la dosis de warfarina de forma preventiva sin monitorización del INR es peligroso; el ajuste de dosis debe guiarse por los valores reales de INR obtenidos durante la vigilancia, no aplicarse empíricamente sin datos.",
    },
    pearls: [
      "La warfarina es uno de los fármacos con mayor número de interacciones clínicamente relevantes documentadas; cualquier cambio en la medicación concomitante de un paciente anticoagulado con warfarina debe hacer considerar la necesidad de monitorización adicional del INR.",
      "Las interacciones más peligrosas son con trimetoprim-sulfametoxazol, metronidazol y fluconazol, que inhiben CYP2C9. La rifampicina y la carbamazepina hacen lo contrario: bajan el INR.",
      "El efecto puede ser tardío: con amoxicilina se han descrito elevaciones desde los 7 días y hasta después de terminar el antibiótico. Siga controlando el INR.",
      "Sin confirmar en la fuente original: el plazo de 3-5 días para el primer INR es práctica habitual, sin que se encontrara en una guía.",
    ],
    referencias: [
      {
        guia: "Pharmacology and Management of the Vitamin K Antagonists: American College of Chest Physicians Evidence-Based Clinical Practice Guidelines",
        anio: 2012,
        organizacion: "ACCP",
      },
      {
        guia: "Warfarin and Antibiotics: Drug Interactions and Clinical Considerations",
        organizacion: "Life (Basel)",
        anio: 2023,
        comentario: "DOI 10.3390/life13081661",
      },
    ],
  },
  {
    id: "FARMA-0003",
    especialidad: "Farmacología clínica",
    tema: "Reacciones adversas a medicamentos",
    nivel: "Básico",
    tipo: "Prevención",
    enunciado: "Un paciente desarrolla una reacción adversa grave e inesperada tras la administración de un medicamento recientemente comercializado. ¿Cuál es la conducta apropiada del médico tratante respecto al reporte de este evento?",
    opciones: {
      A: "No es necesario reportar la reacción si el paciente se recupera sin secuelas",
      B: "Notificarlo al sistema de farmacovigilancia, aunque el paciente se recupere",
      C: "Solo se debe reportar si el fabricante del medicamento lo solicita directamente",
      D: "El reporte de reacciones adversas es responsabilidad exclusiva del farmacéutico, no del médico tratante",
      E: "Reportar solo si el evento ocurre en el contexto de un ensayo clínico formal",
    },
    respuestaCorrecta: "B",
    explicacion: "Los sistemas de farmacovigilancia dependen en gran medida del reporte espontáneo de reacciones adversas por parte de los profesionales de salud, especialmente para reacciones graves o inesperadas (no descritas previamente en la información del producto), incluso si el paciente se recupera completamente, ya que estos reportes son fundamentales para la detección temprana de señales de seguridad que podrían no haberse identificado durante los ensayos clínicos previos a la comercialización.",
    justificacionDistractores: {
      A: "La recuperación completa del paciente no elimina el valor del reporte; la finalidad de la farmacovigilancia es detectar patrones de seguridad a nivel poblacional, no solo documentar desenlaces individuales graves.",
      C: "El reporte de reacciones adversas es una responsabilidad activa del profesional de salud tratante, no algo que deba esperar a ser solicitado por el fabricante; los sistemas de farmacovigilancia dependen de reportes proactivos y espontáneos.",
      D: "Aunque los farmacéuticos también pueden y deben reportar reacciones adversas, esta responsabilidad no es exclusiva de ellos; todos los profesionales de salud, incluidos los médicos tratantes, tienen un rol activo en el reporte.",
      E: "El reporte de reacciones adversas es relevante tanto en el contexto de ensayos clínicos como en la práctica clínica habitual (farmacovigilancia post-comercialización); de hecho, la vigilancia post-comercialización es crucial precisamente porque detecta eventos que no se manifestaron durante los ensayos clínicos previos, más limitados en tamaño y duración.",
    },
    pearls: [
      "La farmacovigilancia post-comercialización (Fase IV) es esencial porque los ensayos clínicos previos a la aprobación, aunque rigurosos, tienen tamaños de muestra y duración limitados que pueden no detectar reacciones adversas raras o de aparición tardía.",
      "En Ecuador se notifica al Centro Nacional de Farmacovigilancia de la ARCSA, con la ficha amarilla o en línea (VigiFlow eForms). Se incluyen reacciones adversas, fallas terapéuticas y errores de medicación con daño. Basta la sospecha: no hace falta demostrar la causalidad.",
    ],
    referencias: [
      {
        guia: "Instructivo externo IE-B.5.1.4-EA-01, notificación de eventos adversos a medicamentos, versión 5.0",
        organizacion: "ARCSA (Ecuador)",
        anio: 2026,
        comentario: "Vigente desde el 4 de septiembre de 2026.",
      },
      {
        guia: "Adverse drug reactions: definitions, diagnosis, and management",
        organizacion: "Lancet",
        anio: 2000,
        comentario: "DOI 10.1016/S0140-6736(00)02799-9",
      },
    ],
  },
  {
    id: "FARMA-0004",
    especialidad: "Farmacología clínica",
    tema: "Reacciones adversas a medicamentos",
    nivel: "Básico",
    tipo: "Farmacología",
    enunciado: "Un paciente desarrolla sedación excesiva tras recibir una dosis estándar de un opioide, un efecto predecible y relacionado con la dosis del fármaco. Otro paciente desarrolla una reacción anafiláctica tras la primera exposición a un antibiótico, un evento impredecible e independiente de la dosis. ¿Cómo se clasifican estas dos reacciones adversas según el sistema de clasificación tipo A/tipo B?",
    opciones: {
      A: "Sedación por opioide, tipo A; anafilaxia, tipo B",
      B: "Sedación por opioide, tipo B; anafilaxia, tipo A",
      C: "Ambas son tipo A",
      D: "Ambas son tipo B",
      E: "Sedación, tipo C; anafilaxia, tipo D",
    },
    respuestaCorrecta: "A",
    explicacion: "El sistema de clasificación de reacciones adversas a medicamentos distingue entre reacciones tipo A (predecibles, relacionadas con la dosis, y explicables por el mecanismo farmacológico conocido del fármaco, como la sedación excesiva por opioides) y reacciones tipo B (impredecibles, generalmente no relacionadas con la dosis, y frecuentemente de base inmunológica o idiosincrática, como la anafilaxia a un antibiótico). Esta distinción es útil clínicamente porque las reacciones tipo A frecuentemente pueden manejarse ajustando la dosis, mientras que las tipo B típicamente requieren evitar completamente el fármaco causante.",
    justificacionDistractores: {
      B: "Está invertido: A es predecible y dependiente de la dosis.",
      C: "La anafilaxia no depende de la dosis ni del efecto farmacológico.",
      D: "La sedación es una extensión del efecto del opioide.",
      E: "C son las reacciones por uso crónico y D las tardías, como la teratogenia.",
    },
    pearls: [
      "Las reacciones tipo A representan la gran mayoría (aproximadamente 80%) de todas las reacciones adversas a medicamentos, siendo generalmente manejables mediante ajuste de dosis, mientras que las reacciones tipo B, aunque menos frecuentes, suelen ser más graves y requerir suspensión completa del fármaco.",
      "La clasificación completa va de la A a la F: A, dosis; B, idiosincrasia; C, dosis y tiempo; D, tardía; E, al suspender; F, falla del tratamiento.",
    ],
    referencias: [
      {
        guia: "Adverse drug reactions: definitions, diagnosis, and management",
        organizacion: "Lancet",
        anio: 2000,
        comentario: "Edwards y Aronson. Origen de la clasificación A-F. DOI 10.1016/S0140-6736(00)02799-9",
      },
    ],
  },
  {
    id: "FARMA-0005",
    especialidad: "Farmacología clínica",
    tema: "Farmacogenómica",
    nivel: "Intermedio",
    tipo: "Farmacología",
    enunciado: "Paciente con stent coronario reciente por un síndrome coronario agudo recibirá clopidogrel. ¿Qué variante genética reduce su eficacia y qué se recomienda si está presente?",
    opciones: {
      A: "Metabolizadores lentos de CYP2C19: se activa menos y conviene prasugrel o ticagrelor",
      B: "Metabolizadores lentos de CYP2D6: se activa menos y conviene duplicar la dosis",
      C: "Metabolizadores ultrarrápidos de CYP2C19: se elimina antes y conviene ticagrelor",
      D: "Variantes de VKORC1: hay más sangrado y conviene reducir la dosis",
      E: "Variantes de SLCO1B1: hay más miopatía y conviene suspender",
    },
    respuestaCorrecta: "A",
    explicacion: "El clopidogrel es un profármaco que requiere activación metabólica mediante la enzima CYP2C19 para convertirse en su metabolito activo, el cual ejerce el efecto antiagregante plaquetario. Los pacientes con variantes genéticas de función reducida de esta enzima (metabolizadores pobres o intermedios) tienen una conversión disminuida a la forma activa, resultando en menor efecto antiagregante y, consecuentemente, mayor riesgo de eventos cardiovasculares adversos, incluyendo la trombosis del stent en pacientes sometidos a intervención coronaria percutánea. En estos pacientes identificados (mediante pruebas farmacogenómicas cuando están disponibles), puede considerarse el uso de un antiagregante alternativo (como prasugrel o ticagrelor) que no depende de esta vía metabólica específica.",
    justificacionDistractores: {
      B: "CYP2D6 activa la codeína y el tramadol, no el clopidogrel.",
      C: "Los ultrarrápidos activan más el clopidogrel, no menos.",
      D: "VKORC1 modifica la respuesta a la warfarina.",
      E: "SLCO1B1 se relaciona con la miopatía por simvastatina.",
    },
    pearls: [
      "Las pruebas farmacogenómicas para CYP2C19 pueden ayudar a identificar pacientes con metabolismo reducido antes de decidir la estrategia antiagregante, aunque su implementación rutinaria varía según el contexto clínico y la disponibilidad de estas pruebas.",
      "Omeprazol y esomeprazol inhiben CYP2C19 y se evitan con clopidogrel. Si necesita protección gástrica, use pantoprazol. El prasugrel está contraindicado con ictus o AIT previos.",
    ],
    referencias: [
      {
        guia: "Clinical Pharmacogenetics Implementation Consortium Guideline for CYP2C19 Genotype and Clopidogrel Therapy",
        anio: 2022,
        organizacion: "CPIC",
      },
    ],
  },
  {
    id: "FARMA-0006",
    especialidad: "Farmacología clínica",
    tema: "Prescripción en el embarazo",
    nivel: "Intermedio",
    tipo: "Farmacología",
    enunciado: "Médico debe prescribir un medicamento a una paciente embarazada. ¿Cuál es el principio general que debe guiar la decisión de prescripción de cualquier fármaco durante el embarazo, más allá de categorías de riesgo simplificadas?",
    opciones: {
      A: "Comparar el beneficio materno con el riesgo fetal según el fármaco, el trimestre y las alternativas",
      B: "Todos los medicamentos están absolutamente contraindicados durante cualquier etapa del embarazo, sin excepción",
      C: "El riesgo de cualquier medicamento es idéntico independientemente del trimestre del embarazo en que se administre",
      D: "Las categorías de riesgo en el embarazo previamente utilizadas (A, B, C, D, X) siguen siendo el sistema de clasificación vigente y recomendado sin ninguna limitación reconocida",
      E: "No es necesario considerar el riesgo materno de no tratar una condición médica al decidir sobre la prescripción de un medicamento durante el embarazo",
    },
    respuestaCorrecta: "A",
    explicacion: "La decisión de prescripción durante el embarazo debe basarse en un balance individualizado entre el beneficio esperado del tratamiento para la salud materna y el riesgo potencial para el desarrollo fetal, considerando la mejor evidencia disponible sobre el fármaco específico en cuestión, el trimestre del embarazo (dado que la susceptibilidad a teratogenicidad varía según la etapa del desarrollo fetal), y la disponibilidad de alternativas terapéuticas con perfil de seguridad potencialmente más favorable, en lugar de depender exclusivamente de sistemas de clasificación simplificados que no capturan adecuadamente esta complejidad.",
    justificacionDistractores: {
      B: "No todos los medicamentos están contraindicados durante el embarazo; muchos fármacos tienen perfiles de seguridad aceptables y son necesarios para tratar condiciones maternas que, si no se tratan, podrían representar un riesgo mayor tanto para la madre como indirectamente para el feto.",
      C: "El riesgo de teratogenicidad varía significativamente según el trimestre del embarazo, siendo el primer trimestre (particularmente el período de organogénesis) generalmente el de mayor vulnerabilidad para ciertos tipos de malformaciones estructurales, mientras que otros riesgos pueden ser más relevantes en etapas posteriores.",
      D: "El sistema de categorías de letras (A, B, C, D, X) fue reemplazado por la FDA con un formato de etiquetado más descriptivo y matizado (Pregnancy and Lactation Labeling Rule), precisamente porque las categorías simplificadas no capturaban adecuadamente la complejidad del riesgo-beneficio real para cada fármaco específico.",
      E: "El riesgo de NO tratar una condición médica materna (por ejemplo, una infección no tratada, una crisis convulsiva no controlada, o una descompensación de una enfermedad crónica) es un factor crítico que debe considerarse en el balance riesgo-beneficio, ya que la enfermedad materna no controlada también puede representar un riesgo significativo para el embarazo.",
    },
    pearls: [
      "La FDA reemplazó el antiguo sistema de categorías de letras por la Regla de Etiquetado de Embarazo y Lactancia (PLLR), que proporciona información narrativa más detallada sobre los riesgos conocidos, en lugar de una clasificación simplificada que podía ser malinterpretada como una jerarquía absoluta de seguridad.",
      "Evite en el embarazo: IECA y ARA-II, valproato, isotretinoína, metotrexato y micofenolato. La warfarina se evita en el primer trimestre, salvo válvula mecánica con decisión individual. Los AINE se evitan desde la semana 20; la aspirina en dosis baja para prevenir preeclampsia sí se permite.",
    ],
    referencias: [
      {
        guia: "Pregnancy and Lactation Labeling (Drugs) Final Rule",
        anio: 2014,
        organizacion: "FDA",
      },
    ],
  },
  {
    id: "FARMA-0007",
    especialidad: "Farmacología clínica",
    tema: "Toxicidad digitálica",
    nivel: "Intermedio",
    tipo: "Farmacología",
    enunciado: "Paciente en tratamiento crónico con digoxina desarrolla náuseas, alteraciones visuales (visión con halos amarillo-verdosos), y arritmias cardiacas. ¿Cuál es el diagnóstico más probable, y qué alteración electrolítica aumenta significativamente el riesgo de esta toxicidad incluso con niveles séricos de digoxina dentro del rango terapéutico?",
    opciones: {
      A: "Toxicidad digitálica; hipopotasemia",
      B: "Toxicidad digitálica; hiponatremia",
      C: "Toxicidad digitálica; hipocalcemia",
      D: "Toxicidad por amiodarona; hipopotasemia",
      E: "Neuritis óptica por etambutol; hipomagnesemia",
    },
    respuestaCorrecta: "A",
    explicacion: "El cuadro de náuseas, alteraciones visuales características (visión con halos amarillo-verdosos, xantopsia), y arritmias cardiacas en un paciente tratado con digoxina es característico de toxicidad digitálica. La hipopotasemia es un factor de riesgo significativo para esta toxicidad, incluso con niveles séricos de digoxina dentro del rango terapéutico, debido a que el potasio y la digoxina compiten por el mismo sitio de unión en la bomba Na+/K+-ATPasa; niveles bajos de potasio aumentan la unión de la digoxina a esta bomba, potenciando su efecto (y toxicidad) incluso sin niveles séricos elevados del fármaco.",
    justificacionDistractores: {
      B: "El sodio bajo no aumenta de forma relevante la unión de la digoxina.",
      C: "La que potencia la toxicidad es la hipercalcemia.",
      D: "La amiodarona da depósitos corneales, alteración tiroidea y toxicidad pulmonar, no xantopsia.",
      E: "Pierde la visión del color, sin arritmias ni náuseas.",
    },
    pearls: [
      "El fragmento de anticuerpo Fab específico contra digoxina (digoxina inmune Fab) es el tratamiento de elección para la toxicidad digitálica severa o potencialmente mortal (particularmente con arritmias significativas), uniéndose directamente a la digoxina circulante y facilitando su eliminación.",
      "Hay que distinguir dos cosas: la hipopotasemia, la hipomagnesemia y la hipercalcemia favorecen la toxicidad. En la intoxicación aguda, en cambio, un potasio mayor de 5 mEq/L es marcador de gravedad e indica anticuerpos Fab.",
      "Amiodarona, verapamilo, claritromicina y la falla renal elevan la digoxina. La arritmia más sugestiva es la taquicardia auricular con bloqueo.",
      "La AHA 2025 recomienda los anticuerpos Fab en toda intoxicación digitálica con riesgo vital. La hemodiálisis no sirve para extraer digoxina.",
    ],
    referencias: [
      {
        guia: "2022 AHA/ACC/HFSA Guideline for the Management of Heart Failure",
        anio: 2022,
        organizacion: "AHA/ACC/HFSA",
      },
      {
        guia: "Part 10: Adult and Pediatric Special Circumstances of Resuscitation: 2025 American Heart Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care",
        organizacion: "AHA",
        anio: 2025,
        comentario: "Capítulo de digoxina y otros glucósidos cardiacos.",
      },
    ],
  },
  {
    id: "FARMA-0008",
    especialidad: "Farmacología clínica",
    tema: "Síndrome de abstinencia",
    nivel: "Intermedio",
    tipo: "Farmacología",
    enunciado: "Paciente que toma alprazolam 2 mg al día desde hace 3 años desea suspenderlo. ¿Cuál es la estrategia adecuada?",
    opciones: {
      A: "Reducir la dosis de forma gradual, ajustando el ritmo a la respuesta",
      B: "Suspender y dar propranolol si aparece ansiedad",
      C: "Bajar a la mitad cada 3 días hasta suspender",
      D: "Cambiar a flumazenil en dosis bajas",
      E: "Sustituir por zolpidem a dosis equivalentes",
    },
    respuestaCorrecta: "A",
    explicacion: "El enfoque recomendado para suspender una benzodiacepina tras uso crónico es la reducción gradual y progresiva de la dosis a lo largo de un período de tiempo apropiado (que puede extenderse por semanas a meses según la duración del tratamiento previo y la dosis), en lugar de la suspensión abrupta, dado el riesgo significativo de síndrome de abstinencia que puede incluir ansiedad de rebote, insomnio, temblor, y en casos severos, convulsiones potencialmente graves.",
    justificacionDistractores: {
      B: "La suspensión brusca puede causar convulsiones. El propranolol tapa síntomas sin prevenirlas.",
      C: "Es demasiado rápido tras 3 años de uso.",
      D: "El antagonista precipita la abstinencia.",
      E: "Actúa en el mismo receptor y mantiene la dependencia.",
    },
    pearls: [
      "El riesgo y la severidad del síndrome de abstinencia de benzodiacepinas generalmente se correlacionan con la duración del uso previo, la dosis utilizada, y la vida media del fármaco específico (las benzodiacepinas de vida media corta tienden a asociarse con síndromes de abstinencia más intensos y de inicio más rápido).",
      "Punto de partida: bajar 5-10% cada 2-4 semanas, sin superar 25% cada 2 semanas. Puede ser necesario pausar. La terapia cognitivo-conductual aumenta el éxito.",
    ],
    referencias: [
      {
        guia: "Joint Clinical Practice Guideline on Benzodiazepine Tapering: Considerations When Risks Outweigh Benefits",
        organizacion: "ASAM y nueve sociedades",
        anio: 2025,
        comentario: "DOI 10.1007/s11606-025-09499-2",
      },
    ],
  },
];

MedIntBankLoader.registrarLote(PREGUNTAS_FARMACOLOGIA_CLINICA);
