/**
 * data/questions/urgencias.js
 * Referencias: WAO/AAAAI anafilaxia 2020, guías de intoxicación por
 * opioides y acetaminofén (protocolo de Rumack-Matthew).
  * Revisión de contenido: diciembre de 2026.
 */

const PREGUNTAS_URGENCIAS = [
  {
    id: "URG-0001",
    especialidad: "Urgencias",
    tema: "Anafilaxia",
    nivel: "Básico",
    tipo: "Urgencias",
    enunciado: "Paciente desarrolla, minutos después de la exposición a un alimento, urticaria generalizada, angioedema labial, dificultad respiratoria con sibilancias, e hipotensión. ¿Cuál es el tratamiento de primera línea inmediato?",
    opciones: {
      A: "Epinefrina intramuscular en la cara anterolateral del muslo",
      B: "Difenhidramina intravenosa como tratamiento principal y suficiente",
      C: "Corticoides intravenosos como primera medida, antes que cualquier otro fármaco",
      D: "Salbutamol inhalado como único tratamiento, sin epinefrina",
      E: "Observación sin tratamiento farmacológico si los síntomas son de inicio reciente",
    },
    respuestaCorrecta: "A",
    explicacion: "La anafilaxia (afectación multisistémica: piel/mucosas + respiratorio + cardiovascular en este caso) requiere epinefrina intramuscular inmediata en la cara anterolateral del muslo como tratamiento de primera línea, sin retrasarla para administrar antihistamínicos o corticoides primero, ya que estos últimos no tratan la fase aguda potencialmente letal del broncoespasmo e hipotensión.",
    justificacionDistractores: {
      B: "Los antihistamínicos alivian síntomas cutáneos (prurito, urticaria) pero no revierten el broncoespasmo ni la hipotensión que ponen en riesgo la vida; no son el tratamiento principal ni suficiente en anafilaxia.",
      C: "Los corticoides tienen un inicio de acción lento (horas) y se usan como tratamiento adyuvante para prevenir reacciones bifásicas, no como primera medida en la fase aguda potencialmente letal.",
      D: "El salbutamol puede ayudar con el broncoespasmo asociado, pero no trata la hipotensión ni el angioedema; no reemplaza a la epinefrina como tratamiento de primera línea en anafilaxia con compromiso multisistémico.",
      E: "La anafilaxia con compromiso respiratorio y cardiovascular es una emergencia que requiere tratamiento inmediato; la observación sin tratamiento expone a riesgo de deterioro rápido y muerte.",
    },
    pearls: [
      "La epinefrina es el único fármaco que ha demostrado reducir la mortalidad en anafilaxia; todo retraso en su administración se asocia a peores desenlaces, incluyendo reacciones bifásicas y muerte.",
      "Dosis: 0.01 mg/kg, máximo 0.5 mg (0.5 mL de la ampolla de 1 mg/mL). Se repite cada 5-15 minutos. Si el paciente toma betabloqueante y no responde, glucagón 1-5 mg IV.",
    ],
    referencias: [
      {
        guia: "World Allergy Organization Anaphylaxis Guidance",
        anio: 2020,
        organizacion: "WAO",
      },
    ],
  },
  {
    id: "URG-0002",
    especialidad: "Urgencias",
    tema: "Intoxicación por opioides",
    nivel: "Básico",
    tipo: "Urgencias",
    enunciado: "Paciente encontrado con depresión respiratoria marcada (frecuencia respiratoria de 6/min), pupilas puntiformes, y estado de conciencia disminuido, con sospecha de sobredosis de opioides. ¿Cuál es la intervención inmediata más apropiada?",
    opciones: {
      A: "Naloxona, con apoyo de la ventilación",
      B: "Flumazenil como antídoto de elección en este cuadro",
      C: "Observación sin intervención farmacológica mientras se espera la resolución espontánea",
      D: "Carbón activado como medida principal e inmediata para revertir la depresión respiratoria aguda",
      E: "Hemodiálisis de urgencia como primera medida",
    },
    respuestaCorrecta: "A",
    explicacion: "Ante sospecha de sobredosis de opioides con depresión respiratoria significativa, la naloxona (antagonista competitivo de los receptores opioides) es la intervención inmediata indicada para revertir la depresión respiratoria potencialmente letal, pudiendo administrarse por múltiples vías (intravenosa, intramuscular, intranasal) según el contexto y disponibilidad.",
    justificacionDistractores: {
      B: "El flumazenil es el antídoto para intoxicación por benzodiacepinas, no por opioides; su uso en este contexto no revertiría la depresión respiratoria causada por opioides y además tiene riesgos propios (precipitar convulsiones en pacientes con dependencia a benzodiacepinas).",
      C: "La depresión respiratoria marcada (FR 6/min) es una emergencia que puede progresar rápidamente a paro respiratorio; esperar resolución espontánea sin intervención expone a riesgo vital inminente.",
      D: "El carbón activado puede tener un rol en la descontaminación gastrointestinal según el contexto y tiempo de ingesta en algunas intoxicaciones orales, pero no revierte de forma inmediata la depresión respiratoria aguda; la naloxona es la medida prioritaria e inmediata.",
      E: "La hemodiálisis no es una intervención de primera línea ni estándar en la intoxicación por opioides; la naloxona es el antídoto específico y de acción rápida indicado.",
    },
    pearls: [
      "La duración de acción de la naloxona puede ser más corta que la de algunos opioides (especialmente los de acción prolongada), por lo que puede requerirse monitorización estrecha y dosis repetidas ante recurrencia de la depresión respiratoria.",
      "La meta es recuperar la ventilación (12 respiraciones por minuto o más), no despertar del todo al paciente. Ventile con bolsa y mascarilla mientras prepara la naloxona: 0.04-0.4 mg IV y aumentos según respuesta, o 4 mg intranasal.",
    ],
    referencias: [
      {
        guia: "2023 American Heart Association Focused Update on the Management of Patients With Cardiac Arrest or Life-Threatening Toxicity Due to Poisoning",
        organizacion: "AHA",
        anio: 2023,
      },
    ],
  },
  {
    id: "URG-0003",
    especialidad: "Urgencias",
    tema: "Intoxicación por acetaminofén",
    nivel: "Intermedio",
    tipo: "Urgencias",
    enunciado: "Paciente con ingesta aguda conocida de una dosis potencialmente tóxica de acetaminofén hace 6 horas. ¿Cuál es la conducta apropiada para decidir la necesidad de tratamiento con N-acetilcisteína?",
    opciones: {
      A: "Medir el nivel a las 24 horas, cuando llega al pico",
      B: "Medir el nivel ahora y ubicarlo en el nomograma de Rumack-Matthew",
      C: "Medir transaminasas y tratar si están elevadas",
      D: "Carbón activado y observación, sin medir niveles",
      E: "Hemodiálisis de entrada",
    },
    respuestaCorrecta: "B",
    explicacion: "Ante una ingesta aguda conocida de acetaminofén, se debe medir el nivel sérico (válido a partir de las 4 horas post-ingesta, momento en que se estabiliza la absorción) y graficarlo en el nomograma de Rumack-Matthew para determinar el riesgo de hepatotoxicidad y la indicación de tratamiento con N-acetilcisteína, el antídoto específico que previene el daño hepático si se administra dentro de la ventana apropiada.",
    justificacionDistractores: {
      A: "El nomograma vale de 4 a 24 horas. La N-acetilcisteína rinde más si empieza antes de las 8 horas.",
      C: "Suben tarde, a partir de las 24 horas. Esperarlas hace perder la ventana.",
      D: "El carbón es útil en las primeras 4 horas y no sustituye la medición.",
      E: "Se reserva para niveles masivos con acidosis o coma.",
    },
    pearls: [
      "El nivel sérico de acetaminofén debe medirse a partir de las 4 horas post-ingesta (no antes, ya que la absorción puede no haberse completado), y graficarse en el nomograma de Rumack-Matthew para decidir la necesidad de N-acetilcisteína.",
      "Si el resultado no estará antes de las 8 horas de la ingesta, empiece la N-acetilcisteína sin esperarlo. El nomograma no sirve en ingestas repetidas ni con hora desconocida.",
    ],
    referencias: [
      {
        guia: "Management of Acetaminophen Poisoning in the US and Canada: A Consensus Statement",
        organizacion: "JAMA Network Open",
        anio: 2023,
      },
    ],
  },
  {
    id: "URG-0004",
    especialidad: "Urgencias",
    tema: "Golpe de calor",
    nivel: "Intermedio",
    tipo: "Urgencias",
    enunciado: "Paciente encontrado tras exposición prolongada a temperatura ambiental elevada presenta temperatura corporal de 41°C, alteración del estado mental, y piel caliente. ¿Cuál es el diagnóstico más probable, y cuál es la intervención más urgente e importante en su manejo?",
    opciones: {
      A: "Golpe de calor; enfriamiento inmediato, de preferencia por inmersión en agua fría",
      B: "El enfriamiento no es una prioridad en el manejo inicial del golpe de calor, siendo más importante la administración de antipiréticos como el paracetamol",
      C: "El golpe de calor no constituye una emergencia médica y puede manejarse de forma ambulatoria sin intervención urgente",
      D: "Los antipiréticos convencionales (como el paracetamol) son altamente efectivos para reducir la temperatura corporal en el golpe de calor, siendo el pilar principal del tratamiento",
      E: "La alteración del estado mental en este contexto no tiene ninguna relevancia diagnóstica ni pronóstica",
    },
    respuestaCorrecta: "A",
    explicacion: "El golpe de calor (temperatura corporal marcadamente elevada junto con disfunción del sistema nervioso central) es una emergencia médica potencialmente fatal. La intervención más urgente e importante es el enfriamiento activo rápido, mediante métodos como la inmersión en agua fría/helada (el método más efectivo cuando está disponible) o técnicas de enfriamiento evaporativo, ya que la velocidad con la que se reduce la temperatura corporal se correlaciona directamente con el pronóstico y la supervivencia del paciente.",
    justificacionDistractores: {
      B: "El enfriamiento activo rápido es precisamente la prioridad terapéutica más urgente e importante en el golpe de calor, no una consideración secundaria; los antipiréticos no son el pilar del tratamiento en esta condición.",
      C: "El golpe de calor con alteración del estado mental es una verdadera emergencia médica con riesgo significativo de daño orgánico multisistémico y muerte si no se trata urgentemente; requiere manejo hospitalario inmediato, no manejo ambulatorio.",
      D: "Los antipiréticos convencionales como el paracetamol actúan sobre el centro termorregulador hipotalámico afectando la 'fiebre' mediada por pirógenos, pero son inefectivos en el golpe de calor, donde el mecanismo es una falla de la termorregulación por sobrecarga térmica externa/exertiva, no un proceso de fiebre mediado centralmente; el enfriamiento físico activo es la intervención efectiva.",
      E: "La alteración del estado mental es precisamente uno de los criterios diagnósticos centrales que define al golpe de calor (diferenciándolo del agotamiento por calor, una condición menos grave) y tiene relevancia pronóstica significativa, indicando disfunción del sistema nervioso central por la hipertermia.",
    },
    pearls: [
      "El objetivo del enfriamiento activo es reducir la temperatura corporal a aproximadamente 38-39°C lo más rápidamente posible (idealmente dentro de los primeros 30 minutos), ya que la duración de la hipertermia severa se correlaciona con el grado de daño orgánico.",
      "Enfríe primero y traslade después. Suspenda el enfriamiento activo al llegar a 38.5-39 °C para no provocar hipotermia.",
    ],
    referencias: [
      {
        guia: "Wilderness Medical Society Clinical Practice Guidelines for the Prevention and Treatment of Heat Illness: 2024 Update",
        organizacion: "WMS",
        anio: 2024,
      },
    ],
  },
  {
    id: "URG-0005",
    especialidad: "Urgencias",
    tema: "Hipotermia",
    nivel: "Intermedio",
    tipo: "Urgencias",
    enunciado: "Paciente encontrado tras exposición prolongada al frío presenta temperatura corporal central de 30°C, con disminución del nivel de conciencia y bradicardia. ¿Cuál es una consideración importante respecto a la manipulación del paciente durante su evaluación y traslado inicial?",
    opciones: {
      A: "Moverlo con suavidad y en horizontal, por el riesgo de fibrilación ventricular",
      B: "Ponerlo de pie para favorecer la circulación",
      C: "Frotar las extremidades para calentarlas",
      D: "Marcapasos inmediato por la bradicardia",
      E: "Atropina 1 mg cada 3 minutos",
    },
    respuestaCorrecta: "A",
    explicacion: "En la hipotermia moderada-severa, el corazón se vuelve particularmente irritable y susceptible a arritmias ventriculares malignas (incluyendo fibrilación ventricular), que pueden precipitarse por manipulación brusca o agresiva del paciente. Por ello, se recomienda manejar a estos pacientes con cuidado, evitando movimientos bruscos innecesarios durante la evaluación, el traslado, y las intervenciones iniciales, hasta que se haya logrado un recalentamiento apropiado.",
    justificacionDistractores: {
      B: "La posición vertical puede causar colapso por hipotensión.",
      C: "No es eficaz, daña los tejidos y moviliza sangre fría.",
      D: "La bradicardia es fisiológica y mejora al recalentar.",
      E: "Rara vez funciona, porque la bradicardia no depende del tono vagal.",
    },
    pearls: [
      "El principio 'nadie está muerto hasta que está caliente y muerto' refleja que en la hipotermia severa, las funciones vitales pueden estar tan disminuidas que un paciente puede parecer clínicamente sin signos vitales pero aún ser potencialmente recuperable tras un recalentamiento apropiado, por lo que los esfuerzos de reanimación no deben suspenderse prematuramente basándose solo en la evaluación inicial en el contexto de hipotermia severa.",
      "Si hay paro con temperatura menor de 30 °C, muchos protocolos limitan las descargas a tres y difieren la epinefrina hasta superar los 30 °C. Se prolonga la reanimación y se traslada a un centro con ECMO.",
    ],
    referencias: [
      {
        guia: "Wilderness Medical Society Clinical Practice Guidelines for the Out-of-Hospital Evaluation and Treatment of Accidental Hypothermia",
        anio: 2019,
        organizacion: "Wilderness Medical Society",
      },
    ],
  },
  {
    id: "URG-0006",
    especialidad: "Urgencias",
    tema: "Manejo inicial de quemaduras",
    nivel: "Básico",
    tipo: "Urgencias",
    enunciado: "Paciente con quemaduras extensas por fuego en un espacio cerrado, con ronquera y hollín en las fosas nasales. ¿Cuál es la prioridad inicial?",
    opciones: {
      A: "Evaluación primaria de trauma (xABCDE), con atención a la lesión por inhalación",
      B: "Calcular la superficie quemada y la fórmula de Parkland",
      C: "Antibiótico profiláctico IV",
      D: "Enfriar toda la superficie con agua helada",
      E: "Escarotomía de las extremidades",
    },
    respuestaCorrecta: "A",
    explicacion: "Como en cualquier paciente traumatizado, la evaluación inicial del paciente con quemaduras debe seguir el enfoque sistemático ABCDE, con atención particular a la posible lesión por inhalación (que puede causar edema progresivo de la vía aérea superior, comprometiéndola incluso si inicialmente parece permeable), antes de enfocarse específicamente en el manejo local de las quemaduras cutáneas, que aunque importante, no debe distraer de la evaluación sistemática de las funciones vitales.",
    justificacionDistractores: {
      B: "Es importante, pero viene después de asegurar la vía aérea y la ventilación.",
      C: "No reduce la sepsis y selecciona resistencia.",
      D: "El agua helada en quemaduras extensas provoca hipotermia. Se usa agua a temperatura ambiente en áreas limitadas.",
      E: "Se hace si una quemadura circunferencial compromete la perfusión, tras la evaluación primaria.",
    },
    pearls: [
      "Los signos que sugieren lesión por inhalación incluyen: quemaduras faciales, vibrisas nasales chamuscadas, esputo carbonáceo, ronquera, y antecedente de exposición en espacio cerrado — su presencia debe hacer considerar la intubación temprana antes de que el edema progresivo comprometa la vía aérea.",
      "ATLS 11 (2025) antepone la 'x' al ABCDE: si hay una hemorragia externa masiva, se controla antes que la vía aérea.",
      "Reanimación en adultos: 2 mL × kg × % de superficie quemada de Ringer lactato, la mitad en las primeras 8 horas, ajustada a una diuresis de 0.5 mL/kg/h. En incendios en espacios cerrados piense en monóxido de carbono y cianuro.",
    ],
    referencias: [
      {
        guia: "Advanced Trauma Life Support (ATLS), 11th edition",
        organizacion: "American College of Surgeons",
        anio: 2025,
        comentario: "Cambia ABCDE por xABCDE: primero se controla la hemorragia exanguinante.",
      },
    ],
  },
  {
    id: "URG-0007",
    especialidad: "Urgencias",
    tema: "Intoxicación por monóxido de carbono",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado: "Paciente encontrado junto a un calentador de combustión en un espacio cerrado, con cefalea, náuseas y confusión. SpO2 de 98%. ¿Por qué no es fiable ese valor y qué estudio confirma el diagnóstico?",
    opciones: {
      A: "No distingue carboxihemoglobina de oxihemoglobina; cooximetría",
      B: "La vasoconstricción altera la señal; repetir en otro dedo",
      C: "Mide la PaO2 en lugar de la saturación; gasometría simple",
      D: "La metahemoglobina fija la lectura en 98%; azul de metileno",
      E: "Es fiable; el cuadro se debe a cianuro y se confirma con lactato",
    },
    respuestaCorrecta: "A",
    explicacion: "La pulsioximetría convencional no puede distinguir entre oxihemoglobina y carboxihemoglobina (ambas absorben luz de forma similar en las longitudes de onda utilizadas por el pulsioxímetro estándar), por lo que puede mostrar una saturación de oxígeno falsamente normal o incluso elevada en pacientes con intoxicación significativa por monóxido de carbono, siendo un hallazgo potencialmente engañoso que no debe usarse para descartar esta intoxicación. El nivel de carboxihemoglobina, medido mediante cooximetría (un tipo específico de análisis de gases en sangre que sí puede diferenciar entre las distintas formas de hemoglobina), es el estudio apropiado para confirmar el diagnóstico y cuantificar la severidad de la exposición.",
    justificacionDistractores: {
      B: "El error se debe a la absorción de luz de la carboxihemoglobina, no a la perfusión.",
      C: "La PaO2 es normal en esta intoxicación y la saturación calculada también engaña.",
      D: "La metahemoglobina lleva la lectura hacia 85%, y el azul de metileno no trata el monóxido.",
      E: "El cianuro puede coexistir en incendios, pero este escenario es típico de monóxido de carbono.",
    },
    pearls: [
      "El oxígeno suplementario a alta concentración (idealmente oxígeno al 100% mediante mascarilla no recirculante, o consideración de oxígeno hiperbárico en casos severos seleccionados) acelera significativamente la disociación del monóxido de carbono de la hemoglobina, siendo el pilar del tratamiento de esta intoxicación.",
      "La vida media de la carboxihemoglobina baja de unas 5 horas con aire ambiente a cerca de 75 minutos con oxígeno al 100%. Valore cámara hiperbárica si hay pérdida de conciencia, isquemia, embarazo o niveles mayores de 25%.",
    ],
    referencias: [
      {
        guia: "Carbon Monoxide Poisoning: An Update",
        anio: 2022,
        organizacion: "American Academy of Clinical Toxicology",
      },
    ],
  },
  {
    id: "URG-0008",
    especialidad: "Urgencias",
    tema: "Síndrome serotoninérgico",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado: "Paciente en tratamiento con un inhibidor selectivo de la recaptación de serotonina, que recientemente inició un segundo fármaco serotoninérgico, presenta agitación, hipertermia, clonus (particularmente en miembros inferiores), hiperreflexia, y diaforesis. ¿Cuál es el diagnóstico más probable, y cuál es el pilar del manejo inicial?",
    opciones: {
      A: "Síndrome serotoninérgico; suspender los fármacos y dar benzodiacepinas y soporte",
      B: "El síndrome serotoninérgico no tiene relación con la combinación de fármacos serotoninérgicos, siendo una coincidencia sin conexión causal",
      C: "El clonus y la hiperreflexia no tienen ninguna relevancia diagnóstica en la evaluación de toxicidad por fármacos serotoninérgicos",
      D: "El tratamiento de primera línea del síndrome serotoninérgico es aumentar la dosis del ISRS para 'estabilizar' los niveles de serotonina",
      E: "La hipertermia en este contexto no tiene ninguna relación con el proceso fisiopatológico del síndrome serotoninérgico",
    },
    respuestaCorrecta: "A",
    explicacion: "El cuadro de agitación, hipertermia, clonus (particularmente prominente en miembros inferiores), hiperreflexia, y diaforesis, en el contexto de la combinación reciente de múltiples agentes serotoninérgicos, es característico del síndrome serotoninérgico. El pilar del manejo inicial es la suspensión inmediata de todos los agentes serotoninérgicos implicados, junto con medidas de soporte general (control de la agitación con benzodiacepinas, manejo activo de la hipertermia), y en casos de severidad moderada a severa, puede considerarse la ciproheptadina, un antagonista serotoninérgico con evidencia de beneficio específico en esta condición.",
    justificacionDistractores: {
      B: "La combinación de múltiples agentes serotoninérgicos (en este caso, la adición de un segundo fármaco serotoninérgico a un ISRS ya en uso) es precisamente el factor precipitante causal reconocido y bien establecido del síndrome serotoninérgico, no una coincidencia sin conexión.",
      C: "El clonus y la hiperreflexia son hallazgos neuromusculares característicos y de alto valor diagnóstico en el síndrome serotoninérgico, siendo parte de los criterios diagnósticos utilizados para reconocer esta condición (como los criterios de Hunter).",
      D: "Aumentar la dosis de un agente serotoninérgico durante un síndrome serotoninérgico activo empeoraría directamente el cuadro tóxico; la conducta correcta es precisamente lo opuesto, suspender los agentes serotoninérgicos implicados.",
      E: "La hipertermia es un componente característico y clínicamente relevante del síndrome serotoninérgico, reflejando la hiperactividad neuromuscular y el estado hipermetabólico asociado a la toxicidad serotoninérgica excesiva; su presencia (particularmente si es marcada) también indica mayor severidad del cuadro.",
    },
    pearls: [
      "El clonus (especialmente el clonus inducible o espontáneo) es uno de los hallazgos más específicos para diferenciar el síndrome serotoninérgico de otras condiciones con presentación similar, como el síndrome neuroléptico maligno, que característicamente NO se asocia a clonus prominente.",
      "Criterios de Hunter: el clonus, sea espontáneo, inducible u ocular, es el dato más útil. Interacciones frecuentes: ISRS con tramadol, linezolid, fentanilo o IMAO.",
    ],
    referencias: [
      {
        guia: "The Serotonin Syndrome",
        anio: 2005,
        organizacion: "New England Journal of Medicine",
      },
    ],
  },
  {
    id: "URG-0009",
    especialidad: "Urgencias",
    tema: "Síndrome neuroléptico maligno",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado: "Paciente en tratamiento con un antipsicótico presenta rigidez muscular marcada ('en tubo de plomo'), hipertermia, alteración del estado mental, e inestabilidad autonómica, con creatina quinasa marcadamente elevada. ¿Cuál es el diagnóstico más probable, y en qué se diferencia clínicamente del síndrome serotoninérgico?",
    opciones: {
      A: "Síndrome neuroléptico maligno; rigidez con hiporreflexia y comienzo en días",
      B: "Síndrome serotoninérgico; clonus e hiperreflexia con comienzo en horas",
      C: "Hipertermia maligna; aparece con anestésicos halogenados o succinilcolina",
      D: "Catatonia maligna; se distingue por la CK normal",
      E: "Toxicidad anticolinérgica; piel seca y rigidez marcada",
    },
    respuestaCorrecta: "A",
    explicacion: "El cuadro de rigidez muscular marcada ('en tubo de plomo'), hipertermia, alteración del estado mental, e inestabilidad autonómica, con creatina quinasa marcadamente elevada, en el contexto de tratamiento con antipsicóticos, es característico del síndrome neuroléptico maligno. Se diferencia clínicamente del síndrome serotoninérgico en que este último característicamente presenta hiperreflexia y clonus (en lugar de la rigidez con reflejos normales/disminuidos del síndrome neuroléptico maligno), y tiene un inicio típicamente más rápido (horas) comparado con el inicio más gradual (frecuentemente días) del síndrome neuroléptico maligno.",
    justificacionDistractores: {
      B: "Falta el fármaco serotoninérgico, y la rigidez en tubo de plomo no es típica.",
      C: "No hubo exposición anestésica.",
      D: "Es difícil de distinguir y también puede elevar la CK. Aquí el antipsicótico orienta al neuroléptico maligno.",
      E: "Da piel seca, midriasis y tono normal, sin rigidez en tubo de plomo.",
    },
    pearls: [
      "El dantroleno (un relajante muscular que actúa directamente sobre el músculo esquelético) y los agonistas dopaminérgicos (como la bromocriptina) son opciones de tratamiento farmacológico específico que pueden considerarse en casos moderados-severos de síndrome neuroléptico maligno, además de la suspensión del antipsicótico y las medidas de soporte general.",
      "Suspenda el antipsicótico, enfríe, hidrate y vigile la rabdomiólisis. También aparece al retirar de golpe la levodopa.",
    ],
    referencias: [
      {
        guia: "Neuroleptic Malignant Syndrome: A Review",
        anio: 2020,
        organizacion: "American Journal of Psychiatry",
      },
    ],
  },
  {
    id: "URG-0010",
    especialidad: "Urgencias",
    tema: "Emergencia hipertensiva",
    nivel: "Intermedio",
    tipo: "Urgencias",
    enunciado: "Paciente presenta presión arterial de 220/130 mmHg, junto con cefalea intensa, alteración visual, y papiledema en el examen de fondo de ojo, sin otro daño de órgano diana evidente en la evaluación inicial. ¿Cómo se clasifica este cuadro, y cuál es el enfoque general recomendado para la reducción de la presión arterial?",
    opciones: {
      A: "Emergencia hipertensiva; bajar no más de 25% en la primera hora con fármaco IV",
      B: "Urgencia hipertensiva; amlodipino oral y control en una semana",
      C: "Emergencia hipertensiva; llevar la presión a 120/80 en la primera hora",
      D: "Emergencia hipertensiva; nifedipino sublingual",
      E: "Hipertensión grave sin daño agudo; ajustar el tratamiento y dar de alta",
    },
    respuestaCorrecta: "A",
    explicacion: "La presencia de daño de órgano diana agudo (en este caso, encefalopatía hipertensiva sugerida por la cefalea intensa, alteración visual, y papiledema) en el contexto de presión arterial marcadamente elevada define una emergencia hipertensiva, que requiere manejo hospitalario urgente, generalmente con antihipertensivos intravenosos. El enfoque general recomendado es la reducción gradual y controlada de la presión arterial (evitando descensos demasiado rápidos o excesivos, generalmente no más del 25% en la primera hora en la mayoría de los contextos), ya que una reducción demasiado abrupta puede comprometer la perfusión de órganos vitales que se han adaptado a la presión elevada crónica.",
    justificacionDistractores: {
      B: "El papiledema con síntomas neurológicos es daño agudo de órgano.",
      C: "Un descenso brusco provoca isquemia cerebral, coronaria y renal.",
      D: "Causa caídas impredecibles y está desaconsejado.",
      E: "El fondo de ojo confirma microangiopatía aguda.",
    },
    pearls: [
      "La velocidad de reducción de la presión arterial en emergencias hipertensivas varía según el contexto clínico específico (por ejemplo, en la disección aórtica se busca una reducción más rápida y agresiva, mientras que en el ictus isquémico agudo se es considerablemente más cauteloso), por lo que el enfoque no es uniforme para todas las emergencias hipertensivas.",
      "Después de la primera hora: cerca de 160/100 en 2-6 horas y normalización gradual en 24-48 horas. Excepciones: disección aórtica (sistólica <120 cuanto antes), preeclampsia grave e ictus isquémico.",
    ],
    referencias: [
      {
        guia: "2024 ESC Guidelines for the Management of Elevated Blood Pressure and Hypertension",
        anio: 2024,
        organizacion: "ESC",
      },
    ],
  },
  {
    id: "URG-0011",
    especialidad: "Urgencias",
    tema: "Ahogamiento",
    nivel: "Intermedio",
    tipo: "Urgencias",
    enunciado: "Paciente rescatado de sumersión en agua presenta dificultad respiratoria pero está consciente y hemodinámicamente estable. ¿Cuál es la conducta apropiada respecto a la necesidad de observación hospitalaria, incluso en un paciente que parece clínicamente estable inicialmente?",
    opciones: {
      A: "Observación de 4 a 8 horas, con oxígeno si lo necesita y alta si está asintomático",
      B: "Alta inmediata con indicaciones de alarma",
      C: "Antibiótico profiláctico e ingreso por 72 horas",
      D: "Corticoide IV para prevenir el edema pulmonar",
      E: "Manejo distinto según sea agua dulce o salada",
    },
    respuestaCorrecta: "A",
    explicacion: "Incluso en pacientes que parecen clínicamente estables inicialmente tras un episodio de ahogamiento (sumersión), se recomienda un período de observación hospitalaria (generalmente de varias horas), dado el riesgo reconocido de deterioro respiratorio tardío por el desarrollo de edema pulmonar no cardiogénico, que puede manifestarse horas después del evento inicial de sumersión, incluso cuando la presentación inicial parece benigna.",
    justificacionDistractores: {
      B: "Tiene síntomas respiratorios, y el deterioro puede aparecer en las primeras horas.",
      C: "El antibiótico de rutina no está indicado.",
      D: "No ha mostrado beneficio.",
      E: "La diferencia no cambia el tratamiento inicial.",
    },
    pearls: [
      "Los términos 'ahogamiento secundario', 'seco' o 'casi ahogamiento' están desaconsejados. Quien llega asintomático, con examen y saturación normales, y sigue así a las 4-8 horas, puede irse a casa.",
      "En el paro por ahogamiento la causa es la hipoxia: empiece por las ventilaciones de rescate.",
    ],
    referencias: [
      {
        guia: "Wilderness Medical Society Clinical Practice Guidelines for the Treatment and Prevention of Drowning: 2024 Update",
        organizacion: "WMS",
        anio: 2024,
      },
    ],
  },
];

MedIntBankLoader.registrarLote(PREGUNTAS_URGENCIAS);
