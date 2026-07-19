/**
 * data/questions/farmacologia-clinica.js
 * Contenido de principios farmacológicos generales, ampliamente
 * establecido; referencias a guías de dosificación renal y de
 * interacciones relevantes.
 */

const PREGUNTAS_FARMACOLOGIA_CLINICA = [
  {
    id: "FARMA-0001",
    especialidad: "Farmacología clínica",
    tema: "Ajuste de dosis en insuficiencia renal",
    nivel: "Intermedio",
    tipo: "Farmacología",
    enunciado:
      "Paciente con TFG estimada de 25 mL/min/1.73m² requiere iniciar un antibiótico de eliminación predominantemente renal. ¿Qué principio general debe aplicarse respecto a la dosificación?",
    opciones: {
      A: "No requiere ningún ajuste de dosis, ya que la eliminación hepática siempre compensa la función renal reducida",
      B: "Debe ajustarse la dosis, el intervalo de administración, o ambos, según la TFG del paciente y las recomendaciones específicas del fármaco, para evitar acumulación y toxicidad",
      C: "Se debe duplicar la dosis habitual para compensar la menor eliminación",
      D: "El ajuste de dosis solo es relevante en diálisis, no en enfermedad renal crónica no dialítica",
      E: "Todos los antibióticos requieren el mismo tipo de ajuste independientemente de su vía de eliminación",
    },
    respuestaCorrecta: "B",
    explicacion:
      "Para fármacos de eliminación predominantemente renal, la función renal reducida (TFG de 25 mL/min/1.73m² en este caso) requiere ajuste de la dosis, del intervalo de administración, o de ambos, según las recomendaciones específicas de cada fármaco, para evitar la acumulación del medicamento y el riesgo de toxicidad asociado a niveles séricos excesivos.",
    justificacionDistractores: {
      A: "La afirmación de que la eliminación hepática siempre compensa la función renal reducida es incorrecta; los fármacos de eliminación predominantemente renal dependen específicamente de la función renal para su depuración, y esta vía no se sustituye automáticamente por la hepática.",
      C: "Duplicar la dosis en un contexto de menor eliminación renal aumentaría el riesgo de acumulación y toxicidad, exactamente lo opuesto al ajuste apropiado.",
      D: "El ajuste de dosis es relevante en todo el espectro de la enfermedad renal crónica según el grado de disminución de la TFG, no solo en el contexto de diálisis; muchos fármacos requieren ajuste ya en etapas moderadas de ERC.",
      E: "El tipo y magnitud del ajuste de dosis depende de las características farmacocinéticas específicas de cada fármaco (proporción de eliminación renal vs. hepática, margen terapéutico, entre otros), no es uniforme para todos los medicamentos.",
    },
    pearls: [
      "Los fármacos con estrecho margen terapéutico y eliminación predominantemente renal (por ejemplo, ciertos antibióticos, digoxina) requieren particular atención al ajuste de dosis en insuficiencia renal, dado el mayor riesgo de toxicidad si se acumulan.",
    ],
    referencias: [
      { guia: "KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease", anio: 2024, organizacion: "KDIGO" },
    ],
  },
  {
    id: "FARMA-0002",
    especialidad: "Farmacología clínica",
    tema: "Interacciones medicamentosas",
    nivel: "Intermedio",
    tipo: "Farmacología",
    enunciado:
      "Paciente en tratamiento crónico con warfarina inicia un curso de un antibiótico que inhibe potentemente el citocromo P450 (por ejemplo, un macrólido o una fluoroquinolona con ese perfil). ¿Qué efecto es más probable sobre el INR del paciente, y qué conducta es apropiada?",
    opciones: {
      A: "El INR probablemente disminuirá, reduciendo el efecto anticoagulante, sin requerir monitorización adicional",
      B: "El INR probablemente aumentará por inhibición del metabolismo de la warfarina, aumentando el riesgo de sangrado; se recomienda monitorización más frecuente del INR durante y después del curso antibiótico",
      C: "No existe interacción relevante entre antibióticos y warfarina",
      D: "El efecto de la interacción es impredecible y no amerita ningún ajuste en la vigilancia clínica",
      E: "Se debe duplicar la dosis de warfarina de forma preventiva ante cualquier antibiótico nuevo",
    },
    respuestaCorrecta: "B",
    explicacion:
      "Los inhibidores del citocromo P450 (varios macrólidos, fluoroquinolonas, azoles antifúngicos, entre otros) pueden reducir el metabolismo de la warfarina, aumentando sus niveles séricos y por tanto el INR, incrementando el riesgo de sangrado. Ante el inicio de un fármaco con potencial de interacción significativa, se recomienda monitorización más frecuente del INR durante y después del curso de tratamiento concomitante, con ajuste de dosis de warfarina según sea necesario.",
    justificacionDistractores: {
      A: "La inhibición del metabolismo de la warfarina tiende a aumentar (no disminuir) sus niveles séricos y el INR, incrementando el riesgo de sangrado, no reduciendo el efecto anticoagulante.",
      C: "Existen interacciones bien documentadas y clínicamente relevantes entre múltiples antibióticos y la warfarina, mediadas tanto por inhibición enzimática como por alteración de la flora intestinal productora de vitamina K.",
      D: "Aunque la magnitud puede variar, el efecto general de los inhibidores del CYP450 sobre la warfarina es predecible en dirección (aumento del INR) y sí amerita vigilancia clínica activa, no ausencia de monitorización.",
      E: "Duplicar la dosis de warfarina de forma preventiva sin monitorización del INR es peligroso; el ajuste de dosis debe guiarse por los valores reales de INR obtenidos durante la vigilancia, no aplicarse empíricamente sin datos.",
    },
    pearls: [
      "La warfarina es uno de los fármacos con mayor número de interacciones clínicamente relevantes documentadas; cualquier cambio en la medicación concomitante de un paciente anticoagulado con warfarina debe hacer considerar la necesidad de monitorización adicional del INR.",
    ],
    referencias: [
      { guia: "Pharmacology and Management of the Vitamin K Antagonists: American College of Chest Physicians Evidence-Based Clinical Practice Guidelines", anio: 2012, organizacion: "ACCP" },
    ],
  },
  {
    id: "FARMA-0003",
    especialidad: "Farmacología clínica",
    tema: "Reacciones adversas a medicamentos",
    nivel: "Básico",
    tipo: "Prevención",
    enunciado:
      "Un paciente desarrolla una reacción adversa grave e inesperada tras la administración de un medicamento recientemente comercializado. ¿Cuál es la conducta apropiada del médico tratante respecto al reporte de este evento?",
    opciones: {
      A: "No es necesario reportar la reacción si el paciente se recupera sin secuelas",
      B: "Reportar el evento a través del sistema de farmacovigilancia correspondiente, independientemente de si el paciente se recuperó, dado que el reporte de reacciones adversas graves o inesperadas es clave para la detección temprana de señales de seguridad",
      C: "Solo se debe reportar si el fabricante del medicamento lo solicita directamente",
      D: "El reporte de reacciones adversas es responsabilidad exclusiva del farmacéutico, no del médico tratante",
      E: "Reportar solo si el evento ocurre en el contexto de un ensayo clínico formal",
    },
    respuestaCorrecta: "B",
    explicacion:
      "Los sistemas de farmacovigilancia dependen en gran medida del reporte espontáneo de reacciones adversas por parte de los profesionales de salud, especialmente para reacciones graves o inesperadas (no descritas previamente en la información del producto), incluso si el paciente se recupera completamente, ya que estos reportes son fundamentales para la detección temprana de señales de seguridad que podrían no haberse identificado durante los ensayos clínicos previos a la comercialización.",
    justificacionDistractores: {
      A: "La recuperación completa del paciente no elimina el valor del reporte; la finalidad de la farmacovigilancia es detectar patrones de seguridad a nivel poblacional, no solo documentar desenlaces individuales graves.",
      C: "El reporte de reacciones adversas es una responsabilidad activa del profesional de salud tratante, no algo que deba esperar a ser solicitado por el fabricante; los sistemas de farmacovigilancia dependen de reportes proactivos y espontáneos.",
      D: "Aunque los farmacéuticos también pueden y deben reportar reacciones adversas, esta responsabilidad no es exclusiva de ellos; todos los profesionales de salud, incluidos los médicos tratantes, tienen un rol activo en el reporte.",
      E: "El reporte de reacciones adversas es relevante tanto en el contexto de ensayos clínicos como en la práctica clínica habitual (farmacovigilancia post-comercialización); de hecho, la vigilancia post-comercialización es crucial precisamente porque detecta eventos que no se manifestaron durante los ensayos clínicos previos, más limitados en tamaño y duración.",
    },
    pearls: [
      "La farmacovigilancia post-comercialización (Fase IV) es esencial porque los ensayos clínicos previos a la aprobación, aunque rigurosos, tienen tamaños de muestra y duración limitados que pueden no detectar reacciones adversas raras o de aparición tardía.",
    ],
    referencias: [
      { guia: "Guidelines for Good Pharmacovigilance Practices", anio: 2004, organizacion: "OMS" },
    ],
  },
  {
    id: "FARMA-0004",
    especialidad: "Farmacología clínica",
    tema: "Reacciones adversas a medicamentos",
    nivel: "Básico",
    tipo: "Farmacología",
    enunciado:
      "Un paciente desarrolla sedación excesiva tras recibir una dosis estándar de un opioide, un efecto predecible y relacionado con la dosis del fármaco. Otro paciente desarrolla una reacción anafiláctica tras la primera exposición a un antibiótico, un evento impredecible e independiente de la dosis. ¿Cómo se clasifican estas dos reacciones adversas según el sistema de clasificación tipo A/tipo B?",
    opciones: {
      A: "La sedación por opioide es una reacción tipo A (predecible, relacionada con la dosis, basada en el mecanismo farmacológico conocido del fármaco); la anafilaxia es una reacción tipo B (impredecible, no relacionada con la dosis, generalmente de base inmunológica)",
      B: "Ambas reacciones se clasifican de la misma manera, sin ninguna distinción relevante entre ellas",
      C: "Las reacciones tipo A son las impredecibles y de base inmunológica, mientras que las tipo B son las predecibles y relacionadas con la dosis",
      D: "El sistema de clasificación tipo A/tipo B no tiene ninguna utilidad práctica en la evaluación de reacciones adversas a medicamentos",
      E: "Todas las reacciones adversas a medicamentos son impredecibles por definición, sin ninguna relación con las propiedades farmacológicas conocidas del fármaco",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El sistema de clasificación de reacciones adversas a medicamentos distingue entre reacciones tipo A (predecibles, relacionadas con la dosis, y explicables por el mecanismo farmacológico conocido del fármaco, como la sedación excesiva por opioides) y reacciones tipo B (impredecibles, generalmente no relacionadas con la dosis, y frecuentemente de base inmunológica o idiosincrática, como la anafilaxia a un antibiótico). Esta distinción es útil clínicamente porque las reacciones tipo A frecuentemente pueden manejarse ajustando la dosis, mientras que las tipo B típicamente requieren evitar completamente el fármaco causante.",
    justificacionDistractores: {
      B: "Estas dos reacciones tienen mecanismos, predictibilidad, y relación con la dosis fundamentalmente distintos, por lo que se clasifican de manera diferente según el sistema tipo A/tipo B, no de la misma manera.",
      C: "Es precisamente lo contrario: las reacciones tipo A son las predecibles y relacionadas con la dosis (como la sedación por opioides), mientras que las tipo B son las impredecibles y de base frecuentemente inmunológica (como la anafilaxia).",
      D: "El sistema de clasificación tipo A/tipo B tiene utilidad práctica reconocida, ayudando a orientar tanto el manejo clínico (ajuste de dosis vs. evitación completa del fármaco) como la comprensión del mecanismo subyacente de la reacción adversa.",
      E: "Las reacciones tipo A son precisamente predecibles y explicables por las propiedades farmacológicas conocidas del fármaco, contradiciendo la afirmación de que todas las reacciones adversas son impredecibles por definición.",
    },
    pearls: [
      "Las reacciones tipo A representan la gran mayoría (aproximadamente 80%) de todas las reacciones adversas a medicamentos, siendo generalmente manejables mediante ajuste de dosis, mientras que las reacciones tipo B, aunque menos frecuentes, suelen ser más graves y requerir suspensión completa del fármaco.",
    ],
    referencias: [
      { guia: "Guidelines for Good Pharmacovigilance Practices", anio: 2004, organizacion: "OMS" },
    ],
  },
  {
    id: "FARMA-0005",
    especialidad: "Farmacología clínica",
    tema: "Farmacogenómica",
    nivel: "Intermedio",
    tipo: "Farmacología",
    enunciado:
      "Paciente sometido a colocación de stent coronario requiere tratamiento con clopidogrel. ¿Qué consideración farmacogenómica es relevante para la eficacia de este fármaco, y qué implicación tiene para pacientes con la variante genética asociada a menor respuesta?",
    opciones: {
      A: "El clopidogrel es un profármaco que requiere activación mediante la enzima CYP2C19; los pacientes con variantes de función reducida de esta enzima ('metabolizadores pobres' o 'intermedios') tienen menor conversión a la forma activa del fármaco, lo que se asocia a mayor riesgo de eventos cardiovasculares (incluyendo trombosis del stent), por lo que en estos pacientes puede considerarse un antiagregante alternativo",
      B: "El clopidogrel no tiene ninguna variabilidad de respuesta relacionada con factores genéticos del paciente",
      C: "Todos los pacientes metabolizan el clopidogrel de la misma manera, sin ninguna diferencia individual relevante para su eficacia clínica",
      D: "La enzima CYP2C19 no tiene ningún rol en el metabolismo del clopidogrel",
      E: "Los metabolizadores pobres de CYP2C19 tienen mayor (no menor) conversión del clopidogrel a su forma activa, resultando en mayor riesgo de sangrado",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El clopidogrel es un profármaco que requiere activación metabólica mediante la enzima CYP2C19 para convertirse en su metabolito activo, el cual ejerce el efecto antiagregante plaquetario. Los pacientes con variantes genéticas de función reducida de esta enzima (metabolizadores pobres o intermedios) tienen una conversión disminuida a la forma activa, resultando en menor efecto antiagregante y, consecuentemente, mayor riesgo de eventos cardiovasculares adversos, incluyendo la trombosis del stent en pacientes sometidos a intervención coronaria percutánea. En estos pacientes identificados (mediante pruebas farmacogenómicas cuando están disponibles), puede considerarse el uso de un antiagregante alternativo (como prasugrel o ticagrelor) que no depende de esta vía metabólica específica.",
    justificacionDistractores: {
      B: "El clopidogrel tiene una variabilidad de respuesta bien documentada y clínicamente relevante relacionada con polimorfismos genéticos de la enzima CYP2C19, siendo uno de los ejemplos más citados de farmacogenómica aplicada a la práctica clínica cardiovascular.",
      C: "Existe variabilidad interindividual significativa en el metabolismo del clopidogrel según el genotipo de CYP2C19 de cada paciente, lo cual tiene implicaciones clínicas reconocidas para la eficacia antiagregante del fármaco.",
      D: "La enzima CYP2C19 tiene precisamente un rol central y bien establecido en el metabolismo de activación del clopidogrel, siendo la vía metabólica principal para su conversión a la forma farmacológicamente activa.",
      E: "Es precisamente lo contrario: los metabolizadores pobres de CYP2C19 tienen MENOR conversión a la forma activa del clopidogrel (no mayor), lo que resulta en menor efecto antiagregante y mayor riesgo de eventos trombóticos, no de sangrado.",
    },
    pearls: [
      "Las pruebas farmacogenómicas para CYP2C19 pueden ayudar a identificar pacientes con metabolismo reducido antes de decidir la estrategia antiagregante, aunque su implementación rutinaria varía según el contexto clínico y la disponibilidad de estas pruebas.",
    ],
    referencias: [
      { guia: "Clinical Pharmacogenetics Implementation Consortium Guideline for CYP2C19 Genotype and Clopidogrel Therapy", anio: 2022, organizacion: "CPIC" },
    ],
  },
  {
    id: "FARMA-0006",
    especialidad: "Farmacología clínica",
    tema: "Prescripción en el embarazo",
    nivel: "Intermedio",
    tipo: "Farmacología",
    enunciado:
      "Médico debe prescribir un medicamento a una paciente embarazada. ¿Cuál es el principio general que debe guiar la decisión de prescripción de cualquier fármaco durante el embarazo, más allá de categorías de riesgo simplificadas?",
    opciones: {
      A: "La decisión debe basarse en un balance individualizado entre el beneficio esperado del tratamiento para la madre y el riesgo potencial para el feto, considerando la mejor evidencia disponible sobre el fármaco específico, el trimestre del embarazo, y las alternativas terapéuticas posibles, en lugar de depender exclusivamente de categorías de letras simplificadas",
      B: "Todos los medicamentos están absolutamente contraindicados durante cualquier etapa del embarazo, sin excepción",
      C: "El riesgo de cualquier medicamento es idéntico independientemente del trimestre del embarazo en que se administre",
      D: "Las categorías de riesgo en el embarazo previamente utilizadas (A, B, C, D, X) siguen siendo el sistema de clasificación vigente y recomendado sin ninguna limitación reconocida",
      E: "No es necesario considerar el riesgo materno de no tratar una condición médica al decidir sobre la prescripción de un medicamento durante el embarazo",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La decisión de prescripción durante el embarazo debe basarse en un balance individualizado entre el beneficio esperado del tratamiento para la salud materna y el riesgo potencial para el desarrollo fetal, considerando la mejor evidencia disponible sobre el fármaco específico en cuestión, el trimestre del embarazo (dado que la susceptibilidad a teratogenicidad varía según la etapa del desarrollo fetal), y la disponibilidad de alternativas terapéuticas con perfil de seguridad potencialmente más favorable, en lugar de depender exclusivamente de sistemas de clasificación simplificados que no capturan adecuadamente esta complejidad.",
    justificacionDistractores: {
      B: "No todos los medicamentos están contraindicados durante el embarazo; muchos fármacos tienen perfiles de seguridad aceptables y son necesarios para tratar condiciones maternas que, si no se tratan, podrían representar un riesgo mayor tanto para la madre como indirectamente para el feto.",
      C: "El riesgo de teratogenicidad varía significativamente según el trimestre del embarazo, siendo el primer trimestre (particularmente el período de organogénesis) generalmente el de mayor vulnerabilidad para ciertos tipos de malformaciones estructurales, mientras que otros riesgos pueden ser más relevantes en etapas posteriores.",
      D: "El sistema de categorías de letras (A, B, C, D, X) fue reemplazado por la FDA con un formato de etiquetado más descriptivo y matizado (Pregnancy and Lactation Labeling Rule), precisamente porque las categorías simplificadas no capturaban adecuadamente la complejidad del riesgo-beneficio real para cada fármaco específico.",
      E: "El riesgo de NO tratar una condición médica materna (por ejemplo, una infección no tratada, una crisis convulsiva no controlada, o una descompensación de una enfermedad crónica) es un factor crítico que debe considerarse en el balance riesgo-beneficio, ya que la enfermedad materna no controlada también puede representar un riesgo significativo para el embarazo.",
    },
    pearls: [
      "La FDA reemplazó el antiguo sistema de categorías de letras por la Regla de Etiquetado de Embarazo y Lactancia (PLLR), que proporciona información narrativa más detallada sobre los riesgos conocidos, en lugar de una clasificación simplificada que podía ser malinterpretada como una jerarquía absoluta de seguridad.",
    ],
    referencias: [
      { guia: "Pregnancy and Lactation Labeling (Drugs) Final Rule", anio: 2014, organizacion: "FDA" },
    ],
  },
  {
    id: "FARMA-0007",
    especialidad: "Farmacología clínica",
    tema: "Toxicidad digitálica",
    nivel: "Intermedio",
    tipo: "Farmacología",
    enunciado:
      "Paciente en tratamiento crónico con digoxina desarrolla náuseas, alteraciones visuales (visión con halos amarillo-verdosos), y arritmias cardiacas. ¿Cuál es el diagnóstico más probable, y qué alteración electrolítica aumenta significativamente el riesgo de esta toxicidad incluso con niveles séricos de digoxina dentro del rango terapéutico?",
    opciones: {
      A: "Toxicidad digitálica; la hipopotasemia aumenta significativamente el riesgo de toxicidad por digoxina, incluso con niveles séricos del fármaco dentro del rango considerado terapéutico, debido a la interacción competitiva entre el potasio y la digoxina por el sitio de unión en la bomba Na+/K+-ATPasa",
      B: "Los niveles de potasio sérico no tienen ninguna relación con el riesgo de toxicidad por digoxina",
      C: "La toxicidad digitálica nunca ocurre con niveles séricos de digoxina dentro del rango terapéutico, independientemente de otros factores",
      D: "Las alteraciones visuales descritas no tienen ninguna asociación reconocida con la toxicidad por digoxina",
      E: "La hiperpotasemia (no la hipopotasemia) es el factor que aumenta el riesgo de toxicidad digitálica",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El cuadro de náuseas, alteraciones visuales características (visión con halos amarillo-verdosos, xantopsia), y arritmias cardiacas en un paciente tratado con digoxina es característico de toxicidad digitálica. La hipopotasemia es un factor de riesgo significativo para esta toxicidad, incluso con niveles séricos de digoxina dentro del rango terapéutico, debido a que el potasio y la digoxina compiten por el mismo sitio de unión en la bomba Na+/K+-ATPasa; niveles bajos de potasio aumentan la unión de la digoxina a esta bomba, potenciando su efecto (y toxicidad) incluso sin niveles séricos elevados del fármaco.",
    justificacionDistractores: {
      B: "Los niveles de potasio sérico tienen una relación directa y clínicamente muy relevante con el riesgo de toxicidad por digoxina, siendo un factor de riesgo importante a monitorizar en pacientes tratados con este fármaco, particularmente aquellos que también reciben diuréticos que pueden causar depleción de potasio.",
      C: "La toxicidad digitálica puede ocurrir incluso con niveles séricos de digoxina dentro del rango terapéutico cuando existen factores potenciadores como la hipopotasemia, la hipomagnesemia, o la insuficiencia renal, no se limita exclusivamente a niveles séricos elevados del fármaco.",
      D: "Las alteraciones visuales, particularmente la visión con halos de coloración amarillo-verdosa (xantopsia), son una manifestación clásica y característica de la toxicidad por digoxina, con valor diagnóstico reconocido.",
      E: "Es precisamente lo contrario: la HIPOpotasemia (no la hiperpotasemia) es el factor que aumenta el riesgo de toxicidad digitálica, debido al mecanismo competitivo de unión en la bomba Na+/K+-ATPasa entre el potasio y la digoxina.",
    },
    pearls: [
      "El fragmento de anticuerpo Fab específico contra digoxina (digoxina inmune Fab) es el tratamiento de elección para la toxicidad digitálica severa o potencialmente mortal (particularmente con arritmias significativas), uniéndose directamente a la digoxina circulante y facilitando su eliminación.",
    ],
    referencias: [
      { guia: "2022 AHA/ACC/HFSA Guideline for the Management of Heart Failure", anio: 2022, organizacion: "AHA/ACC/HFSA" },
    ],
  },
  {
    id: "FARMA-0008",
    especialidad: "Farmacología clínica",
    tema: "Síndrome de abstinencia",
    nivel: "Intermedio",
    tipo: "Farmacología",
    enunciado:
      "Paciente en tratamiento crónico con una benzodiacepina desea suspender el fármaco. ¿Cuál es el enfoque recomendado para minimizar el riesgo de síndrome de abstinencia, incluyendo el riesgo de convulsiones asociado a la suspensión abrupta?",
    opciones: {
      A: "Reducción gradual (disminución progresiva) de la dosis a lo largo de un período de tiempo apropiado, en lugar de la suspensión abrupta, dado el riesgo de síndrome de abstinencia significativo (incluyendo ansiedad de rebote, insomnio, y en casos severos convulsiones) asociado a la interrupción brusca tras uso crónico",
      B: "La suspensión abrupta e inmediata es siempre segura y preferida, independientemente de la duración del tratamiento previo con benzodiacepinas",
      C: "Las benzodiacepinas no tienen ningún potencial de generar dependencia física ni síndrome de abstinencia al suspenderse",
      D: "El síndrome de abstinencia de benzodiacepinas nunca incluye el riesgo de convulsiones, independientemente de la duración del uso previo o la dosis",
      E: "No existe ninguna estrategia recomendada para la suspensión segura de benzodiacepinas tras uso crónico",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El enfoque recomendado para suspender una benzodiacepina tras uso crónico es la reducción gradual y progresiva de la dosis a lo largo de un período de tiempo apropiado (que puede extenderse por semanas a meses según la duración del tratamiento previo y la dosis), en lugar de la suspensión abrupta, dado el riesgo significativo de síndrome de abstinencia que puede incluir ansiedad de rebote, insomnio, temblor, y en casos severos, convulsiones potencialmente graves.",
    justificacionDistractores: {
      B: "La suspensión abrupta tras uso crónico de benzodiacepinas conlleva un riesgo significativo de síndrome de abstinencia, incluyendo la posibilidad de convulsiones; no es segura ni preferida, especialmente después de un uso prolongado o con dosis más altas.",
      C: "Las benzodiacepinas sí tienen un potencial bien reconocido de generar dependencia física con el uso crónico, con riesgo de síndrome de abstinencia clínicamente significativo al suspenderse, particularmente si la suspensión es abrupta.",
      D: "El síndrome de abstinencia de benzodiacepinas sí incluye el riesgo de convulsiones, especialmente en el contexto de suspensión abrupta tras uso crónico o de dosis altas, siendo esta una de las complicaciones más graves y temidas de este síndrome de abstinencia.",
      E: "Sí existe una estrategia bien establecida y recomendada (la reducción gradual y progresiva de la dosis) para minimizar el riesgo de síndrome de abstinencia al suspender benzodiacepinas tras uso crónico.",
    },
    pearls: [
      "El riesgo y la severidad del síndrome de abstinencia de benzodiacepinas generalmente se correlacionan con la duración del uso previo, la dosis utilizada, y la vida media del fármaco específico (las benzodiacepinas de vida media corta tienden a asociarse con síndromes de abstinencia más intensos y de inicio más rápido).",
    ],
    referencias: [
      { guia: "American Psychiatric Association Practice Guideline for the Treatment of Patients with Panic Disorder", anio: 2009, organizacion: "American Psychiatric Association" },
    ],
  },
];

MedIntBankLoader.registrarLote(PREGUNTAS_FARMACOLOGIA_CLINICA);
