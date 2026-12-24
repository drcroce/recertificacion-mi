/**
 * data/questions/etica-medica.js
 * Principios de bioética clásicos (Beauchamp & Childress) y marcos
 * reconocidos: Informe Belmont 1979, Código de Ética Médica AMA.
  * Revisión de contenido: diciembre de 2026.
 */

const PREGUNTAS_ETICA_MEDICA = [
  {
    id: "ETICA-0001",
    especialidad: "Ética médica",
    tema: "Consentimiento informado",
    nivel: "Básico",
    tipo: "Diagnóstico",
    enunciado: "Paciente adulto, con capacidad de decisión conservada, rechaza una transfusión sanguínea recomendada por motivos personales, entendiendo claramente los riesgos de esa decisión, incluyendo el riesgo de muerte. ¿Cuál es la conducta éticamente apropiada del médico?",
    opciones: {
      A: "Administrar la transfusión de todas formas, ya que el criterio médico siempre prevalece sobre la decisión del paciente",
      B: "Respetar su decisión y documentar el rechazo informado",
      C: "Solicitar una orden judicial para forzar la transfusión sin excepción",
      D: "Ignorar la solicitud del paciente y proceder según la preferencia de la familia",
      E: "Negarse a seguir atendiendo al paciente si rechaza la transfusión",
    },
    respuestaCorrecta: "B",
    explicacion: "El principio de autonomía es central en la ética médica: un paciente adulto con capacidad de decisión conservada tiene derecho a rechazar un tratamiento, incluso uno potencialmente salvador, después de haber sido informado adecuadamente de los riesgos y beneficios. La conducta apropiada es respetar esa decisión, asegurándose de que el consentimiento informado (o en este caso, el rechazo informado) esté adecuadamente documentado.",
    justificacionDistractores: {
      A: "El criterio médico no prevalece automáticamente sobre la autonomía de un paciente con capacidad de decisión conservada; imponer un tratamiento contra la voluntad expresa de un paciente competente viola el principio de autonomía y puede constituir una violación legal y ética.",
      C: "Buscar una orden judicial para forzar un tratamiento en un paciente adulto competente que ha rechazado informadamente ese tratamiento no es la conducta éticamente apropiada; el derecho a rechazar tratamiento de un paciente competente está ampliamente reconocido.",
      D: "La decisión de un paciente competente sobre su propio tratamiento tiene prioridad sobre las preferencias de familiares, salvo que el paciente haya perdido la capacidad de decisión y se recurra a un representante legalmente designado.",
      E: "Negarse a seguir atendiendo al paciente por su decisión autónoma no es una respuesta ética apropiada; el médico debe continuar brindando la atención posible dentro de los límites que el paciente ha establecido, ofreciendo alternativas cuando sea razonable.",
    },
    pearls: [
      "El respeto a la autonomía no es absoluto e ilimitado en toda circunstancia (por ejemplo, se matiza en menores de edad o pacientes sin capacidad de decisión), pero en un adulto competente e informado, es uno de los pilares fundamentales de la práctica ética.",
      "En Ecuador, la Ley de Derechos y Amparo del Paciente reconoce el derecho a aceptar o rechazar el tratamiento. El rechazo se registra en la sección de negativa del formulario de consentimiento informado del MSP.",
    ],
    referencias: [
      {
        guia: "AMA Code of Medical Ethics",
        anio: 2024,
        organizacion: "American Medical Association",
      },
      {
        guia: "Ley de Derechos y Amparo del Paciente",
        organizacion: "Ecuador",
        anio: 1995,
        comentario: "Reconoce el derecho a la información, a la confidencialidad y a aceptar o rechazar el tratamiento.",
      },
    ],
  },
  {
    id: "ETICA-0002",
    especialidad: "Ética médica",
    tema: "Confidencialidad",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado: "Un familiar de un paciente hospitalizado, sin ser su representante legal designado, solicita al médico información detallada sobre el diagnóstico y pronóstico del paciente, quien está consciente y con capacidad de decisión conservada. ¿Cuál es la conducta apropiada?",
    opciones: {
      A: "Compartir toda la información solicitada, ya que se trata de un familiar directo",
      B: "Pedir antes el consentimiento del paciente",
      C: "Negarse a hablar con cualquier familiar bajo cualquier circunstancia, incluso con autorización del paciente",
      D: "Compartir la información solo si el familiar insiste repetidamente",
      E: "La confidencialidad no aplica una vez que el paciente está hospitalizado",
    },
    respuestaCorrecta: "B",
    explicacion: "El principio de confidencialidad médica requiere que, en un paciente consciente y con capacidad de decisión conservada, se obtenga su consentimiento (explícito o razonablemente inferido según el contexto) antes de compartir información médica con terceros, incluyendo familiares que no sean su representante legal designado, salvo excepciones reconocidas (como emergencias donde el paciente no puede expresar su voluntad, o requerimientos legales específicos).",
    justificacionDistractores: {
      A: "Ser un familiar directo no otorga automáticamente el derecho a recibir información médica confidencial sin el consentimiento del paciente competente; la relación familiar por sí sola no sustituye la autorización del paciente.",
      C: "Negarse a hablar con la familia bajo cualquier circunstancia, incluso con autorización expresa del paciente, es una postura excesivamente rígida que no respeta la voluntad del paciente cuando este sí desea que se comparta información.",
      D: "La insistencia del familiar no es un criterio ético válido para decidir compartir información confidencial; la decisión debe basarse en la autorización del paciente, no en la persistencia de quien solicita la información.",
      E: "La confidencialidad médica se mantiene durante la hospitalización y en general a lo largo de toda la relación médico-paciente; la hospitalización no elimina este principio fundamental.",
    },
    pearls: [
      "Preguntar directamente al paciente consciente qué información desea compartir y con quién es la forma más directa de honrar tanto la autonomía como la confidencialidad, evitando asumir el deseo del paciente basándose en el vínculo familiar.",
    ],
    referencias: [
      {
        guia: "AMA Code of Medical Ethics",
        anio: 2024,
        organizacion: "American Medical Association",
      },
      {
        guia: "Ley de Derechos y Amparo del Paciente",
        organizacion: "Ecuador",
        anio: 1995,
        comentario: "Reconoce el derecho a la información, a la confidencialidad y a aceptar o rechazar el tratamiento.",
      },
      {
        guia: "Reglamento para el Manejo de Información Confidencial en el Sistema Nacional de Salud",
        organizacion: "MSP (Ecuador)",
        anio: 2015,
        comentario: "Acuerdo Ministerial 5216-A.",
      },
    ],
  },
  {
    id: "ETICA-0003",
    especialidad: "Ética médica",
    tema: "Voluntades anticipadas y final de vida",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado: "Paciente con enfermedad terminal avanzada, sin posibilidad de recuperación según el consenso médico, había expresado previamente por escrito (mientras tenía capacidad de decisión) su deseo de no recibir maniobras de reanimación cardiopulmonar. Actualmente el paciente no tiene capacidad de decisión debido a su estado clínico. ¿Cuál es la conducta apropiada ante un paro cardiorrespiratorio?",
    opciones: {
      A: "Iniciar reanimación cardiopulmonar de todas formas, ignorando la voluntad anticipada documentada",
      B: "Respetar la voluntad anticipada y no iniciar reanimación",
      C: "Consultar exclusivamente a la familia, ignorando por completo lo que el paciente había documentado previamente",
      D: "Las voluntades anticipadas no tienen ninguna validez una vez que el paciente pierde la capacidad de decisión",
      E: "Iniciar reanimación y decidir después, sin considerar la documentación previa en el momento del evento",
    },
    respuestaCorrecta: "B",
    explicacion: "Las voluntades anticipadas (directivas avanzadas), documentadas mientras el paciente tenía capacidad de decisión plena, representan la expresión de su autonomía y deben respetarse cuando posteriormente el paciente pierde esa capacidad. Ante una directiva de no reanimar claramente documentada y aplicable a la situación clínica actual, la conducta apropiada es no iniciar maniobras de reanimación cardiopulmonar, honrando la decisión previamente expresada por el paciente.",
    justificacionDistractores: {
      A: "Ignorar una voluntad anticipada válidamente documentada viola el principio de autonomía del paciente, que se extiende a las decisiones tomadas anticipadamente para situaciones donde ya no pueda expresarse.",
      C: "Aunque la familia puede aportar contexto valioso, la voluntad anticipada del propio paciente, documentada mientras tenía capacidad, tiene prioridad sobre las preferencias de terceros cuando existe un documento claro y aplicable a la situación.",
      D: "Las voluntades anticipadas están diseñadas precisamente para el escenario en que el paciente pierde la capacidad de decisión; su validez y relevancia se activan exactamente en ese momento, no se pierden cuando el paciente ya no puede decidir por sí mismo.",
      E: "Iniciar reanimación pese a una directiva de no reanimar documentada, para 'decidir después', no es la conducta apropiada: la directiva debe aplicarse en el momento del evento, no reanimarse primero y reconsiderar posteriormente.",
    },
    pearls: [
      "Las directivas avanzadas (como las órdenes de no reanimar) deben ser claras, específicas para la situación clínica presentada, y estar apropiadamente documentadas y accesibles al equipo tratante para poder aplicarse correctamente en el momento necesario.",
      "En Ecuador, la Ley Orgánica de Cuidados Paliativos (2025) reconoce a quien está en fase final de vida el derecho a decidir de forma anticipada, incluida la decisión de no ser reanimado.",
    ],
    referencias: [
      {
        guia: "AMA Code of Medical Ethics",
        anio: 2024,
        organizacion: "American Medical Association",
      },
      {
        guia: "Ley Orgánica de Cuidados Paliativos",
        organizacion: "Asamblea Nacional del Ecuador",
        anio: 2025,
        comentario: "Registro Oficial, Tercer Suplemento N.º 8, 28 de marzo de 2025. Artículo 3, numeral 3.",
      },
    ],
  },
  {
    id: "ETICA-0004",
    especialidad: "Ética médica",
    tema: "Capacidad de decisión",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado: "Paciente con deterioro cognitivo leve conocido rechaza una intervención médica recomendada. El equipo tratante debe determinar si el paciente tiene capacidad de decisión para esta situación específica. ¿Cuál es el enfoque apropiado para esta evaluación?",
    opciones: {
      A: "Valorar la capacidad para esa decisión concreta: comprender, apreciar, razonar y elegir",
      B: "Un diagnóstico de deterioro cognitivo, independientemente de su severidad, determina automáticamente que el paciente carece de capacidad de decisión para cualquier decisión médica",
      C: "La capacidad de decisión es un concepto global y absoluto, aplicable de la misma manera a todas las decisiones que un paciente pueda enfrentar, sin especificidad según la decisión particular",
      D: "Solo un juez o autoridad legal puede determinar la capacidad de decisión de un paciente; el equipo médico tratante no tiene ningún rol en esta evaluación",
      E: "La capacidad de decisión no requiere ninguna evaluación estructurada, basándose únicamente en la impresión subjetiva no sistemática del médico",
    },
    respuestaCorrecta: "A",
    explicacion: "La capacidad de decisión debe evaluarse de forma específica para la decisión en cuestión (no como un concepto global y absoluto aplicable a todas las decisiones por igual), considerando cuatro componentes reconocidos: la capacidad de comprender la información relevante sobre la condición y las opciones, apreciar cómo esa información aplica a su propia situación, razonar sobre las opciones disponibles sopesando riesgos y beneficios, y comunicar una decisión de manera consistente. Un diagnóstico de deterioro cognitivo leve no determina automáticamente la incapacidad; el paciente puede conservar capacidad para ciertas decisiones (particularmente las más simples) aunque tenga dificultades con decisiones más complejas, requiriendo una evaluación específica para la situación clínica particular.",
    justificacionDistractores: {
      B: "Un diagnóstico de deterioro cognitivo, especialmente si es leve, no determina automáticamente la falta de capacidad de decisión; muchos pacientes con deterioro cognitivo leve conservan capacidad para tomar decisiones médicas, particularmente las más simples o de menor complejidad relativa.",
      C: "La capacidad de decisión es específica de la tarea/decisión particular que se está evaluando, no un concepto global aplicable uniformemente a todas las decisiones; un paciente puede tener capacidad para algunas decisiones pero no para otras más complejas, dependiendo de la naturaleza específica de cada situación.",
      D: "El equipo médico tratante tiene un rol central y habitual en la evaluación clínica inicial de la capacidad de decisión en el contexto de la atención médica cotidiana; la intervención judicial formal se reserva típicamente para situaciones de mayor complejidad o disputa, no es el único camino posible ni el requerido para toda evaluación de capacidad.",
      E: "Existen marcos estructurados y criterios reconocidos (los cuatro componentes mencionados: comprensión, apreciación, razonamiento, y comunicación de una decisión) para evaluar sistemáticamente la capacidad de decisión, en lugar de basarse únicamente en una impresión subjetiva no estructurada.",
    },
    pearls: [
      "La capacidad de decisión puede fluctuar en el tiempo (por ejemplo, en el contexto de delirium intermitente) o variar según la complejidad de la decisión específica, por lo que la evaluación debe realizarse en el momento y para la decisión particular relevante, no asumirse como un estado fijo e inmutable.",
    ],
    referencias: [
      {
        guia: "AMA Code of Medical Ethics",
        anio: 2024,
        organizacion: "American Medical Association",
      },
    ],
  },
  {
    id: "ETICA-0005",
    especialidad: "Ética médica",
    tema: "Rechazo de tratamiento por creencias religiosas",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado: "Paciente adulto, testigo de Jehová, con capacidad de decisión conservada, rechaza una transfusión sanguínea potencialmente necesaria para su condición médica, tras haber sido informado claramente de los riesgos, incluyendo el riesgo de muerte. ¿Cuál es la conducta éticamente y legalmente apropiada?",
    opciones: {
      A: "Respetar el rechazo, documentarlo y ofrecer alternativas sin transfusión",
      B: "Administrar la transfusión de todas formas, ignorando el rechazo del paciente, dado que las creencias religiosas no deben influir en las decisiones médicas según el criterio del equipo tratante",
      C: "Se debe solicitar automáticamente una orden judicial para forzar la transfusión en todos los casos de esta naturaleza, sin excepción, independientemente de la capacidad de decisión del paciente",
      D: "El rechazo de tratamiento por motivos religiosos nunca debe respetarse bajo ninguna circunstancia en la práctica médica",
      E: "Solo se debe respetar el rechazo si el paciente proporciona una justificación médica (no religiosa) para su decisión",
    },
    respuestaCorrecta: "A",
    explicacion: "Un paciente adulto con capacidad de decisión conservada tiene el derecho reconocido, tanto ético como legal, de rechazar un tratamiento médico, incluso uno potencialmente salvador, basándose en sus creencias personales (incluyendo religiosas), después de haber sido informado adecuadamente de los riesgos de esa decisión. La conducta apropiada es respetar esta decisión informada, documentar cuidadosamente el proceso, y explorar activamente alternativas terapéuticas que no involucren transfusión sanguínea cuando sea clínicamente factible, respetando la autonomía del paciente mientras se busca optimizar su atención dentro de los límites que él mismo ha establecido.",
    justificacionDistractores: {
      B: "Ignorar el rechazo informado de un paciente adulto con capacidad de decisión conservada y administrar el tratamiento de todas formas viola el principio fundamental de autonomía y constituye una violación tanto ética como potencialmente legal (podría considerarse una agresión médica no consentida).",
      C: "Solicitar una orden judicial de forma automática en todos los casos, sin considerar que el paciente tiene capacidad de decisión plenamente conservada y ha expresado un rechazo informado, no es la conducta estándar apropiada; el derecho a rechazar tratamiento de un paciente competente está ampliamente reconocido sin necesidad de intervención judicial en la mayoría de estos casos.",
      D: "El rechazo de tratamiento por motivos religiosos, cuando proviene de un paciente adulto competente e informado, sí debe respetarse como expresión legítima de su autonomía y sus valores personales, incluyendo los de naturaleza religiosa.",
      E: "El derecho a rechazar tratamiento de un paciente competente no está condicionado a que proporcione una justificación médica específica; las creencias personales, incluyendo las religiosas, son motivos legítimos y suficientes para el ejercicio de la autonomía del paciente.",
    },
    pearls: [
      "En situaciones de emergencia donde el paciente no puede expresar su voluntad y no hay documentación previa clara de sus preferencias (como una tarjeta de instrucciones médicas específica), el enfoque puede diferir; sin embargo, cuando el paciente está consciente, informado, y expresa claramente su decisión, esta debe respetarse.",
    ],
    referencias: [
      {
        guia: "AMA Code of Medical Ethics",
        anio: 2024,
        organizacion: "American Medical Association",
      },
      {
        guia: "Ley de Derechos y Amparo del Paciente",
        organizacion: "Ecuador",
        anio: 1995,
        comentario: "Reconoce el derecho a la información, a la confidencialidad y a aceptar o rechazar el tratamiento.",
      },
    ],
  },
  {
    id: "ETICA-0006",
    especialidad: "Ética médica",
    tema: "Revelación de errores médicos",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado: "Un médico comete un error durante un procedimiento que resulta en daño al paciente. ¿Cuál es la conducta éticamente apropiada respecto a la comunicación de este error al paciente?",
    opciones: {
      A: "Informar pronto, con honestidad y empatía, qué ocurrió y qué se hará",
      B: "Esperar el resultado de la auditoría interna antes de decir nada",
      C: "Anotarlo en la historia clínica sin comentarlo",
      D: "Delegar la comunicación en el departamento legal",
      E: "Decir que fue una complicación esperable del procedimiento",
    },
    respuestaCorrecta: "A",
    explicacion: "El médico tiene una obligación ética reconocida de revelar los errores médicos que resulten en daño al paciente, de manera oportuna, honesta, y con empatía, explicando lo ocurrido, sus consecuencias para la salud del paciente, y las medidas que se tomarán para abordar la situación, independientemente de las posibles implicaciones legales que esto pueda tener para el médico. Esta transparencia es fundamental para mantener la confianza en la relación médico-paciente y respeta el derecho del paciente a estar informado sobre su propia atención médica.",
    justificacionDistractores: {
      B: "Se informa pronto con los hechos conocidos y se completa después. El silencio daña la confianza.",
      C: "El registro es obligatorio, pero no sustituye la conversación con el paciente.",
      D: "Quien atiende al paciente debe estar presente. El área legal asesora.",
      E: "Presentar un error como complicación es engañar al paciente.",
    },
    pearls: [
      "Los programas de 'revelación y disculpa' (disclosure and apology programs) implementados en algunas instituciones han mostrado que la comunicación honesta y temprana de errores médicos, junto con una disculpa apropiada, puede incluso asociarse a una reducción de demandas por mala praxis, contrario a la percepción tradicional de que ocultar errores protege legalmente al médico.",
    ],
    referencias: [
      {
        guia: "AMA Code of Medical Ethics",
        anio: 2024,
        organizacion: "American Medical Association",
      },
    ],
  },
  {
    id: "ETICA-0007",
    especialidad: "Ética médica",
    tema: "Confidencialidad y deber de advertir",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado: "Durante una consulta, un paciente revela que planea causar un daño grave a una persona concreta, con medios y fecha definidos. ¿Cómo se equilibra en esta situación el principio de confidencialidad médico-paciente con otras consideraciones éticas y legales?",
    opciones: {
      A: "La confidencialidad tiene límites: tomar medidas razonables para proteger a la persona amenazada",
      B: "Mantener el secreto y registrar la amenaza en la historia",
      C: "Informar solo si el paciente lo autoriza",
      D: "Avisar a la familia del paciente y esperar",
      E: "Dar de alta al paciente para evitar responsabilidad",
    },
    respuestaCorrecta: "A",
    explicacion: "Aunque la confidencialidad médico-paciente es un principio ético fundamental, no es absoluta en todas las circunstancias. Ante una amenaza que es seria, específica, y creíble de causar daño grave a una persona identificable, puede existir un deber (tanto ético como, en muchas jurisdicciones legales, un deber legal reconocido, derivado de precedentes como el caso Tarasoff) de tomar medidas razonables para proteger a la persona en riesgo. Estas medidas pueden incluir advertir directamente a la persona amenazada, notificar a las autoridades correspondientes, o ambas, dependiendo del marco legal específico de la jurisdicción y las circunstancias particulares del caso.",
    justificacionDistractores: {
      B: "Con un riesgo grave, concreto y creíble, registrar no basta.",
      C: "La autorización es deseable, pero no imprescindible cuando peligra la vida de otra persona.",
      D: "Puede ayudar, pero no protege a la persona en riesgo.",
      E: "Abandonar la atención aumenta el riesgo para todos.",
    },
    pearls: [
      "El caso legal Tarasoff v. Regents of the University of California estableció un precedente influyente sobre el 'deber de advertir/proteger' en el contexto de amenazas serias reveladas durante la atención de salud mental, aunque la aplicación específica de este principio puede variar según la jurisdicción legal.",
    ],
    referencias: [
      {
        guia: "AMA Code of Medical Ethics",
        anio: 2024,
        organizacion: "American Medical Association",
      },
    ],
  },
];

MedIntBankLoader.registrarLote(PREGUNTAS_ETICA_MEDICA);
