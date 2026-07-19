/**
 * data/questions/urgencias.js
 * Referencias: WAO/AAAAI anafilaxia 2020, guías de intoxicación por
 * opioides y acetaminofén (protocolo de Rumack-Matthew).
 */

const PREGUNTAS_URGENCIAS = [
  {
    id: "URG-0001",
    especialidad: "Urgencias",
    tema: "Anafilaxia",
    nivel: "Básico",
    tipo: "Urgencias",
    enunciado:
      "Paciente desarrolla, minutos después de la exposición a un alimento, urticaria generalizada, angioedema labial, dificultad respiratoria con sibilancias, e hipotensión. ¿Cuál es el tratamiento de primera línea inmediato?",
    opciones: {
      A: "Epinefrina intramuscular en la cara anterolateral del muslo, administrada de inmediato, sin retrasarla para dar antihistamínicos primero",
      B: "Difenhidramina intravenosa como tratamiento principal y suficiente",
      C: "Corticoides intravenosos como primera medida, antes que cualquier otro fármaco",
      D: "Salbutamol inhalado como único tratamiento, sin epinefrina",
      E: "Observación sin tratamiento farmacológico si los síntomas son de inicio reciente",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La anafilaxia (afectación multisistémica: piel/mucosas + respiratorio + cardiovascular en este caso) requiere epinefrina intramuscular inmediata en la cara anterolateral del muslo como tratamiento de primera línea, sin retrasarla para administrar antihistamínicos o corticoides primero, ya que estos últimos no tratan la fase aguda potencialmente letal del broncoespasmo e hipotensión.",
    justificacionDistractores: {
      B: "Los antihistamínicos alivian síntomas cutáneos (prurito, urticaria) pero no revierten el broncoespasmo ni la hipotensión que ponen en riesgo la vida; no son el tratamiento principal ni suficiente en anafilaxia.",
      C: "Los corticoides tienen un inicio de acción lento (horas) y se usan como tratamiento adyuvante para prevenir reacciones bifásicas, no como primera medida en la fase aguda potencialmente letal.",
      D: "El salbutamol puede ayudar con el broncoespasmo asociado, pero no trata la hipotensión ni el angioedema; no reemplaza a la epinefrina como tratamiento de primera línea en anafilaxia con compromiso multisistémico.",
      E: "La anafilaxia con compromiso respiratorio y cardiovascular es una emergencia que requiere tratamiento inmediato; la observación sin tratamiento expone a riesgo de deterioro rápido y muerte.",
    },
    pearls: [
      "La epinefrina es el único fármaco que ha demostrado reducir la mortalidad en anafilaxia; todo retraso en su administración se asocia a peores desenlaces, incluyendo reacciones bifásicas y muerte.",
    ],
    referencias: [
      { guia: "World Allergy Organization Anaphylaxis Guidance", anio: 2020, organizacion: "WAO" },
    ],
  },
  {
    id: "URG-0002",
    especialidad: "Urgencias",
    tema: "Intoxicación por opioides",
    nivel: "Básico",
    tipo: "Urgencias",
    enunciado:
      "Paciente encontrado con depresión respiratoria marcada (frecuencia respiratoria de 6/min), pupilas puntiformes, y estado de conciencia disminuido, con sospecha de sobredosis de opioides. ¿Cuál es la intervención inmediata más apropiada?",
    opciones: {
      A: "Naloxona, un antagonista opioide, administrada de inmediato (intravenosa, intramuscular o intranasal según disponibilidad) para revertir la depresión respiratoria",
      B: "Flumazenil como antídoto de elección en este cuadro",
      C: "Observación sin intervención farmacológica mientras se espera la resolución espontánea",
      D: "Carbón activado como medida principal e inmediata para revertir la depresión respiratoria aguda",
      E: "Hemodiálisis de urgencia como primera medida",
    },
    respuestaCorrecta: "A",
    explicacion:
      "Ante sospecha de sobredosis de opioides con depresión respiratoria significativa, la naloxona (antagonista competitivo de los receptores opioides) es la intervención inmediata indicada para revertir la depresión respiratoria potencialmente letal, pudiendo administrarse por múltiples vías (intravenosa, intramuscular, intranasal) según el contexto y disponibilidad.",
    justificacionDistractores: {
      B: "El flumazenil es el antídoto para intoxicación por benzodiacepinas, no por opioides; su uso en este contexto no revertiría la depresión respiratoria causada por opioides y además tiene riesgos propios (precipitar convulsiones en pacientes con dependencia a benzodiacepinas).",
      C: "La depresión respiratoria marcada (FR 6/min) es una emergencia que puede progresar rápidamente a paro respiratorio; esperar resolución espontánea sin intervención expone a riesgo vital inminente.",
      D: "El carbón activado puede tener un rol en la descontaminación gastrointestinal según el contexto y tiempo de ingesta en algunas intoxicaciones orales, pero no revierte de forma inmediata la depresión respiratoria aguda; la naloxona es la medida prioritaria e inmediata.",
      E: "La hemodiálisis no es una intervención de primera línea ni estándar en la intoxicación por opioides; la naloxona es el antídoto específico y de acción rápida indicado.",
    },
    pearls: [
      "La duración de acción de la naloxona puede ser más corta que la de algunos opioides (especialmente los de acción prolongada), por lo que puede requerirse monitorización estrecha y dosis repetidas ante recurrencia de la depresión respiratoria.",
    ],
    referencias: [
      { guia: "Opioid Overdose Prevention and Naloxone Use", anio: 2023, organizacion: "SAMHSA" },
    ],
  },
  {
    id: "URG-0003",
    especialidad: "Urgencias",
    tema: "Intoxicación por acetaminofén",
    nivel: "Intermedio",
    tipo: "Urgencias",
    enunciado:
      "Paciente con ingesta aguda conocida de una dosis potencialmente tóxica de acetaminofén hace 6 horas. ¿Cuál es la conducta apropiada para decidir la necesidad de tratamiento con N-acetilcisteína?",
    opciones: {
      A: "Administrar N-acetilcisteína únicamente si el paciente desarrolla síntomas de daño hepático evidente",
      B: "Medir el nivel sérico de acetaminofén al menos 4 horas después de la ingesta y graficarlo en el nomograma de Rumack-Matthew para determinar el riesgo de hepatotoxicidad y la necesidad de N-acetilcisteína",
      C: "No es necesario ningún estudio; iniciar N-acetilcisteína solo si las transaminasas ya están elevadas",
      D: "Realizar únicamente lavado gástrico sin necesidad de medir niveles séricos ni considerar N-acetilcisteína",
      E: "El acetaminofén no tiene antídoto específico disponible",
    },
    respuestaCorrecta: "B",
    explicacion:
      "Ante una ingesta aguda conocida de acetaminofén, se debe medir el nivel sérico (válido a partir de las 4 horas post-ingesta, momento en que se estabiliza la absorción) y graficarlo en el nomograma de Rumack-Matthew para determinar el riesgo de hepatotoxicidad y la indicación de tratamiento con N-acetilcisteína, el antídoto específico que previene el daño hepático si se administra dentro de la ventana apropiada.",
    justificacionDistractores: {
      A: "Esperar a que aparezcan síntomas de daño hepático evidente retrasa el tratamiento hasta un punto donde la N-acetilcisteína es menos efectiva; el objetivo es tratar antes de que se desarrolle el daño hepático, basándose en el nivel sérico y el nomograma.",
      C: "Esperar a que las transaminasas ya estén elevadas significa que el daño hepático ya está en curso; el nomograma permite decidir el tratamiento de forma preventiva antes de ese punto.",
      D: "El lavado gástrico no es la conducta principal en este escenario (han pasado 6 horas, más allá de la ventana útil para descontaminación gástrica en la mayoría de los casos) y omitir la medición de niveles y consideración de N-acetilcisteína deja sin tratar un riesgo real de hepatotoxicidad.",
      E: "El acetaminofén sí tiene un antídoto específico y muy eficaz (N-acetilcisteína), que repone el glutatión hepático y previene o limita el daño hepatocelular si se administra oportunamente.",
    },
    pearls: [
      "El nivel sérico de acetaminofén debe medirse a partir de las 4 horas post-ingesta (no antes, ya que la absorción puede no haberse completado), y graficarse en el nomograma de Rumack-Matthew para decidir la necesidad de N-acetilcisteína.",
    ],
    referencias: [
      { guia: "Diagnosis and Management of Acetaminophen Overdose", anio: 2023, organizacion: "American Academy of Clinical Toxicology" },
    ],
  },
  {
    id: "URG-0004",
    especialidad: "Urgencias",
    tema: "Golpe de calor",
    nivel: "Intermedio",
    tipo: "Urgencias",
    enunciado:
      "Paciente encontrado tras exposición prolongada a temperatura ambiental elevada presenta temperatura corporal de 41°C, alteración del estado mental, y piel caliente. ¿Cuál es el diagnóstico más probable, y cuál es la intervención más urgente e importante en su manejo?",
    opciones: {
      A: "Golpe de calor; la intervención más urgente es el enfriamiento activo rápido (mediante métodos como inmersión en agua fría/helada o enfriamiento evaporativo), ya que la velocidad de reducción de la temperatura corporal se correlaciona directamente con el pronóstico y la supervivencia",
      B: "El enfriamiento no es una prioridad en el manejo inicial del golpe de calor, siendo más importante la administración de antipiréticos como el paracetamol",
      C: "El golpe de calor no constituye una emergencia médica y puede manejarse de forma ambulatoria sin intervención urgente",
      D: "Los antipiréticos convencionales (como el paracetamol) son altamente efectivos para reducir la temperatura corporal en el golpe de calor, siendo el pilar principal del tratamiento",
      E: "La alteración del estado mental en este contexto no tiene ninguna relevancia diagnóstica ni pronóstica",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El golpe de calor (temperatura corporal marcadamente elevada junto con disfunción del sistema nervioso central) es una emergencia médica potencialmente fatal. La intervención más urgente e importante es el enfriamiento activo rápido, mediante métodos como la inmersión en agua fría/helada (el método más efectivo cuando está disponible) o técnicas de enfriamiento evaporativo, ya que la velocidad con la que se reduce la temperatura corporal se correlaciona directamente con el pronóstico y la supervivencia del paciente.",
    justificacionDistractores: {
      B: "El enfriamiento activo rápido es precisamente la prioridad terapéutica más urgente e importante en el golpe de calor, no una consideración secundaria; los antipiréticos no son el pilar del tratamiento en esta condición.",
      C: "El golpe de calor con alteración del estado mental es una verdadera emergencia médica con riesgo significativo de daño orgánico multisistémico y muerte si no se trata urgentemente; requiere manejo hospitalario inmediato, no manejo ambulatorio.",
      D: "Los antipiréticos convencionales como el paracetamol actúan sobre el centro termorregulador hipotalámico afectando la 'fiebre' mediada por pirógenos, pero son inefectivos en el golpe de calor, donde el mecanismo es una falla de la termorregulación por sobrecarga térmica externa/exertiva, no un proceso de fiebre mediado centralmente; el enfriamiento físico activo es la intervención efectiva.",
      E: "La alteración del estado mental es precisamente uno de los criterios diagnósticos centrales que define al golpe de calor (diferenciándolo del agotamiento por calor, una condición menos grave) y tiene relevancia pronóstica significativa, indicando disfunción del sistema nervioso central por la hipertermia.",
    },
    pearls: [
      "El objetivo del enfriamiento activo es reducir la temperatura corporal a aproximadamente 38-39°C lo más rápidamente posible (idealmente dentro de los primeros 30 minutos), ya que la duración de la hipertermia severa se correlaciona con el grado de daño orgánico.",
    ],
    referencias: [
      { guia: "Wilderness Medical Society Clinical Practice Guidelines for the Prevention and Treatment of Heat Illness", anio: 2019, organizacion: "Wilderness Medical Society" },
    ],
  },
  {
    id: "URG-0005",
    especialidad: "Urgencias",
    tema: "Hipotermia",
    nivel: "Intermedio",
    tipo: "Urgencias",
    enunciado:
      "Paciente encontrado tras exposición prolongada al frío presenta temperatura corporal central de 30°C, con disminución del nivel de conciencia y bradicardia. ¿Cuál es una consideración importante respecto a la manipulación del paciente durante su evaluación y traslado inicial?",
    opciones: {
      A: "Se debe manipular al paciente con cuidado y evitar movimientos bruscos, dado que el corazón hipotérmico es particularmente irritable y susceptible a arritmias ventriculares (incluyendo fibrilación ventricular) que pueden precipitarse por manipulación agresiva o movimientos bruscos",
      B: "No existe ninguna consideración especial respecto a la manipulación del paciente hipotérmico; puede manejarse exactamente igual que cualquier otro paciente sin restricciones",
      C: "El recalentamiento debe realizarse siempre de la forma más rápida y agresiva posible, sin considerar el método ni la velocidad",
      D: "La bradicardia en este contexto siempre requiere marcapasos transcutáneo inmediato independientemente de la estabilidad hemodinámica",
      E: "La hipotermia moderada-severa no tiene ninguna relación con el riesgo de arritmias cardiacas",
    },
    respuestaCorrecta: "A",
    explicacion:
      "En la hipotermia moderada-severa, el corazón se vuelve particularmente irritable y susceptible a arritmias ventriculares malignas (incluyendo fibrilación ventricular), que pueden precipitarse por manipulación brusca o agresiva del paciente. Por ello, se recomienda manejar a estos pacientes con cuidado, evitando movimientos bruscos innecesarios durante la evaluación, el traslado, y las intervenciones iniciales, hasta que se haya logrado un recalentamiento apropiado.",
    justificacionDistractores: {
      B: "Existe una consideración especial importante y bien reconocida: el corazón hipotérmico es más susceptible a arritmias precipitadas por manipulación brusca, por lo que el manejo cuidadoso y gentil es una recomendación específica en este contexto.",
      C: "El recalentamiento debe realizarse de forma controlada y apropiada según la severidad de la hipotermia, no necesariamente de la forma más rápida y agresiva posible sin consideración del método; un recalentamiento mal manejado puede tener complicaciones propias (como el fenómeno de 'afterdrop' o arritmias).",
      D: "La bradicardia en la hipotermia moderada-severa es frecuentemente una respuesta fisiológica esperada a la temperatura corporal baja, no necesariamente requiere marcapasos inmediato si el paciente está por lo demás relativamente estable; la decisión se individualiza según la estabilidad hemodinámica global.",
      E: "La hipotermia moderada-severa tiene una relación bien reconocida con el riesgo aumentado de arritmias cardiacas, incluyendo la fibrilación ventricular, siendo esta precisamente la razón detrás de la recomendación de manipulación cuidadosa.",
    },
    pearls: [
      "El principio 'nadie está muerto hasta que está caliente y muerto' refleja que en la hipotermia severa, las funciones vitales pueden estar tan disminuidas que un paciente puede parecer clínicamente sin signos vitales pero aún ser potencialmente recuperable tras un recalentamiento apropiado, por lo que los esfuerzos de reanimación no deben suspenderse prematuramente basándose solo en la evaluación inicial en el contexto de hipotermia severa.",
    ],
    referencias: [
      { guia: "Wilderness Medical Society Clinical Practice Guidelines for the Out-of-Hospital Evaluation and Treatment of Accidental Hypothermia", anio: 2019, organizacion: "Wilderness Medical Society" },
    ],
  },
  {
    id: "URG-0006",
    especialidad: "Urgencias",
    tema: "Manejo inicial de quemaduras",
    nivel: "Básico",
    tipo: "Urgencias",
    enunciado:
      "Paciente presenta quemaduras extensas en tronco y extremidades tras exposición a fuego directo. ¿Cuál es la prioridad inicial en la evaluación y manejo de este paciente, antes de enfocarse específicamente en el manejo local de las quemaduras?",
    opciones: {
      A: "Evaluación y manejo según el enfoque ABCDE estándar de trauma (vía aérea, respiración, circulación, discapacidad neurológica, exposición), con atención particular a la posible lesión por inhalación que puede comprometer la vía aérea de forma progresiva, antes de enfocarse en el manejo específico local de las quemaduras cutáneas",
      B: "El manejo local de las quemaduras cutáneas siempre debe ser la primera prioridad absoluta, antes de cualquier evaluación de la vía aérea o el estado hemodinámico",
      C: "No es necesario considerar la posibilidad de lesión por inhalación en pacientes con quemaduras cutáneas extensas",
      D: "La reposición de líquidos no tiene ninguna relevancia en el manejo inicial de quemaduras extensas",
      E: "El manejo de quemaduras extensas no requiere ningún enfoque sistemático de evaluación, pudiendo abordarse de forma no estructurada",
    },
    respuestaCorrecta: "A",
    explicacion:
      "Como en cualquier paciente traumatizado, la evaluación inicial del paciente con quemaduras debe seguir el enfoque sistemático ABCDE, con atención particular a la posible lesión por inhalación (que puede causar edema progresivo de la vía aérea superior, comprometiéndola incluso si inicialmente parece permeable), antes de enfocarse específicamente en el manejo local de las quemaduras cutáneas, que aunque importante, no debe distraer de la evaluación sistemática de las funciones vitales.",
    justificacionDistractores: {
      B: "El manejo local de las quemaduras cutáneas, aunque importante, no debe tener prioridad sobre la evaluación y estabilización de la vía aérea, la respiración, y la circulación, que pueden estar comprometidas de forma potencialmente fatal y requieren atención inmediata según el enfoque sistemático estándar.",
      C: "La lesión por inhalación es una consideración crítica en pacientes con quemaduras, particularmente aquellos expuestos a fuego en espacios cerrados o con quemaduras faciales/de vías respiratorias superiores, y puede comprometer progresivamente la vía aérea incluso si inicialmente parece estable.",
      D: "La reposición de líquidos es un componente fundamental del manejo de quemaduras extensas, dada la pérdida significativa de líquidos a través de la superficie cutánea dañada y el síndrome de fuga capilar asociado a quemaduras significativas.",
      E: "El manejo de quemaduras extensas sí requiere un enfoque sistemático y estructurado (como el ABCDE), precisamente para no pasar por alto compromisos potencialmente fatales de las funciones vitales mientras se atiende el aspecto más visible de las lesiones cutáneas.",
    },
    pearls: [
      "Los signos que sugieren lesión por inhalación incluyen: quemaduras faciales, vibrisas nasales chamuscadas, esputo carbonáceo, ronquera, y antecedente de exposición en espacio cerrado — su presencia debe hacer considerar la intubación temprana antes de que el edema progresivo comprometa la vía aérea.",
    ],
    referencias: [
      { guia: "Advanced Trauma Life Support (ATLS) Student Course Manual", anio: 2018, organizacion: "American College of Surgeons" },
    ],
  },
  {
    id: "URG-0007",
    especialidad: "Urgencias",
    tema: "Intoxicación por monóxido de carbono",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente encontrado en un espacio cerrado con un calentador de combustión presenta cefalea, náuseas, y confusión. La saturación de oxígeno medida por pulsioximetría convencional es normal (98%). ¿Por qué la pulsioximetría convencional puede ser engañosa en este contexto, y cuál es el estudio apropiado para confirmar el diagnóstico?",
    opciones: {
      A: "La pulsioximetría convencional no puede distinguir entre oxihemoglobina y carboxihemoglobina, por lo que puede mostrar valores falsamente normales o elevados en la intoxicación por monóxido de carbono; el nivel de carboxihemoglobina (mediante cooximetría) es el estudio apropiado para confirmar el diagnóstico",
      B: "La pulsioximetría convencional es completamente precisa y confiable para descartar intoxicación por monóxido de carbono en todos los casos",
      C: "No existe ningún estudio de laboratorio específico que pueda confirmar el diagnóstico de intoxicación por monóxido de carbono",
      D: "Los síntomas descritos (cefalea, náuseas, confusión) no tienen ninguna relación reconocida con la intoxicación por monóxido de carbono",
      E: "El monóxido de carbono no tiene ninguna afinidad particular por la hemoglobina en comparación con el oxígeno",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La pulsioximetría convencional no puede distinguir entre oxihemoglobina y carboxihemoglobina (ambas absorben luz de forma similar en las longitudes de onda utilizadas por el pulsioxímetro estándar), por lo que puede mostrar una saturación de oxígeno falsamente normal o incluso elevada en pacientes con intoxicación significativa por monóxido de carbono, siendo un hallazgo potencialmente engañoso que no debe usarse para descartar esta intoxicación. El nivel de carboxihemoglobina, medido mediante cooximetría (un tipo específico de análisis de gases en sangre que sí puede diferenciar entre las distintas formas de hemoglobina), es el estudio apropiado para confirmar el diagnóstico y cuantificar la severidad de la exposición.",
    justificacionDistractores: {
      B: "Es precisamente lo contrario: la pulsioximetría convencional puede ser engañosa y mostrar valores falsamente tranquilizadores en la intoxicación por monóxido de carbono, no debe usarse para descartar esta condición en un contexto clínico sugestivo.",
      C: "Sí existe un estudio específico y apropiado (el nivel de carboxihemoglobina mediante cooximetría) que puede confirmar el diagnóstico y cuantificar la severidad de la intoxicación por monóxido de carbono.",
      D: "Los síntomas descritos (cefalea, náuseas, confusión) son manifestaciones clínicas clásicas y frecuentes de la intoxicación por monóxido de carbono, reflejando la hipoxia tisular causada por la unión preferencial del monóxido de carbono a la hemoglobina.",
      E: "El monóxido de carbono tiene una afinidad significativamente mayor por la hemoglobina que el oxígeno (aproximadamente 200-250 veces mayor), lo que explica por qué desplaza al oxígeno de su unión a la hemoglobina, causando hipoxia tisular pese a niveles normales de oxígeno disuelto en sangre.",
    },
    pearls: [
      "El oxígeno suplementario a alta concentración (idealmente oxígeno al 100% mediante mascarilla no recirculante, o consideración de oxígeno hiperbárico en casos severos seleccionados) acelera significativamente la disociación del monóxido de carbono de la hemoglobina, siendo el pilar del tratamiento de esta intoxicación.",
    ],
    referencias: [
      { guia: "Carbon Monoxide Poisoning: An Update", anio: 2022, organizacion: "American Academy of Clinical Toxicology" },
    ],
  },
  {
    id: "URG-0008",
    especialidad: "Urgencias",
    tema: "Síndrome serotoninérgico",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente en tratamiento con un inhibidor selectivo de la recaptación de serotonina, que recientemente inició un segundo fármaco serotoninérgico, presenta agitación, hipertermia, clonus (particularmente en miembros inferiores), hiperreflexia, y diaforesis. ¿Cuál es el diagnóstico más probable, y cuál es el pilar del manejo inicial?",
    opciones: {
      A: "Síndrome serotoninérgico; el pilar del manejo inicial es la suspensión inmediata de todos los agentes serotoninérgicos implicados, junto con medidas de soporte (control de la agitación, manejo de la hipertermia), y en casos moderados-severos, considerar ciproheptadina como antagonista serotoninérgico específico",
      B: "El síndrome serotoninérgico no tiene relación con la combinación de fármacos serotoninérgicos, siendo una coincidencia sin conexión causal",
      C: "El clonus y la hiperreflexia no tienen ninguna relevancia diagnóstica en la evaluación de toxicidad por fármacos serotoninérgicos",
      D: "El tratamiento de primera línea del síndrome serotoninérgico es aumentar la dosis del ISRS para 'estabilizar' los niveles de serotonina",
      E: "La hipertermia en este contexto no tiene ninguna relación con el proceso fisiopatológico del síndrome serotoninérgico",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El cuadro de agitación, hipertermia, clonus (particularmente prominente en miembros inferiores), hiperreflexia, y diaforesis, en el contexto de la combinación reciente de múltiples agentes serotoninérgicos, es característico del síndrome serotoninérgico. El pilar del manejo inicial es la suspensión inmediata de todos los agentes serotoninérgicos implicados, junto con medidas de soporte general (control de la agitación con benzodiacepinas, manejo activo de la hipertermia), y en casos de severidad moderada a severa, puede considerarse la ciproheptadina, un antagonista serotoninérgico con evidencia de beneficio específico en esta condición.",
    justificacionDistractores: {
      B: "La combinación de múltiples agentes serotoninérgicos (en este caso, la adición de un segundo fármaco serotoninérgico a un ISRS ya en uso) es precisamente el factor precipitante causal reconocido y bien establecido del síndrome serotoninérgico, no una coincidencia sin conexión.",
      C: "El clonus y la hiperreflexia son hallazgos neuromusculares característicos y de alto valor diagnóstico en el síndrome serotoninérgico, siendo parte de los criterios diagnósticos utilizados para reconocer esta condición (como los criterios de Hunter).",
      D: "Aumentar la dosis de un agente serotoninérgico durante un síndrome serotoninérgico activo empeoraría directamente el cuadro tóxico; la conducta correcta es precisamente lo opuesto, suspender los agentes serotoninérgicos implicados.",
      E: "La hipertermia es un componente característico y clínicamente relevante del síndrome serotoninérgico, reflejando la hiperactividad neuromuscular y el estado hipermetabólico asociado a la toxicidad serotoninérgica excesiva; su presencia (particularmente si es marcada) también indica mayor severidad del cuadro.",
    },
    pearls: [
      "El clonus (especialmente el clonus inducible o espontáneo) es uno de los hallazgos más específicos para diferenciar el síndrome serotoninérgico de otras condiciones con presentación similar, como el síndrome neuroléptico maligno, que característicamente NO se asocia a clonus prominente.",
    ],
    referencias: [
      { guia: "The Serotonin Syndrome", anio: 2005, organizacion: "New England Journal of Medicine" },
    ],
  },
  {
    id: "URG-0009",
    especialidad: "Urgencias",
    tema: "Síndrome neuroléptico maligno",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente en tratamiento con un antipsicótico presenta rigidez muscular marcada ('en tubo de plomo'), hipertermia, alteración del estado mental, e inestabilidad autonómica, con creatina quinasa marcadamente elevada. ¿Cuál es el diagnóstico más probable, y en qué se diferencia clínicamente del síndrome serotoninérgico?",
    opciones: {
      A: "Síndrome neuroléptico maligno; a diferencia del síndrome serotoninérgico (que característicamente presenta hiperreflexia y clonus), el síndrome neuroléptico maligno se caracteriza por rigidez muscular marcada tipo 'en tubo de plomo' con reflejos generalmente normales o disminuidos, y un inicio típicamente más gradual (días) en lugar del inicio más rápido (horas) del síndrome serotoninérgico",
      B: "El síndrome neuroléptico maligno y el síndrome serotoninérgico son clínicamente idénticos, sin ninguna característica distintiva entre ambos",
      C: "La creatina quinasa elevada no tiene ninguna relevancia diagnóstica en la evaluación de esta condición",
      D: "El síndrome neuroléptico maligno no tiene ninguna relación con el uso de fármacos antipsicóticos",
      E: "El tratamiento del síndrome neuroléptico maligno consiste en aumentar la dosis del antipsicótico causante para 'estabilizar' el cuadro",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El cuadro de rigidez muscular marcada ('en tubo de plomo'), hipertermia, alteración del estado mental, e inestabilidad autonómica, con creatina quinasa marcadamente elevada, en el contexto de tratamiento con antipsicóticos, es característico del síndrome neuroléptico maligno. Se diferencia clínicamente del síndrome serotoninérgico en que este último característicamente presenta hiperreflexia y clonus (en lugar de la rigidez con reflejos normales/disminuidos del síndrome neuroléptico maligno), y tiene un inicio típicamente más rápido (horas) comparado con el inicio más gradual (frecuentemente días) del síndrome neuroléptico maligno.",
    justificacionDistractores: {
      B: "Aunque ambos síndromes comparten algunas características superpuestas (hipertermia, alteración del estado mental, inestabilidad autonómica), tienen diferencias clínicas distintivas importantes (patrón de rigidez vs. hiperreflexia/clonus, velocidad de inicio) que ayudan a diferenciarlos en la práctica clínica.",
      C: "La creatina quinasa marcadamente elevada es un hallazgo característico y relevante en el síndrome neuroléptico maligno, reflejando el daño muscular asociado a la rigidez severa y sostenida, con implicaciones también para el riesgo de complicaciones como la rabdomiólisis y la lesión renal aguda asociada.",
      D: "El síndrome neuroléptico maligno tiene una relación causal directa y bien establecida con el uso de fármacos antipsicóticos (particularmente los de primera generación, aunque también puede ocurrir con los de segunda generación), siendo esta la causa reconocida de esta condición.",
      E: "Aumentar la dosis del antipsicótico causante durante un síndrome neuroléptico maligno activo empeoraría el cuadro; la conducta correcta es suspender inmediatamente el agente antipsicótico implicado, junto con medidas de soporte apropiadas.",
    },
    pearls: [
      "El dantroleno (un relajante muscular que actúa directamente sobre el músculo esquelético) y los agonistas dopaminérgicos (como la bromocriptina) son opciones de tratamiento farmacológico específico que pueden considerarse en casos moderados-severos de síndrome neuroléptico maligno, además de la suspensión del antipsicótico y las medidas de soporte general.",
    ],
    referencias: [
      { guia: "Neuroleptic Malignant Syndrome: A Review", anio: 2020, organizacion: "American Journal of Psychiatry" },
    ],
  },
  {
    id: "URG-0010",
    especialidad: "Urgencias",
    tema: "Emergencia hipertensiva",
    nivel: "Intermedio",
    tipo: "Urgencias",
    enunciado:
      "Paciente presenta presión arterial de 220/130 mmHg, junto con cefalea intensa, alteración visual, y papiledema en el examen de fondo de ojo, sin otro daño de órgano diana evidente en la evaluación inicial. ¿Cómo se clasifica este cuadro, y cuál es el enfoque general recomendado para la reducción de la presión arterial?",
    opciones: {
      A: "Emergencia hipertensiva (por la presencia de daño de órgano diana agudo, en este caso encefalopatía hipertensiva con papiledema); el enfoque general es la reducción gradual y controlada de la presión arterial (generalmente no más del 25% en la primera hora, según el contexto clínico específico), evitando descensos demasiado abruptos que puedan comprometer la perfusión de órganos vitales",
      B: "Urgencia hipertensiva simple, que puede manejarse de forma ambulatoria con antihipertensivos orales sin necesidad de evaluación hospitalaria",
      C: "La presión arterial debe normalizarse completamente a valores menos de 120/80 mmHg de la forma más rápida posible en la primera hora, sin considerar el ritmo de descenso",
      D: "El papiledema no tiene ninguna relevancia para la clasificación de la severidad de una crisis hipertensiva",
      E: "No existe ninguna diferencia en el manejo entre una urgencia y una emergencia hipertensiva",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La presencia de daño de órgano diana agudo (en este caso, encefalopatía hipertensiva sugerida por la cefalea intensa, alteración visual, y papiledema) en el contexto de presión arterial marcadamente elevada define una emergencia hipertensiva, que requiere manejo hospitalario urgente, generalmente con antihipertensivos intravenosos. El enfoque general recomendado es la reducción gradual y controlada de la presión arterial (evitando descensos demasiado rápidos o excesivos, generalmente no más del 25% en la primera hora en la mayoría de los contextos), ya que una reducción demasiado abrupta puede comprometer la perfusión de órganos vitales que se han adaptado a la presión elevada crónica.",
    justificacionDistractores: {
      B: "La presencia de daño de órgano diana agudo (papiledema, síntomas neurológicos) define una emergencia hipertensiva, no una urgencia simple; esta distinción es clínicamente crucial porque la emergencia requiere manejo hospitalario urgente con antihipertensivos intravenosos, no manejo ambulatorio.",
      C: "Normalizar completamente la presión arterial de forma demasiado rápida y agresiva puede ser peligroso, comprometiendo la perfusión de órganos que se han adaptado a la hipertensión crónica; se recomienda un descenso gradual y controlado, no una normalización inmediata sin considerar el ritmo apropiado.",
      D: "El papiledema es precisamente uno de los hallazgos que define la presencia de daño de órgano diana agudo (a nivel del sistema nervioso central/encefalopatía hipertensiva), siendo un elemento clave para clasificar el cuadro como emergencia hipertensiva en lugar de urgencia simple.",
      E: "Existe una diferencia fundamental en el manejo: las emergencias hipertensivas requieren manejo hospitalario urgente con antihipertensivos intravenosos de acción rápida y titulable, mientras que las urgencias hipertensivas simples (sin daño de órgano diana agudo) generalmente pueden manejarse con ajuste de antihipertensivos orales de forma menos urgente.",
    },
    pearls: [
      "La velocidad de reducción de la presión arterial en emergencias hipertensivas varía según el contexto clínico específico (por ejemplo, en la disección aórtica se busca una reducción más rápida y agresiva, mientras que en el ictus isquémico agudo se es considerablemente más cauteloso), por lo que el enfoque no es uniforme para todas las emergencias hipertensivas.",
    ],
    referencias: [
      { guia: "2024 ESC Guidelines for the Management of Elevated Blood Pressure and Hypertension", anio: 2024, organizacion: "ESC" },
    ],
  },
  {
    id: "URG-0011",
    especialidad: "Urgencias",
    tema: "Ahogamiento",
    nivel: "Intermedio",
    tipo: "Urgencias",
    enunciado:
      "Paciente rescatado de sumersión en agua presenta dificultad respiratoria pero está consciente y hemodinámicamente estable. ¿Cuál es la conducta apropiada respecto a la necesidad de observación hospitalaria, incluso en un paciente que parece clínicamente estable inicialmente?",
    opciones: {
      A: "Se recomienda un período de observación hospitalaria (generalmente varias horas) incluso en pacientes que parecen inicialmente estables, dado el riesgo de deterioro respiratorio tardío (edema pulmonar no cardiogénico) que puede desarrollarse horas después del evento de sumersión inicial",
      B: "Un paciente consciente y hemodinámicamente estable tras un episodio de sumersión puede ser dado de alta inmediatamente sin ningún período de observación",
      C: "El riesgo de complicaciones tras un episodio de ahogamiento se limita exclusivamente al momento agudo del evento, sin ningún riesgo de deterioro posterior",
      D: "La diferenciación entre agua dulce y agua salada en el episodio de sumersión determina de forma crítica y distinta el manejo clínico inicial en la práctica actual",
      E: "No existe ninguna razón clínica para observar a un paciente asintomático tras un episodio de sumersión con recuperación aparentemente completa",
    },
    respuestaCorrecta: "A",
    explicacion:
      "Incluso en pacientes que parecen clínicamente estables inicialmente tras un episodio de ahogamiento (sumersión), se recomienda un período de observación hospitalaria (generalmente de varias horas), dado el riesgo reconocido de deterioro respiratorio tardío por el desarrollo de edema pulmonar no cardiogénico, que puede manifestarse horas después del evento inicial de sumersión, incluso cuando la presentación inicial parece benigna.",
    justificacionDistractores: {
      B: "Dar de alta inmediatamente sin ningún período de observación expone al paciente al riesgo de un deterioro respiratorio tardío no detectado, que puede ser potencialmente grave si no se identifica y trata oportunamente durante un período de observación apropiado.",
      C: "El riesgo de complicaciones (particularmente el edema pulmonar no cardiogénico de aparición tardía) no se limita al momento agudo del evento; puede desarrollarse horas después, siendo precisamente la razón por la que se recomienda observación incluso en pacientes inicialmente estables.",
      D: "A diferencia de conceptos históricos más antiguos, el manejo clínico actual del ahogamiento no se basa significativamente en diferenciar entre agua dulce y salada, ya que el enfoque de manejo clínico moderno se centra principalmente en el grado de hipoxia y el compromiso respiratorio/cardiovascular resultante, independientemente del tipo específico de agua involucrada.",
      E: "Sí existe una razón clínica reconocida y bien establecida para la observación: el riesgo de deterioro respiratorio tardío por edema pulmonar no cardiogénico, que justifica un período de vigilancia incluso en pacientes que parecen haberse recuperado completamente de forma inicial.",
    },
    pearls: [
      "El término 'ahogamiento secundario' (o 'near-drowning' tardío) se refiere históricamente a este fenómeno de deterioro respiratorio horas después de un episodio de sumersión aparentemente resuelto, subrayando la importancia de la observación clínica apropiada antes del alta.",
    ],
    referencias: [
      { guia: "Wilderness Medical Society Clinical Practice Guidelines for the Prevention and Treatment of Drowning", anio: 2019, organizacion: "Wilderness Medical Society" },
    ],
  },
];

MedIntBankLoader.registrarLote(PREGUNTAS_URGENCIAS);
