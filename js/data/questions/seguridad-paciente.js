/**
 * data/questions/seguridad-paciente.js
 * Referencias: WHO Surgical Safety Checklist 2009 (vigente, sin
 * reemplazo posterior identificado), comunicación estructurada SBAR
 * (ampliamente adoptada como estándar de seguridad del paciente).
  * Revisión de contenido: diciembre de 2026.
 */

const PREGUNTAS_SEGURIDAD_PACIENTE = [
  {
    id: "SEGUR-0001",
    especialidad: "Seguridad del paciente",
    tema: "Cirugía segura",
    nivel: "Básico",
    tipo: "Prevención",
    enunciado: "Antes de iniciar un procedimiento quirúrgico, el equipo se detiene para verificar la identidad del paciente, el sitio quirúrgico correcto, el procedimiento planeado, y la disponibilidad de equipo necesario. ¿Cómo se denomina esta práctica y cuál es su objetivo principal?",
    opciones: {
      A: "Se trata de una práctica opcional sin evidencia de beneficio real",
      B: "Pausa quirúrgica de la lista de verificación; evitar errores de sitio, paciente o procedimiento",
      C: "Una evaluación exclusivamente administrativa sin relevancia clínica directa",
      D: "Un procedimiento que solo debe realizarse en cirugías de alto riesgo, no en procedimientos menores",
      E: "Una práctica que reemplaza completamente la necesidad de consentimiento informado",
    },
    respuestaCorrecta: "B",
    explicacion: "La lista de verificación de cirugía segura (incluyendo el 'time-out' o pausa quirúrgica antes de la incisión) es una herramienta de seguridad del paciente ampliamente adoptada, diseñada para reducir errores prevenibles como cirugía en el sitio equivocado, en el paciente equivocado, procedimientos incorrectos, y retención de cuerpos extraños, mediante una verificación sistemática y estructurada realizada en equipo antes de proceder.",
    justificacionDistractores: {
      A: "Existe evidencia sustancial de que la implementación de listas de verificación quirúrgica reduce las complicaciones y la mortalidad perioperatoria; no es una práctica sin respaldo.",
      C: "Aunque tiene un componente de verificación estructurada, su relevancia es directamente clínica: previene errores que pueden causar daño grave al paciente, no es meramente administrativa.",
      D: "Las listas de verificación de seguridad quirúrgica se recomiendan para todos los procedimientos quirúrgicos, no exclusivamente para los de alto riesgo, ya que los errores prevenibles pueden ocurrir también en procedimientos considerados menores.",
      E: "La lista de verificación quirúrgica es un complemento a la seguridad del procedimiento, no un sustituto del consentimiento informado, que es un proceso distinto y igualmente necesario.",
    },
    pearls: [
      "La implementación de la lista de verificación de cirugía segura de la OMS se asoció en estudios multicéntricos a reducciones significativas en la mortalidad y las complicaciones postoperatorias.",
    ],
    referencias: [
      {
        guia: "WHO Guidelines for Safe Surgery: Safe Surgery Saves Lives",
        anio: 2009,
        organizacion: "OMS",
      },
    ],
  },
  {
    id: "SEGUR-0002",
    especialidad: "Seguridad del paciente",
    tema: "Comunicación en la transferencia de cuidados",
    nivel: "Básico",
    tipo: "Prevención",
    enunciado: "Durante el cambio de turno, un médico debe transferir la información de un paciente complejo a su colega entrante de forma clara y estructurada, minimizando el riesgo de omisión de información crítica. ¿Qué herramienta de comunicación estructurada es ampliamente recomendada para este propósito?",
    opciones: {
      A: "No existe ninguna herramienta estandarizada útil; cada médico debe comunicar la información como prefiera, sin estructura",
      B: "SBAR: situación, antecedentes, evaluación y recomendación",
      C: "Únicamente la transferencia de la historia clínica electrónica es suficiente, sin necesidad de comunicación verbal alguna",
      D: "La comunicación estructurada solo es relevante en el contexto de cirugía, no en el cambio de turno médico",
      E: "Un resumen verbal sin estructura definida es igual de efectivo que una herramienta estandarizada",
    },
    respuestaCorrecta: "B",
    explicacion: "SBAR (Situación, Antecedentes, Evaluación, Recomendación) es una herramienta de comunicación estructurada ampliamente adoptada en seguridad del paciente para estandarizar la transferencia de información crítica entre profesionales de salud, incluyendo cambios de turno, reduciendo el riesgo de omisión de información relevante que podría llevar a errores médicos.",
    justificacionDistractores: {
      A: "La comunicación no estructurada durante las transferencias de cuidado se asocia a mayor riesgo de omisión de información crítica y errores médicos; existen herramientas estandarizadas específicamente diseñadas para reducir ese riesgo.",
      C: "La documentación electrónica es un complemento importante, pero no sustituye la comunicación verbal directa y estructurada entre el personal saliente y entrante, que permite aclarar dudas y transmitir matices clínicos no siempre capturados por escrito.",
      D: "La comunicación estructurada (como SBAR) es aplicable y recomendada en múltiples contextos de transferencia de cuidados, incluyendo cambios de turno médico y de enfermería, no exclusivamente en el ámbito quirúrgico.",
      E: "La evidencia respalda que las herramientas de comunicación estructurada reducen los errores de comunicación comparado con resúmenes verbales no estandarizados, que tienden a omitir información de forma inconsistente entre distintos profesionales.",
    },
    pearls: [
      "SBAR se ha adoptado ampliamente más allá de su origen (fue adaptado del ámbito militar y de aviación) precisamente porque estandariza qué información debe comunicarse y en qué orden, reduciendo la variabilidad y el riesgo de omisiones críticas.",
      "Para el cambio de guardia, I-PASS es la herramienta con mejor evidencia: redujo 23% los errores médicos y 30% los eventos adversos prevenibles en nueve hospitales (N Engl J Med 2014).",
    ],
    referencias: [
      {
        guia: "SBAR Technique for Communication: A Situational Briefing Model",
        anio: 2017,
        organizacion: "Institute for Healthcare Improvement",
      },
      {
        guia: "Changes in medical errors after implementation of a handoff program",
        organizacion: "N Engl J Med",
        anio: 2014,
        comentario: "Estudio I-PASS. DOI 10.1056/NEJMsa1405556",
      },
    ],
  },
  {
    id: "SEGUR-0003",
    especialidad: "Seguridad del paciente",
    tema: "Conciliación de medicamentos",
    nivel: "Básico",
    tipo: "Prevención",
    enunciado: "Paciente hospitalizado va a ser dado de alta tras una hospitalización que incluyó ajustes en su medicación habitual. ¿Qué proceso de seguridad del paciente es fundamental realizar en este momento de transición para prevenir errores de medicación?",
    opciones: {
      A: "Conciliación de medicamentos: comparar los previos, los del ingreso y los del alta",
      B: "No es necesario ningún proceso formal de revisión de medicamentos al momento del alta hospitalaria",
      C: "Basta con entregar al paciente la lista de medicamentos sin ninguna explicación ni verificación de comprensión",
      D: "La conciliación de medicamentos solo es relevante al momento del ingreso hospitalario, no al momento del alta",
      E: "Los errores de medicación en las transiciones de cuidado (como el alta hospitalaria) son infrecuentes y no representan un riesgo significativo de seguridad del paciente",
    },
    respuestaCorrecta: "A",
    explicacion: "La conciliación de medicamentos es un proceso fundamental de seguridad del paciente que debe realizarse en los momentos de transición de cuidado, incluyendo el alta hospitalaria, comparando sistemáticamente la lista de medicamentos que el paciente tomaba antes de la hospitalización con los medicamentos administrados durante la estancia hospitalaria y los prescritos al momento del alta, para identificar y resolver activamente cualquier discrepancia (como omisiones de medicamentos crónicos, duplicaciones terapéuticas, interacciones potenciales, o cambios no intencionales en dosis o fármacos) antes de que el paciente regrese a su domicilio.",
    justificacionDistractores: {
      B: "La ausencia de un proceso formal de revisión de medicamentos al momento del alta expone al paciente a un riesgo significativo de errores de medicación, siendo este uno de los momentos de mayor vulnerabilidad para este tipo de eventos adversos.",
      C: "Entregar la lista sin explicación ni verificación de comprensión no constituye una conciliación de medicamentos apropiada; el proceso debe incluir comunicación clara con el paciente y verificación de que comprende los cambios realizados en su régimen de medicación.",
      D: "La conciliación de medicamentos es relevante en múltiples momentos de transición de cuidado, no solo al ingreso hospitalario; el alta hospitalaria es igualmente (si no más) crítica, dado que el paciente asumirá la responsabilidad de su propio manejo de medicamentos en el hogar.",
      E: "Los errores de medicación en las transiciones de cuidado son, de hecho, reconocidos como un riesgo significativo y frecuente de seguridad del paciente, siendo precisamente la razón por la que la conciliación de medicamentos se ha convertido en un proceso estándar recomendado en la atención hospitalaria.",
    },
    pearls: [
      "Las discrepancias no intencionales de medicación identificadas durante la conciliación son particularmente comunes en pacientes de edad avanzada con polifarmacia, en quienes el riesgo de errores durante las transiciones de cuidado es proporcionalmente mayor.",
    ],
    referencias: [
      {
        guia: "National Performance Goals, Hospital Program",
        organizacion: "The Joint Commission",
        anio: 2026,
        comentario: "Desde enero de 2026 sustituyen en hospitales a los National Patient Safety Goals.",
      },
    ],
  },
  {
    id: "SEGUR-0004",
    especialidad: "Seguridad del paciente",
    tema: "Higiene de manos",
    nivel: "Básico",
    tipo: "Prevención",
    enunciado: "Personal de salud atiende a múltiples pacientes en una unidad hospitalaria. ¿Cuál es el momento clínico en el que la higiene de manos es más crítica para prevenir la transmisión de infecciones asociadas a la atención de salud?",
    opciones: {
      A: "En los cinco momentos de la OMS, antes y después del contacto con el paciente y su entorno",
      B: "La higiene de manos solo es necesaria antes de realizar un procedimiento invasivo, no en otros momentos de la atención",
      C: "El uso de guantes elimina completamente la necesidad de realizar higiene de manos en cualquier momento de la atención",
      D: "La higiene de manos no tiene ningún impacto demostrado en la reducción de infecciones asociadas a la atención de salud",
      E: "Solo es necesaria la higiene de manos al inicio del turno laboral, no de forma repetida durante la atención de múltiples pacientes",
    },
    respuestaCorrecta: "A",
    explicacion: "La higiene de manos es crítica en múltiples momentos específicos durante la atención del paciente, reflejados en el marco de 'los 5 momentos para la higiene de manos' de la OMS: antes del contacto con el paciente, antes de realizar procedimientos asépticos, después del riesgo de exposición a fluidos corporales, después del contacto con el paciente, y después del contacto con el entorno inmediato del paciente. Este marco reconoce que la transmisión de patógenos puede ocurrir en múltiples puntos durante la atención, no solo en un momento aislado, por lo que la adherencia consistente a la higiene de manos en todos estos momentos es fundamental para maximizar la prevención de infecciones asociadas a la atención de salud.",
    justificacionDistractores: {
      B: "La higiene de manos es necesaria en múltiples momentos durante la atención del paciente, no exclusivamente antes de procedimientos invasivos; limitarla a un único momento ignora otros puntos críticos de riesgo de transmisión reconocidos en el marco estándar de los 5 momentos.",
      C: "El uso de guantes no elimina la necesidad de higiene de manos; de hecho, se requiere higiene de manos tanto antes de colocarse los guantes como después de retirarlos, ya que los guantes pueden tener microperforaciones o contaminarse durante su uso, y las manos pueden contaminarse al retirarlos.",
      D: "La higiene de manos tiene evidencia sólida y bien documentada de reducir significativamente las infecciones asociadas a la atención de salud, siendo una de las intervenciones de seguridad del paciente más costo-efectivas y ampliamente respaldadas.",
      E: "La higiene de manos debe realizarse repetidamente en cada uno de los momentos relevantes durante la atención de múltiples pacientes a lo largo del turno, no solo una vez al inicio; la higiene de manos realizada al inicio del turno no protege contra la transmisión cruzada entre distintos pacientes atendidos posteriormente.",
    },
    pearls: [
      "El marco de 'los 5 momentos' de la OMS fue diseñado específicamente para ser fácil de recordar y aplicar en la práctica clínica cotidiana, buscando mejorar la adherencia del personal de salud a esta práctica fundamental de prevención de infecciones.",
    ],
    referencias: [
      {
        guia: "WHO Guidelines on Hand Hygiene in Health Care",
        anio: 2009,
        organizacion: "OMS",
      },
    ],
  },
  {
    id: "SEGUR-0005",
    especialidad: "Seguridad del paciente",
    tema: "Identificación correcta del paciente",
    nivel: "Básico",
    tipo: "Prevención",
    enunciado: "Antes de administrar un medicamento o realizar un procedimiento, el personal de salud debe verificar la identidad del paciente. ¿Cuál es la práctica recomendada para la identificación correcta del paciente, y por qué es importante usar más de un identificador?",
    opciones: {
      A: "Al menos dos identificadores, pidiendo al paciente que los diga",
      B: "El número de habitación del paciente es siempre suficiente como único identificador para confirmar la identidad antes de cualquier procedimiento",
      C: "La identificación del paciente solo es necesaria antes de procedimientos quirúrgicos mayores, no antes de la administración de medicamentos",
      D: "No existe ninguna recomendación estandarizada sobre el número de identificadores a utilizar para confirmar la identidad del paciente",
      E: "Preguntar '¿es usted el señor/la señora [nombre]?' con una pregunta cerrada que permite respuesta afirmativa simple es el método más seguro y recomendado de verificación de identidad",
    },
    respuestaCorrecta: "A",
    explicacion: "La práctica recomendada para la identificación correcta del paciente es utilizar al menos dos identificadores específicos del paciente (por ejemplo, nombre completo y fecha de nacimiento), evitando depender del número de habitación o ubicación física como identificador único, ya que esta puede cambiar y no es específica del paciente individual. Usar múltiples identificadores reduce significativamente el riesgo de errores de identificación, que pueden tener consecuencias graves, particularmente relevante en unidades con múltiples pacientes que podrían tener nombres similares.",
    justificacionDistractores: {
      B: "El número de habitación no es un identificador apropiado ni suficiente por sí solo, ya que los pacientes pueden ser trasladados entre habitaciones, o el número podría corresponder a una cama vacía o reasignada, aumentando el riesgo de error si se usa como único método de verificación.",
      C: "La verificación de identidad del paciente es importante antes de múltiples tipos de intervenciones, incluyendo la administración de medicamentos, transfusiones, procedimientos diagnósticos, y no se limita exclusivamente a procedimientos quirúrgicos mayores.",
      D: "Sí existe una recomendación estandarizada ampliamente adoptada (usar al menos dos identificadores específicos del paciente) por parte de organizaciones de seguridad del paciente y acreditación hospitalaria.",
      E: "Preguntar con una pregunta cerrada que permite una respuesta afirmativa simple (como 'sí') no es el método más seguro, ya que un paciente confundido, con deterioro cognitivo, o que simplemente no prestó suficiente atención podría responder afirmativamente de forma incorrecta; se prefiere pedir al paciente que proporcione activamente su propio nombre y fecha de nacimiento (pregunta abierta) en lugar de simplemente confirmar una afirmación.",
    },
    pearls: [
      "Pedir al paciente que proporcione activamente su información de identificación (en lugar de simplemente confirmar una afirmación hecha por el personal de salud) es una práctica más segura, ya que reduce el riesgo de que un paciente confundido o distraído confirme incorrectamente una identidad que no es la suya.",
    ],
    referencias: [
      {
        guia: "National Performance Goals, Hospital Program",
        organizacion: "The Joint Commission",
        anio: 2026,
        comentario: "Desde enero de 2026 sustituyen en hospitales a los National Patient Safety Goals.",
      },
    ],
  },
  {
    id: "SEGUR-0006",
    especialidad: "Seguridad del paciente",
    tema: "Cultura de seguridad y análisis de eventos adversos",
    nivel: "Intermedio",
    tipo: "Prevención",
    enunciado: "Tras un evento adverso significativo en un hospital, la institución realiza un análisis de causa raíz. ¿Cuál es el enfoque conceptual fundamental de este tipo de análisis, y cómo se diferencia de un enfoque centrado exclusivamente en la culpa individual?",
    opciones: {
      A: "Busca las fallas del sistema que permitieron el error",
      B: "Busca al responsable directo para aplicar una sanción",
      C: "Calcula el costo del evento para la aseguradora",
      D: "Mide la frecuencia de eventos para comparar hospitales",
      E: "Anticipa fallas en un proceso antes de que ocurran",
    },
    respuestaCorrecta: "A",
    explicacion: "El análisis de causa raíz se enfoca conceptualmente en identificar las fallas sistémicas y de proceso subyacentes que contribuyeron a un evento adverso, en lugar de centrarse exclusivamente en el error de un individuo específico. Este enfoque reconoce que los errores en el ámbito de la salud frecuentemente resultan de una combinación de factores sistémicos (como diseño de procesos, comunicación, factores humanos, tecnología, entre otros) más que de la negligencia aislada de una sola persona. Este enfoque sistémico, en contraste con un enfoque punitivo centrado exclusivamente en la culpa individual, fomenta un ambiente organizacional donde el personal de salud se siente más seguro reportando eventos adversos y cuasi-errores sin temor a represalias, lo cual es fundamental para el aprendizaje organizacional y la prevención efectiva de eventos similares en el futuro.",
    justificacionDistractores: {
      B: "El enfoque punitivo reduce la notificación y no corrige las causas.",
      C: "Es un proceso administrativo distinto.",
      D: "Eso lo hacen los indicadores. El análisis de causa raíz estudia un caso a fondo.",
      E: "Esa es la definición del análisis modal de fallos y efectos (AMFE).",
    },
    pearls: [
      "El concepto de 'cultura justa' (just culture) busca un equilibrio entre la responsabilidad individual apropiada (para conductas verdaderamente negligentes o intencionalmente inseguras) y el reconocimiento de que la mayoría de los errores humanos ocurren en el contexto de sistemas imperfectos, sin caer en un enfoque completamente punitivo ni en la ausencia total de responsabilidad individual.",
    ],
    referencias: [
      {
        guia: "RCA2: Improving Root Cause Analyses and Actions to Prevent Harm",
        organizacion: "National Patient Safety Foundation / IHI",
        anio: 2015,
        comentario: "Pone el acento en acciones de mejora fuertes y medibles.",
      },
    ],
  },
];

MedIntBankLoader.registrarLote(PREGUNTAS_SEGURIDAD_PACIENTE);
