/**
 * data/questions/medicina-critica.js
 * Referencias: definición de Berlín para SDRA (2012, vigente),
 * ARDSnet (ventilación protectora), Surviving Sepsis Campaign 2021,
 * guías PADIS 2018 (dolor/agitación/delirium en UCI).
 */

const PREGUNTAS_MEDICINA_CRITICA = [
  {
    id: "CRIT-0001",
    especialidad: "Medicina crítica",
    tema: "Síndrome de dificultad respiratoria aguda",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con neumonía grave desarrolla hipoxemia progresiva. Radiografía de tórax con infiltrados bilaterales, sin evidencia de sobrecarga hídrica ni insuficiencia cardiaca que explique completamente el cuadro. PaO2/FiO2 de 140. ¿Qué categoría de SDRA corresponde según la definición de Berlín y en qué momento debe haberse instaurado el cuadro?",
    opciones: {
      A: "SDRA leve; instaurado en cualquier momento sin límite temporal desde el evento desencadenante",
      B: "SDRA moderado (PaO2/FiO2 entre 100 y 200), instaurado dentro de la primera semana desde el evento clínico conocido o la aparición/empeoramiento de síntomas respiratorios",
      C: "SDRA severo, independientemente del valor de PaO2/FiO2",
      D: "No cumple criterios de SDRA porque no se ha medido la presión de enclavamiento pulmonar",
      E: "SDRA leve, ya que un PaO2/FiO2 de 140 no alcanza el umbral de moderado",
    },
    respuestaCorrecta: "B",
    explicacion:
      "La definición de Berlín clasifica el SDRA por severidad según el índice PaO2/FiO2 con PEEP ≥5 cmH2O: leve (200-300), moderado (100-200), severo (<100). Un valor de 140 corresponde a SDRA moderado. El cuadro debe instaurarse dentro de la primera semana desde un evento clínico conocido o el empeoramiento de síntomas respiratorios, con infiltrados bilaterales no explicados completamente por insuficiencia cardiaca o sobrecarga de volumen.",
    justificacionDistractores: {
      A: "Un PaO2/FiO2 de 140 corresponde a la categoría moderada (100-200), no leve (200-300); además, la definición de Berlín sí exige que el cuadro se instaure dentro de la primera semana del evento desencadenante, no en cualquier momento sin límite.",
      C: "La categoría severa requiere PaO2/FiO2 <100; un valor de 140 no cumple ese umbral y corresponde a la categoría moderada.",
      D: "La definición de Berlín eliminó el requisito de medir presión de enclavamiento pulmonar mediante catéter de arteria pulmonar; solo requiere que la insuficiencia respiratoria no se explique completamente por insuficiencia cardiaca o sobrecarga de volumen, evaluada clínicamente o por ecocardiografía si es necesario.",
      E: "Un PaO2/FiO2 de 140 está claramente dentro del rango de SDRA moderado (100-200), no del rango leve (200-300).",
    },
    pearls: [
      "La definición de Berlín simplificó los criterios previos (definición de la American-European Consensus Conference), eliminando la necesidad de catéter de arteria pulmonar y estableciendo tres categorías de severidad según PaO2/FiO2.",
    ],
    referencias: [
      { guia: "Acute Respiratory Distress Syndrome: The Berlin Definition", anio: 2012, organizacion: "ARDS Definition Task Force / JAMA" },
    ],
  },
  {
    id: "CRIT-0002",
    especialidad: "Medicina crítica",
    tema: "Ventilación mecánica protectora",
    nivel: "Avanzado",
    tipo: "Tratamiento",
    enunciado:
      "Paciente con SDRA moderado requiere ventilación mecánica. ¿Cuál es el volumen corriente objetivo recomendado por la estrategia de ventilación protectora, y qué otro parámetro debe monitorizarse estrechamente?",
    opciones: {
      A: "Volumen corriente de 10-12 mL/kg de peso corporal predicho, sin necesidad de monitorizar presión meseta",
      B: "Volumen corriente de 6 mL/kg de peso corporal predicho (rango aceptable 4-8 mL/kg), manteniendo la presión meseta por debajo de 30 cmH2O",
      C: "Volumen corriente ilimitado, ajustado únicamente según la saturación de oxígeno",
      D: "Volumen corriente de 6 mL/kg, pero calculado según el peso corporal actual del paciente en lugar del peso predicho",
      E: "No es necesario ajustar el volumen corriente en SDRA si el paciente está sedado y sincronizado con el ventilador",
    },
    respuestaCorrecta: "B",
    explicacion:
      "La estrategia de ventilación protectora (basada en el ensayo ARDSnet) recomienda un volumen corriente objetivo de aproximadamente 6 mL/kg de peso corporal predicho (con un rango aceptable de 4-8 mL/kg según la mecánica pulmonar del paciente), manteniendo la presión meseta por debajo de 30 cmH2O, para minimizar el volutrauma y barotrauma asociados a la ventilación mecánica en SDRA.",
    justificacionDistractores: {
      A: "Volúmenes corrientes altos (10-12 mL/kg) se asocian a mayor lesión pulmonar inducida por el ventilador y mayor mortalidad en SDRA; además, la presión meseta debe monitorizarse estrechamente independientemente del volumen corriente elegido.",
      C: "Ajustar el volumen corriente sin límite superior expone a volutrauma; la estrategia protectora exige un volumen corriente limitado independientemente de la saturación de oxígeno alcanzada.",
      D: "El cálculo del volumen corriente en ventilación protectora se basa en el peso corporal predicho (calculado según sexo y talla), no en el peso corporal actual, que puede sobreestimar significativamente el volumen apropiado en pacientes con sobrepeso u obesidad.",
      E: "El volumen corriente debe ajustarse activamente según la estrategia protectora independientemente del estado de sedación o sincronía con el ventilador; estos factores no eliminan la necesidad de limitar el volumen corriente.",
    },
    pearls: [
      "El peso corporal predicho se calcula con fórmulas basadas en sexo y talla, no en el peso real del paciente — un error común es usar el peso actual, lo que puede llevar a volúmenes corrientes excesivos en pacientes obesos.",
    ],
    referencias: [
      { guia: "Ventilation with Lower Tidal Volumes as Compared with Traditional Tidal Volumes for Acute Lung Injury and the Acute Respiratory Distress Syndrome (ARDSNet)", anio: 2000, organizacion: "NHLBI ARDS Clinical Network" },
    ],
  },
  {
    id: "CRIT-0003",
    especialidad: "Medicina crítica",
    tema: "Delirium en cuidados intensivos",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente en unidad de cuidados intensivos desarrolla, en el tercer día de estancia, fluctuación del nivel de conciencia, inatención marcada y pensamiento desorganizado, sin causa metabólica evidente tras evaluación inicial. ¿Cuál es la conducta más apropiada según las guías PADIS?",
    opciones: {
      A: "Iniciar un antipsicótico de forma rutinaria como primera medida, sin buscar causas reversibles",
      B: "Evaluar y corregir causas reversibles (dolor no controlado, sedación excesiva, alteraciones del ciclo sueño-vigilia, inmovilización), priorizando medidas no farmacológicas antes de considerar tratamiento farmacológico dirigido",
      C: "No requiere ninguna intervención, ya que el delirium en UCI es autolimitado y no afecta el pronóstico",
      D: "Aumentar la sedación continua para controlar la agitación asociada",
      E: "Iniciar benzodiacepinas como primera línea para el manejo del delirium",
    },
    respuestaCorrecta: "B",
    explicacion:
      "Las guías PADIS recomiendan un abordaje centrado en identificar y corregir factores contribuyentes reversibles (dolor mal controlado, sedación excesiva o inapropiada, alteración del ciclo sueño-vigilia, inmovilización, deprivación sensorial) y priorizar estrategias no farmacológicas (movilización temprana, reorientación, optimización del sueño) antes de recurrir a tratamiento farmacológico específico, ya que la evidencia de eficacia de los antipsicóticos para tratar el delirium establecido es limitada.",
    justificacionDistractores: {
      A: "El uso rutinario de antipsicóticos sin abordar primero las causas reversibles no está respaldado por la evidencia actual como estrategia de primera línea.",
      C: "El delirium en UCI se asocia a peores desenlaces (mayor mortalidad, estancia prolongada, deterioro cognitivo a largo plazo) y no debe considerarse una condición benigna que no requiere intervención.",
      D: "Aumentar la sedación continua puede empeorar el delirium y prolongar la ventilación mecánica; las guías actuales favorecen estrategias de sedación ligera y despertar diario cuando sea posible.",
      E: "Las benzodiacepinas pueden empeorar o precipitar el delirium (son un factor de riesgo reconocido) y no se recomiendan como tratamiento de primera línea para el delirium en UCI, salvo en el contexto específico de abstinencia de alcohol o benzodiacepinas.",
    },
    pearls: [
      "Las benzodiacepinas son un factor de riesgo reconocido para desarrollar delirium en UCI, lo cual es contraintuitivo pero está bien establecido en la literatura de cuidados críticos.",
    ],
    referencias: [
      { guia: "Clinical Practice Guidelines for the Prevention and Management of Pain, Agitation/Sedation, Delirium, Immobility, and Sleep Disruption in Adult Patients in the ICU (PADIS)", anio: 2018, organizacion: "SCCM" },
    ],
  },
  {
    id: "CRIT-0004",
    especialidad: "Medicina crítica",
    tema: "Shock",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente politraumatizado presenta hipotensión, taquicardia, extremidades frías, y presión venosa central baja. ¿Qué categoría de shock es la más probable y cuál es el pilar inicial del manejo?",
    opciones: {
      A: "Shock distributivo; iniciar vasopresores como primera medida sin reposición de volumen",
      B: "Shock hipovolémico (hemorrágico en este contexto); control de la fuente de sangrado y reposición de volumen/hemoderivados como pilar inicial",
      C: "Shock cardiogénico; iniciar inotrópicos como primera medida",
      D: "Shock obstructivo; realizar pericardiocentesis inmediata sin más evaluación",
      E: "No puede determinarse el tipo de shock sin cateterismo de arteria pulmonar",
    },
    respuestaCorrecta: "B",
    explicacion:
      "En el contexto de politraumatismo con hipotensión, taquicardia, extremidades frías (vasoconstricción compensatoria) y presión venosa central baja, el shock hipovolémico (habitualmente hemorrágico en trauma) es el más probable. El pilar inicial del manejo es el control de la fuente de sangrado (control de daños) junto con la reposición de volumen y hemoderivados según el protocolo de transfusión masiva si corresponde.",
    justificacionDistractores: {
      A: "El shock distributivo (por ejemplo, séptico) típicamente cursa con extremidades calientes (vasodilatación) en sus fases iniciales, no frías como en este caso; el patrón hemodinámico descrito no es compatible con shock distributivo.",
      C: "El shock cardiogénico se asocia típicamente a presión venosa central elevada (congestión), no baja como en este caso; el patrón hemodinámico es opuesto al descrito.",
      D: "No hay datos clínicos que sugieran taponamiento cardiaco específicamente (el shock obstructivo por taponamiento cursaría con presión venosa central elevada, no baja); realizar pericardiocentesis sin evidencia que la sustente no es la conducta indicada.",
      E: "El diagnóstico inicial del tipo de shock se basa en la evaluación clínica (contexto, examen físico, hallazgos hemodinámicos básicos); el cateterismo de arteria pulmonar no es necesario ni de uso rutinario para esta determinación inicial.",
    },
    pearls: [
      "La presión venosa central (o su estimación clínica mediante ingurgitación yugular) ayuda a diferenciar rápidamente el shock hipovolémico/distributivo (baja) del cardiogénico/obstructivo (elevada) en la evaluación inicial.",
    ],
    referencias: [
      { guia: "Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock", anio: 2021, organizacion: "SCCM/ESICM" },
    ],
  },
  {
    id: "CRIT-0005",
    especialidad: "Medicina crítica",
    tema: "Corticoides en shock séptico",
    nivel: "Avanzado",
    tipo: "Farmacología",
    enunciado:
      "Paciente con shock séptico que requiere vasopresores a dosis baja para mantener la presión arterial media objetivo. Según la actualización SCCM 2024, ¿está indicado iniciar corticoides en este paciente, y con qué esquema?",
    opciones: {
      A: "Sí; la actualización 2024 sugiere administrar corticoides (típicamente hidrocortisona 200 mg/día en dosis divididas o infusión continua) a todo paciente con shock séptico que requiere vasopresores, independientemente de la dosis, a diferencia del umbral previo que exigía dosis moderadas-altas de vasopresor refractarias",
      B: "No, los corticoides solo están indicados si el paciente ya recibe dosis muy altas de múltiples vasopresores durante varios días",
      C: "Los corticoides en dosis alta y curso corto (más de 400 mg/día de hidrocortisona equivalente por menos de 3 días) son la estrategia preferida según la actualización 2024",
      D: "Los corticoides están completamente contraindicados en cualquier paciente con shock séptico",
      E: "La indicación de corticoides depende exclusivamente del resultado de una prueba de estimulación con ACTH antes de decidir el tratamiento",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La actualización focalizada SCCM 2024 modificó el umbral respecto a la guía previa de 2017: ahora sugiere administrar corticoides a pacientes con shock séptico que requieren vasopresores, independientemente de la dosis, en lugar de reservarlos para quienes ya están en dosis moderadas-altas de vasopresor de forma refractaria. El esquema típico es hidrocortisona alrededor de 200 mg/día, en dosis divididas o infusión continua, durante 5-7 días.",
    justificacionDistractores: {
      B: "Este umbral más restrictivo corresponde a la práctica previa (guía 2017); la actualización 2024 ya no exige dosis muy altas de vasopresor ni varios días de refractariedad antes de considerar corticoides.",
      C: "La actualización 2024 recomienda explícitamente EN CONTRA de dosis altas y curso corto de corticoides (>400 mg/día de hidrocortisona equivalente por menos de 3 días); el esquema preferido es la dosis moderada (~200 mg/día) durante un curso más prolongado (5-7 días).",
      D: "Los corticoides no están contraindicados en shock séptico; de hecho, la evidencia actual respalda su uso en el subgrupo específico de pacientes que requieren vasopresores.",
      E: "La decisión de iniciar corticoides en shock séptico ya no depende de realizar una prueba de estimulación con ACTH previa; esa práctica (evaluar 'insuficiencia suprarrenal relativa' mediante esa prueba) ha sido abandonada en las recomendaciones actuales a favor de un criterio clínico más simple (necesidad de vasopresores).",
    },
    pearls: [
      "El concepto de 'insuficiencia suprarrenal relacionada con la enfermedad crítica' (CIRCI) ya no se diagnostica mediante prueba de estimulación con ACTH en la práctica recomendada actual; la decisión de tratar se basa en el cuadro clínico (shock séptico con requerimiento de vasopresores).",
    ],
    referencias: [
      { guia: "2024 Focused Update: Guidelines on Use of Corticosteroids in Sepsis, Acute Respiratory Distress Syndrome, and Community-Acquired Pneumonia", anio: 2024, organizacion: "SCCM" },
    ],
  },
  {
    id: "CRIT-0006",
    especialidad: "Medicina crítica",
    tema: "Síndrome de dificultad respiratoria aguda",
    nivel: "Avanzado",
    tipo: "Tratamiento",
    enunciado:
      "Paciente con SDRA severo (PaO2/FiO2 <150) pese a ventilación protectora optimizada con PEEP adecuado. ¿Qué intervención adicional tiene la recomendación más fuerte para mejorar la supervivencia en este contexto?",
    opciones: {
      A: "Posición prona durante al menos 12-16 horas al día, dado que ha demostrado un beneficio de mortalidad significativo en SDRA severo según ensayos clínicos aleatorizados y la guía conjunta ATS/ESICM/SCCM",
      B: "Ventilación oscilatoria de alta frecuencia como estrategia recomendada de rutina en SDRA moderado-severo",
      C: "Aumentar el volumen corriente por encima de 8 mL/kg para mejorar la ventilación minuto",
      D: "Suspender la sedación por completo para permitir la respiración espontánea sin ningún soporte adicional",
      E: "La posición prona no ha demostrado ningún beneficio en ningún subgrupo de pacientes con SDRA",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La posición prona mantenida durante al menos 12-16 horas al día tiene una recomendación fuerte en pacientes con SDRA severo (PaO2/FiO2 <150), respaldada por el ensayo PROSEVA y la guía conjunta ATS/ESICM/SCCM, que demostró una reducción significativa de la mortalidad en este subgrupo específico de mayor severidad, a diferencia de SDRA leve-moderado donde el beneficio es menos claro.",
    justificacionDistractores: {
      B: "La ventilación oscilatoria de alta frecuencia tiene una recomendación fuerte EN CONTRA de su uso rutinario en SDRA moderado-severo, dado que estudios no mostraron beneficio e incluso sugirieron posible daño en algunos análisis.",
      C: "Aumentar el volumen corriente por encima de los límites de ventilación protectora (objetivo de 4-8 mL/kg) contradice directamente la estrategia de ventilación protectora que ha demostrado reducir la mortalidad en SDRA; no es la intervención recomendada.",
      D: "Suspender la sedación completamente sin ningún soporte ventilatorio adicional no es una estrategia segura; el paciente con SDRA severo requiere soporte ventilatorio continuo apropiado, no la suspensión abrupta de todo soporte.",
      E: "La posición prona sí ha demostrado un beneficio de mortalidad claro y reproducible específicamente en el subgrupo de SDRA severo (PaO2/FiO2 <150), aunque el beneficio es menos claro en casos más leves.",
    },
    pearls: [
      "El ensayo PROSEVA (2013) fue el estudio pivote que demostró el beneficio de mortalidad de la posición prona prolongada (≥16 horas) específicamente en SDRA severo, cambiando la práctica estándar en ese subgrupo.",
    ],
    referencias: [
      { guia: "An Official American Thoracic Society/European Society of Intensive Care Medicine/Society of Critical Care Medicine Clinical Practice Guideline: Mechanical Ventilation in Adult Patients with Acute Respiratory Distress Syndrome", anio: 2017, organizacion: "ATS/ESICM/SCCM" },
    ],
  },
  {
    id: "CRIT-0007",
    especialidad: "Medicina crítica",
    tema: "Manejo de la vía aérea",
    nivel: "Avanzado",
    tipo: "Urgencias",
    enunciado:
      "Paciente con insuficiencia respiratoria aguda que requiere intubación de urgencia, con estómago lleno y riesgo de aspiración. ¿Qué técnica de intubación es apropiada, y cuál es su objetivo principal?",
    opciones: {
      A: "Intubación de secuencia rápida (inducción y bloqueo neuromuscular administrados casi simultáneamente, sin ventilación con bolsa-mascarilla previa si es evitable), cuyo objetivo es minimizar el tiempo entre la pérdida de reflejos protectores de la vía aérea y el aseguramiento de la vía aérea con el tubo endotraqueal, reduciendo el riesgo de aspiración",
      B: "Inducción de secuencia lenta con ventilación con bolsa-mascarilla prolongada antes de la intubación, para maximizar la preoxigenación sin importar el riesgo de insuflación gástrica",
      C: "La sedación profunda sin ningún bloqueo neuromuscular es siempre preferida en pacientes con riesgo de aspiración",
      D: "La posición de Trendelenburg (cabeza hacia abajo) es la maniobra principal recomendada para reducir el riesgo de aspiración durante la intubación",
      E: "El riesgo de aspiración no influye en la elección de la técnica de intubación",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La intubación de secuencia rápida está indicada específicamente en pacientes con riesgo de aspiración (estómago lleno, entre otros factores), y su objetivo principal es minimizar el intervalo de tiempo entre la pérdida de los reflejos protectores de la vía aérea (inducida por los fármacos) y el aseguramiento definitivo de la vía aérea con el tubo endotraqueal, evitando en lo posible la ventilación con bolsa-mascarilla (que puede insuflar el estómago y aumentar el riesgo de regurgitación) antes de la intubación.",
    justificacionDistractores: {
      B: "La ventilación con bolsa-mascarilla prolongada antes de la intubación aumenta el riesgo de insuflación gástrica y regurgitación en un paciente con estómago lleno, contrario al objetivo de minimizar ese riesgo específico.",
      C: "El bloqueo neuromuscular es un componente estándar de la secuencia rápida de intubación precisamente para optimizar las condiciones de intubación y minimizar el tiempo hasta asegurar la vía aérea; omitirlo no es la práctica preferida en este contexto de alto riesgo.",
      D: "La posición de Trendelenburg no es la maniobra principal recomendada para la intubación de secuencia rápida; de hecho, la posición de la cabeza y el cuello se optimiza típicamente para alinear los ejes de la vía aérea (posición de 'olfateo' u optimizada), no mediante Trendelenburg.",
      E: "El riesgo de aspiración es precisamente uno de los factores clave que determina la elección de la técnica (secuencia rápida) y las precauciones adicionales (como evitar la ventilación con bolsa-mascarilla cuando sea posible) durante el procedimiento.",
    },
    pearls: [
      "La preoxigenación adecuada antes de iniciar la secuencia rápida es fundamental precisamente porque se busca evitar la ventilación con bolsa-mascarilla durante el período de apnea inducida por los fármacos.",
    ],
    referencias: [
      { guia: "Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock", anio: 2021, organizacion: "SCCM/ESICM" },
    ],
  },
  {
    id: "CRIT-0008",
    especialidad: "Medicina crítica",
    tema: "Nutrición en el paciente crítico",
    nivel: "Intermedio",
    tipo: "Tratamiento",
    enunciado:
      "Paciente crítico, hemodinámicamente estable tras la reanimación inicial, con expectativa de ventilación mecánica prolongada. ¿Cuál es la recomendación actual respecto al momento de inicio de la nutrición, y la vía preferida?",
    opciones: {
      A: "Iniciar nutrición enteral temprana (dentro de las primeras 24-48 horas) en lugar de nutrición parenteral, siempre que el tracto gastrointestinal sea funcional y no existan contraindicaciones específicas",
      B: "Diferir cualquier tipo de nutrición durante al menos 7 días en todos los pacientes críticos, independientemente de su estado nutricional basal",
      C: "La nutrición parenteral es siempre preferida sobre la enteral en el paciente crítico, independientemente de la funcionalidad del tracto gastrointestinal",
      D: "El momento de inicio de la nutrición no tiene ningún impacto en los desenlaces del paciente crítico",
      E: "Solo debe iniciarse nutrición si el paciente puede alimentarse por vía oral de forma independiente",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La recomendación actual en el paciente crítico hemodinámicamente estable es iniciar nutrición enteral temprana (dentro de las primeras 24-48 horas de ingreso a UCI), preferida sobre la nutrición parenteral, siempre que el tracto gastrointestinal sea funcional y no existan contraindicaciones (como isquemia intestinal o inestabilidad hemodinámica significativa que requiera altas dosis de vasopresores), dado que se asocia a menor tasa de infecciones y mejores desenlaces comparado con diferir la nutrición o usar la vía parenteral de rutina.",
    justificacionDistractores: {
      B: "Diferir la nutrición 7 días en todos los pacientes contradice la evidencia actual que respalda el inicio temprano (24-48 horas) en pacientes estables, asociado a mejores desenlaces que el retraso prolongado.",
      C: "La nutrición enteral es preferida sobre la parenteral cuando el tracto gastrointestinal es funcional, debido a beneficios como mantener la integridad de la mucosa intestinal y menor riesgo de complicaciones infecciosas asociadas a catéteres; la parenteral se reserva para cuando la vía enteral no es posible o es insuficiente.",
      D: "El momento de inicio de la nutrición sí influye en los desenlaces; el inicio temprano de nutrición enteral se ha asociado a menor tasa de infecciones y otros beneficios comparado con el retraso significativo.",
      E: "La mayoría de los pacientes críticos con ventilación mecánica no pueden alimentarse por vía oral independiente; la nutrición enteral se administra típicamente mediante sonda (nasogástrica u orogástrica), no requiere alimentación oral independiente.",
    },
    pearls: [
      "La nutrición enteral temprana no solo aporta soporte calórico-proteico, sino que ayuda a preservar la integridad de la barrera mucosa intestinal, lo cual se ha asociado a menor translocación bacteriana y menor riesgo de complicaciones infecciosas.",
    ],
    referencias: [
      { guia: "Guidelines for the Provision and Assessment of Nutrition Support Therapy in the Adult Critically Ill Patient", anio: 2016, organizacion: "SCCM/ASPEN" },
    ],
  },
  {
    id: "CRIT-0009",
    especialidad: "Medicina crítica",
    tema: "Liberación de la ventilación mecánica",
    nivel: "Intermedio",
    tipo: "Tratamiento",
    enunciado:
      "Paciente en ventilación mecánica, con mejoría de la causa que motivó la intubación, hemodinámicamente estable, sin sedación profunda, y con parámetros ventilatorios (FiO2, PEEP) bajos. ¿Cuál es la conducta recomendada para evaluar la posibilidad de extubación?",
    opciones: {
      A: "Realizar una prueba de respiración espontánea diaria una vez que el paciente cumple criterios de elegibilidad, ya que este enfoque protocolizado reduce la duración de la ventilación mecánica comparado con la evaluación no sistemática por parte del clínico",
      B: "Mantener la sedación profunda continua hasta que el clínico decida extubar sin realizar ninguna prueba previa",
      C: "La prueba de respiración espontánea está contraindicada en cualquier paciente que haya requerido ventilación mecánica prolongada",
      D: "Extubar sin ninguna evaluación previa siempre que hayan transcurrido más de 24 horas de ventilación mecánica, independientemente de otros parámetros",
      E: "El destete de la ventilación mecánica no debe protocolizarse y debe depender exclusivamente del criterio individual no estructurado del médico tratante en cada turno",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La evidencia respalda la realización de pruebas de respiración espontánea diarias, protocolizadas, en pacientes que cumplen criterios de elegibilidad (mejoría de la causa de intubación, estabilidad hemodinámica, parámetros ventilatorios bajos, adecuado nivel de conciencia), ya que este enfoque sistemático ha demostrado reducir la duración de la ventilación mecánica comparado con la evaluación no protocolizada, acelerando la identificación de pacientes listos para la extubación.",
    justificacionDistractores: {
      B: "Mantener sedación profunda continua sin evaluación protocolizada retrasa innecesariamente la liberación de la ventilación mecánica; de hecho, minimizar la sedación (protocolos de despertar diario) es parte de las estrategias que facilitan pruebas de respiración espontánea más tempranas y exitosas.",
      C: "La prueba de respiración espontánea no está contraindicada por la duración previa de la ventilación mecánica en sí misma; se basa en el cumplimiento de criterios de elegibilidad clínica, no en un límite de tiempo mínimo o máximo de ventilación previa.",
      D: "Extubar basándose únicamente en el tiempo transcurrido, sin evaluar los criterios clínicos de elegibilidad y sin una prueba de respiración espontánea, no es la práctica segura recomendada.",
      E: "La evidencia respalda específicamente el enfoque protocolizado y sistemático (no dejarlo al criterio individual no estructurado) precisamente porque ha demostrado mejores desenlaces que la evaluación clínica no sistemática.",
    },
    pearls: [
      "Combinar protocolos de despertar diario (interrupción de sedación) con pruebas de respiración espontánea diarias ('despertar y respirar') ha demostrado reducir tanto la duración de la ventilación mecánica como la mortalidad en varios estudios.",
    ],
    referencias: [
      { guia: "Liberation from Mechanical Ventilation in Critically Ill Adults: An Official ATS/CHEST Clinical Practice Guideline", anio: 2017, organizacion: "ATS/CHEST" },
    ],
  },
  {
    id: "CRIT-0010",
    especialidad: "Medicina crítica",
    tema: "Terapia de reemplazo renal",
    nivel: "Avanzado",
    tipo: "Tratamiento",
    enunciado:
      "Paciente con lesión renal aguda severa e inestabilidad hemodinámica que requiere vasopresores a dosis moderadas-altas. ¿Qué modalidad de terapia de reemplazo renal es preferida en este contexto de inestabilidad hemodinámica, y por qué?",
    opciones: {
      A: "Terapia de reemplazo renal continua, preferida en pacientes hemodinámicamente inestables porque genera cambios más graduales de volumen y osmolaridad comparado con la hemodiálisis intermitente, siendo mejor tolerada hemodinámicamente",
      B: "Hemodiálisis intermitente estándar, sin ninguna diferencia relevante respecto a la tolerancia hemodinámica comparada con la terapia continua",
      C: "Diálisis peritoneal como primera línea en todo paciente crítico con inestabilidad hemodinámica",
      D: "Ninguna forma de terapia de reemplazo renal está indicada mientras el paciente reciba vasopresores",
      E: "La elección de modalidad no tiene ninguna relación con la estabilidad hemodinámica del paciente",
    },
    respuestaCorrecta: "A",
    explicacion:
      "En pacientes con lesión renal aguda severa e inestabilidad hemodinámica significativa (como el uso de vasopresores a dosis moderadas-altas), la terapia de reemplazo renal continua es generalmente preferida sobre la hemodiálisis intermitente, ya que al remover líquidos y solutos de forma más gradual y continua (en lugar de en sesiones cortas e intensas), genera menos fluctuaciones hemodinámicas bruscas, siendo mejor tolerada en este contexto de inestabilidad.",
    justificacionDistractores: {
      B: "Sí existe una diferencia relevante: la hemodiálisis intermitente, al remover volumen y solutos de forma más rápida en sesiones cortas, tiende a causar mayor inestabilidad hemodinámica (hipotensión) comparada con la terapia continua en pacientes ya inestables.",
      C: "La diálisis peritoneal no es la primera línea estándar en el paciente crítico con inestabilidad hemodinámica en la mayoría de los contextos de cuidados intensivos modernos; la terapia de reemplazo renal continua o la hemodiálisis intermitente son las modalidades más utilizadas.",
      D: "El uso de vasopresores no contraindica la terapia de reemplazo renal cuando está indicada por la severidad de la lesión renal aguda (por ejemplo, sobrecarga de volumen refractaria, hiperkalemia severa, acidosis severa); de hecho, la modalidad continua se prefiere precisamente para poder tratar al paciente de forma segura pese a la inestabilidad.",
      E: "La estabilidad hemodinámica del paciente es precisamente uno de los factores más importantes al elegir entre terapia continua e intermitente, dado el diferente perfil de tolerancia hemodinámica de cada modalidad.",
    },
    pearls: [
      "Aunque la terapia continua se prefiere en la inestabilidad hemodinámica, no ha demostrado consistentemente una diferencia en mortalidad comparada con la hemodiálisis intermitente en todos los estudios; la elección se basa principalmente en la tolerancia hemodinámica esperada y la disponibilidad local.",
    ],
    referencias: [
      { guia: "KDIGO Clinical Practice Guideline for Acute Kidney Injury", anio: 2012, organizacion: "KDIGO" },
    ],
  },
  {
    id: "CRIT-0011",
    especialidad: "Medicina crítica",
    tema: "Profilaxis de úlceras de estrés",
    nivel: "Intermedio",
    tipo: "Prevención",
    enunciado:
      "Paciente crítico en ventilación mecánica con coagulopatía asociada. ¿Está indicada la profilaxis farmacológica de úlceras de estrés en este paciente según la guía SCCM/ASHP 2024, y con qué clase de fármacos?",
    opciones: {
      A: "Sí; la coagulopatía es uno de los factores de riesgo reconocidos que justifican profilaxis farmacológica (con inhibidores de bomba de protones o antagonistas H2) sobre no dar profilaxis, dado el riesgo aumentado de sangrado digestivo alto en este contexto",
      B: "No, la profilaxis de úlceras de estrés nunca está indicada en pacientes con coagulopatía por el riesgo teórico de enmascarar sangrado",
      C: "La profilaxis está indicada únicamente en pacientes que reciben nutrición oral completa, no en quienes reciben nutrición enteral por sonda",
      D: "Los antiinflamatorios no esteroideos son la clase de fármaco recomendada para la profilaxis de úlceras de estrés",
      E: "La profilaxis debe indicarse de rutina en todos los pacientes hospitalizados, independientemente de si están o no en estado crítico",
    },
    respuestaCorrecta: "A",
    explicacion:
      "Según la guía SCCM/ASHP 2024, la coagulopatía, el shock, y la enfermedad hepática crónica son factores de riesgo reconocidos que justifican el uso de profilaxis farmacológica de úlceras de estrés (con inhibidores de bomba de protones o antagonistas H2) sobre no administrarla, dado el riesgo aumentado de hemorragia digestiva alta clínicamente significativa en pacientes críticos con estos factores de riesgo.",
    justificacionDistractores: {
      B: "La coagulopatía es precisamente uno de los factores de riesgo que refuerza la indicación de profilaxis (no la contraindica), dado que estos pacientes tienen mayor riesgo de sangrado digestivo significativo si desarrollan una úlcera de estrés.",
      C: "La guía también considera el estado de la alimentación enteral como parte de la estratificación de riesgo (los pacientes alimentados enteralmente con bajo riesgo pueden no requerir profilaxis), pero la recomendación no se limita exclusivamente a quienes reciben nutrición oral completa, que no es representativo del paciente crítico típico en ventilación mecánica.",
      D: "Los AINE no son la clase de fármaco recomendada para profilaxis de úlceras de estrés; de hecho, los AINE pueden contribuir al riesgo de sangrado gastrointestinal. Los fármacos recomendados son los inhibidores de bomba de protones y los antagonistas H2.",
      E: "La profilaxis de úlceras de estrés se dirige específicamente a pacientes críticos con factores de riesgo identificados, no se recomienda de rutina en todos los pacientes hospitalizados no críticos sin esos factores de riesgo.",
    },
    pearls: [
      "La guía SCCM/ASHP 2024 recomienda NO usar profilaxis de rutina en pacientes con nutrición enteral y bajo riesgo, reflejando un enfoque más selectivo que evita el uso innecesario de supresión ácida (asociado a riesgos propios, como neumonía asociada a ventilador o infección por C. difficile).",
    ],
    referencias: [
      { guia: "2024 Society of Critical Care Medicine and American Society of Health-System Pharmacists Guideline for the Prevention of Stress-Related Gastrointestinal Bleeding in Critically Ill Adults", anio: 2024, organizacion: "SCCM/ASHP" },
    ],
  },
  {
    id: "CRIT-0012",
    especialidad: "Medicina crítica",
    tema: "Paro cardiorrespiratorio",
    nivel: "Intermedio",
    tipo: "Urgencias",
    enunciado:
      "Paciente en paro cardiorrespiratorio. El monitor muestra fibrilación ventricular. ¿Cuál es la intervención de mayor prioridad inmediata, y qué papel tiene la desfibrilación en este ritmo?",
    opciones: {
      A: "Reanimación cardiopulmonar de alta calidad con compresiones torácicas continuas, y desfibrilación inmediata tan pronto esté disponible, ya que la fibrilación ventricular es un ritmo desfibrilable donde la descarga eléctrica temprana es la intervención con mayor impacto en la supervivencia",
      B: "Administrar amiodarona como primera medida, antes de cualquier intento de desfibrilación",
      C: "La fibrilación ventricular no es un ritmo desfibrilable y no debe tratarse con descarga eléctrica",
      D: "Iniciar manejo exclusivamente farmacológico con epinefrina, sin necesidad de desfibrilación en ningún momento",
      E: "Esperar la confirmación por electrocardiograma de 12 derivaciones antes de proceder con cualquier intervención",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La fibrilación ventricular es un ritmo desfibrilable, y la desfibrilación temprana (junto con compresiones torácicas de alta calidad y mínimas interrupciones) es la intervención con mayor impacto demostrado en la supervivencia en este ritmo específico. Cada minuto de retraso en la desfibrilación reduce significativamente la probabilidad de retorno a circulación espontánea y supervivencia neurológicamente intacta.",
    justificacionDistractores: {
      B: "La amiodarona es un fármaco antiarrítmico adyuvante que se considera en fibrilación ventricular refractaria a la desfibrilación, pero no reemplaza ni se administra antes de la desfibrilación, que es la intervención prioritaria e inmediata en este ritmo.",
      C: "La fibrilación ventricular es, junto con la taquicardia ventricular sin pulso, uno de los ritmos desfibrilables clásicos en el algoritmo de paro cardiorrespiratorio, donde la descarga eléctrica es fundamental para el tratamiento.",
      D: "El manejo exclusivamente farmacológico sin desfibrilación no es apropiado para un ritmo desfibrilable como la fibrilación ventricular, donde la evidencia respalda claramente la superioridad de la desfibrilación temprana sobre el manejo farmacológico aislado.",
      E: "Esperar un electrocardiograma de 12 derivaciones formal retrasa peligrosamente el tratamiento; el diagnóstico del ritmo en paro cardiorrespiratorio se realiza con el monitor/desfibrilador disponible de inmediato, no con un ECG completo que tomaría tiempo valioso.",
    },
    pearls: [
      "La supervivencia en fibrilación ventricular disminuye aproximadamente 7-10% por cada minuto de retraso en la desfibrilación sin RCP, subrayando por qué la desfibrilación temprana es la prioridad absoluta en este ritmo.",
    ],
    referencias: [
      { guia: "2020 American Heart Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care", anio: 2020, organizacion: "AHA" },
    ],
  },
  {
    id: "CRIT-0013",
    especialidad: "Medicina crítica",
    tema: "Insuficiencia respiratoria hipoxémica",
    nivel: "Intermedio",
    tipo: "Tratamiento",
    enunciado:
      "Paciente con sepsis e insuficiencia respiratoria aguda hipoxémica, sin indicación inmediata de intubación. ¿Cuál es la estrategia de soporte respiratorio no invasivo inicial preferida según la Surviving Sepsis Campaign 2021?",
    opciones: {
      A: "Cánula nasal de alto flujo (CNAF) como terapia inicial preferida sobre la ventilación no invasiva con presión positiva, dado el perfil de evidencia disponible en este contexto específico",
      B: "Ventilación no invasiva con presión positiva como única opción aceptable, sin considerar la cánula nasal de alto flujo en ningún caso",
      C: "Intubación endotraqueal inmediata obligatoria en todo paciente séptico con hipoxemia, sin considerar estrategias no invasivas",
      D: "Oxígeno suplementario por cánula nasal convencional de bajo flujo como estrategia preferida sobre cualquier otra modalidad",
      E: "No se recomienda ningún soporte respiratorio adicional mientras la saturación de oxígeno sea mayor a 88%",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La Surviving Sepsis Campaign 2021 sugiere el uso de cánula nasal de alto flujo como terapia inicial preferida sobre la ventilación no invasiva con presión positiva en adultos con sepsis e insuficiencia respiratoria aguda hipoxémica, basándose en el perfil de evidencia disponible que respalda esta preferencia en este contexto específico.",
    justificacionDistractores: {
      B: "La guía no establece a la ventilación no invasiva como única opción aceptable; de hecho, sugiere preferir la cánula nasal de alto flujo sobre esta en el contexto específico de insuficiencia respiratoria hipoxémica asociada a sepsis.",
      C: "La intubación inmediata obligatoria en todo paciente séptico con hipoxemia, sin intentar estrategias no invasivas primero, no es la recomendación estándar; las estrategias no invasivas se consideran primero en pacientes apropiados sin indicación urgente de intubación.",
      D: "El oxígeno por cánula nasal convencional de bajo flujo no ofrece las ventajas fisiológicas de la cánula de alto flujo (mejor humidificación, cierto efecto de PEEP, lavado de espacio muerto) en el contexto de insuficiencia respiratoria significativa.",
      E: "La ausencia de soporte respiratorio adicional basándose únicamente en un umbral de saturación no considera la totalidad del cuadro clínico (trabajo respiratorio, frecuencia respiratoria, tendencia clínica), que también son relevantes para la decisión de soporte respiratorio.",
    },
    pearls: [
      "La cánula nasal de alto flujo ofrece ventajas fisiológicas sobre el oxígeno convencional: mejor humidificación (que facilita el manejo de secreciones), lavado de espacio muerto anatómico, y un efecto leve de presión positiva al final de la espiración.",
    ],
    referencias: [
      { guia: "Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock", anio: 2021, organizacion: "SCCM/ESICM" },
    ],
  },
  {
    id: "CRIT-0014",
    especialidad: "Medicina crítica",
    tema: "Ventilación no invasiva",
    nivel: "Intermedio",
    tipo: "Tratamiento",
    enunciado:
      "Paciente con exacerbación aguda de EPOC presenta acidosis respiratoria (pH 7.28, PaCO2 65 mmHg) pese a tratamiento médico broncodilatador y corticoide sistémico, sin alteración marcada del estado de conciencia ni inestabilidad hemodinámica. ¿Cuál es la intervención respiratoria de elección antes de considerar la intubación?",
    opciones: {
      A: "Ventilación no invasiva con presión positiva (BiPAP), que ha demostrado reducir la necesidad de intubación, la mortalidad, y la estancia hospitalaria en este contexto específico de acidosis respiratoria asociada a exacerbación de EPOC",
      B: "Intubación endotraqueal inmediata sin intentar ventilación no invasiva, dado el nivel de acidosis respiratoria presente",
      C: "La ventilación no invasiva está contraindicada en cualquier paciente con acidosis respiratoria",
      D: "Solo se debe aumentar la dosis de broncodilatador nebulizado, sin ningún soporte ventilatorio adicional",
      E: "La cánula nasal de alto flujo es claramente superior a la ventilación no invasiva en este contexto específico de acidosis respiratoria por EPOC",
    },
    respuestaCorrecta: "A",
    explicacion:
      "En la exacerbación aguda de EPOC con acidosis respiratoria, sin contraindicaciones (alteración marcada de conciencia, inestabilidad hemodinámica, incapacidad para proteger la vía aérea), la ventilación no invasiva con presión positiva es la intervención de elección antes de considerar la intubación, ya que ha demostrado consistentemente reducir la necesidad de ventilación invasiva, la mortalidad, y la estancia hospitalaria en este contexto específico.",
    justificacionDistractores: {
      B: "La intubación inmediata sin intentar ventilación no invasiva primero no es la conducta estándar en un paciente sin contraindicaciones para esta última y sin alteración marcada de conciencia ni inestabilidad hemodinámica.",
      C: "La ventilación no invasiva no está contraindicada en la acidosis respiratoria por EPOC; de hecho, es precisamente el escenario clínico donde tiene la evidencia más sólida de beneficio.",
      D: "Aumentar solo la dosis de broncodilatador sin abordar la acidosis respiratoria significativa (pH 7.28) es insuficiente; se requiere soporte ventilatorio adicional en este contexto.",
      E: "En el contexto específico de acidosis respiratoria hipercápnica por EPOC, la ventilación no invasiva tiene la evidencia más robusta y establecida como primera línea; la cánula de alto flujo tiene un rol más establecido en la insuficiencia hipoxémica, no necesariamente superior en este escenario hipercápnico específico.",
    },
    pearls: [
      "Las contraindicaciones para intentar ventilación no invasiva incluyen: alteración marcada del estado de conciencia, incapacidad para proteger la vía aérea, inestabilidad hemodinámica significativa, vómitos incoercibles, y trauma o cirugía facial reciente que impida el sellado de la máscara.",
    ],
    referencias: [
      { guia: "Global Strategy for Prevention, Diagnosis and Management of COPD: 2026 Report", anio: 2026, organizacion: "GOLD" },
    ],
  },
  {
    id: "CRIT-0015",
    especialidad: "Medicina crítica",
    tema: "Reanimación guiada por lactato",
    nivel: "Intermedio",
    tipo: "Tratamiento",
    enunciado:
      "Paciente con shock séptico y lactato sérico inicial de 6 mmol/L. Tras la reanimación inicial con líquidos y vasopresores, el lactato desciende a 3.5 mmol/L en las siguientes horas, con mejoría clínica del paciente. ¿Cuál es la interpretación apropiada y la conducta recomendada respecto a la administración continua de líquidos?",
    opciones: {
      A: "El descenso del lactato (aclaramiento) es una señal favorable de mejoría de la perfusión tisular; la administración de líquidos debe individualizarse según la respuesta clínica y hemodinámica en curso, sin continuar administrando líquidos de forma indiscriminada hasta lograr la normalización completa del lactato",
      B: "Se debe continuar administrando líquidos intravenosos de forma agresiva e ininterrumpida hasta que el lactato se normalice por completo, independientemente del estado de volumen del paciente",
      C: "El descenso del lactato no tiene ninguna relevancia clínica ni pronóstica en el contexto de shock séptico",
      D: "Un lactato de 3.5 mmol/L sigue siendo indicación absoluta de reanimación agresiva idéntica a la del valor inicial de 6 mmol/L, sin considerar la tendencia de mejoría",
      E: "El lactato solo debe medirse una vez al ingreso, sin ningún valor en la monitorización seriada durante la reanimación",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El descenso del lactato sérico (aclaramiento de lactato) tras la reanimación inicial es una señal favorable que refleja mejoría de la perfusión tisular, y las guías recomiendan usar las mediciones seriadas de lactato para guiar la reanimación. Sin embargo, la administración de líquidos debe individualizarse según la respuesta clínica y hemodinámica global (no solo el valor de lactato aislado), evitando la sobrecarga de volumen una vez que el paciente muestra signos de mejoría, en lugar de continuar líquidos de forma indiscriminada hasta la normalización completa del lactato.",
    justificacionDistractores: {
      B: "Continuar administrando líquidos de forma agresiva e ininterrumpida hasta la normalización completa del lactato, sin considerar el estado de volumen del paciente, puede generar sobrecarga de líquidos con consecuencias negativas (edema pulmonar, síndrome compartimental abdominal, entre otras).",
      C: "El descenso del lactato sí tiene relevancia clínica y pronóstica reconocida; de hecho, es uno de los parámetros recomendados para guiar y monitorizar la respuesta a la reanimación en shock séptico.",
      D: "La mejoría en la tendencia del lactato (de 6 a 3.5 mmol/L) junto con la mejoría clínica son señales que deben considerarse al ajustar la intensidad de la reanimación, en lugar de mantener el mismo nivel de agresividad terapéutica sin adaptarse a la respuesta observada.",
      E: "Las guías recomiendan específicamente el uso de mediciones seriadas (no únicas) de lactato para guiar la reanimación en sepsis con lactato elevado o shock séptico, precisamente por su valor en el seguimiento de la respuesta al tratamiento.",
    },
    pearls: [
      "El lactato elevado en sepsis puede reflejar no solo hipoperfusión tisular, sino también otros mecanismos (como el aumento del metabolismo aeróbico mediado por catecolaminas), por lo que su interpretación debe integrarse con el resto del cuadro clínico, no usarse de forma aislada y mecánica.",
    ],
    referencias: [
      { guia: "Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock", anio: 2021, organizacion: "SCCM/ESICM" },
    ],
  },
  {
    id: "CRIT-0016",
    especialidad: "Medicina crítica",
    tema: "Profilaxis de tromboembolismo venoso",
    nivel: "Básico",
    tipo: "Prevención",
    enunciado:
      "Paciente crítico, sin contraindicación identificada (sin sangrado activo ni coagulopatía significativa), ingresado a la unidad de cuidados intensivos. ¿Cuál es la recomendación general respecto a la profilaxis de tromboembolismo venoso en este contexto?",
    opciones: {
      A: "Se recomienda profilaxis farmacológica (con heparina no fraccionada o heparina de bajo peso molecular) de rutina en la mayoría de los pacientes críticos sin contraindicación, dado el riesgo elevado de tromboembolismo venoso asociado a la inmovilización y el estado protrombótico de la enfermedad crítica",
      B: "La profilaxis de tromboembolismo venoso no está indicada en el paciente crítico bajo ninguna circunstancia",
      C: "Solo se recomienda profilaxis mecánica (dispositivos de compresión neumática intermitente) y nunca profilaxis farmacológica en el paciente crítico",
      D: "La profilaxis de tromboembolismo venoso solo se considera si el paciente ya desarrolló un evento trombótico documentado",
      E: "El riesgo de tromboembolismo venoso en el paciente crítico es igual al de la población ambulatoria general, sin justificar medidas de profilaxis adicionales",
    },
    respuestaCorrecta: "A",
    explicacion:
      "Los pacientes críticos tienen un riesgo significativamente elevado de tromboembolismo venoso debido a la combinación de inmovilización prolongada, el estado protrombótico asociado a la enfermedad crítica (inflamación sistémica), y frecuentemente la presencia de catéteres venosos centrales. Por ello, se recomienda profilaxis farmacológica de rutina (con heparina no fraccionada o de bajo peso molecular) en la mayoría de los pacientes sin contraindicación, complementada con profilaxis mecánica en casos donde la farmacológica esté contraindicada o como adyuvante.",
    justificacionDistractores: {
      B: "La profilaxis de tromboembolismo venoso sí está claramente indicada en la mayoría de los pacientes críticos sin contraindicación, dado el riesgo elevado documentado en este contexto.",
      C: "La profilaxis mecánica (compresión neumática intermitente) se usa principalmente cuando la profilaxis farmacológica está contraindicada (por ejemplo, sangrado activo) o como adyuvante, no como la única opción preferida excluyendo la farmacológica quien no tiene contraindicaciones.",
      D: "La profilaxis se administra de forma preventiva, antes de que ocurra un evento trombótico, no como tratamiento después de que ya se desarrolló uno (en cuyo caso ya no sería 'profilaxis' sino tratamiento de un evento establecido).",
      E: "El paciente crítico tiene un riesgo significativamente mayor de tromboembolismo venoso comparado con la población ambulatoria general, precisamente por los factores de riesgo acumulados propios del estado crítico (inmovilización, inflamación, catéteres).",
    },
    pearls: [
      "La combinación de profilaxis mecánica y farmacológica puede considerarse en pacientes de muy alto riesgo trombótico, aunque la evidencia de beneficio incremental de la combinación sobre la farmacológica sola en todos los subgrupos no es uniforme.",
    ],
    referencias: [
      { guia: "American Society of Hematology 2020 Guidelines for Management of Venous Thromboembolism: Prevention of VTE in Surgical Hospitalized Patients", anio: 2020, organizacion: "ASH" },
    ],
  },
  {
    id: "CRIT-0017",
    especialidad: "Medicina crítica",
    tema: "Hipertensión intraabdominal",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente crítico con distensión abdominal marcada, oliguria progresiva, y presiones ventilatorias en aumento pese a parámetros ventilatorios sin cambios. Se mide la presión intraabdominal mediante presión vesical, resultando en 28 mmHg, junto con evidencia de nueva disfunción orgánica. ¿Cómo se interpreta este hallazgo, y cuál es la conducta apropiada?",
    opciones: {
      A: "Síndrome compartimental abdominal (presión intraabdominal sostenida mayor a 20 mmHg asociada a nueva disfunción orgánica); requiere manejo urgente para reducir la presión intraabdominal, que puede incluir descompresión quirúrgica si las medidas médicas no son suficientes",
      B: "Una presión intraabdominal de 28 mmHg está dentro del rango normal y no requiere ninguna intervención",
      C: "La oliguria y las presiones ventilatorias elevadas en este contexto no tienen ninguna relación con la presión intraabdominal medida",
      D: "El diagnóstico de hipertensión intraabdominal no requiere medición objetiva y se basa únicamente en la impresión visual de distensión abdominal",
      E: "La única conducta apropiada es la cirugía descompresiva inmediata en todos los casos, sin considerar medidas médicas previas",
    },
    respuestaCorrecta: "A",
    explicacion:
      "Una presión intraabdominal sostenida mayor a 20 mmHg, asociada a nueva disfunción orgánica (en este caso, oliguria progresiva y compromiso ventilatorio), define el síndrome compartimental abdominal, una condición que requiere manejo urgente para reducir la presión intraabdominal (medidas médicas como sedación, relajación muscular, drenaje de colecciones, optimización de la posición) y, si estas medidas no son suficientes, considerar la descompresión quirúrgica (laparotomía descompresiva).",
    justificacionDistractores: {
      B: "Una presión intraabdominal de 28 mmHg está claramente por encima del umbral normal (que es menor a 12 mmHg) y del umbral que define hipertensión intraabdominal severa/síndrome compartimental (mayor a 20 mmHg con disfunción orgánica); no está dentro de rangos normales.",
      C: "La oliguria (por compromiso de la perfusión renal) y el aumento de las presiones ventilatorias (por elevación del diafragma y reducción de la distensibilidad de la pared torácica) son manifestaciones características y esperadas del síndrome compartimental abdominal, directamente relacionadas con la presión intraabdominal elevada.",
      D: "El diagnóstico de hipertensión intraabdominal y síndrome compartimental requiere medición objetiva de la presión intraabdominal (habitualmente mediante presión vesical), no puede basarse únicamente en la impresión visual subjetiva de distensión.",
      E: "El manejo inicial incluye medidas médicas para reducir la presión intraabdominal antes de proceder a cirugía descompresiva; esta última se reserva para cuando las medidas médicas no son suficientes para controlar el cuadro.",
    },
    pearls: [
      "La presión de perfusión abdominal (presión arterial media menos presión intraabdominal) es un parámetro adicional útil para evaluar la perfusión de los órganos abdominales en el contexto de hipertensión intraabdominal.",
    ],
    referencias: [
      { guia: "Intra-abdominal Hypertension and the Abdominal Compartment Syndrome: Updated Consensus Definitions and Clinical Practice Guidelines from the World Society of the Abdominal Compartment Syndrome", anio: 2013, organizacion: "World Society of the Abdominal Compartment Syndrome" },
    ],
  },
  {
    id: "CRIT-0018",
    especialidad: "Medicina crítica",
    tema: "Manejo de fluidos en el paciente crítico",
    nivel: "Avanzado",
    tipo: "Tratamiento",
    enunciado:
      "Paciente en shock séptico, ya estabilizado hemodinámicamente tras la fase inicial de reanimación agresiva con líquidos, ahora con evidencia de sobrecarga de volumen (edema, empeoramiento de la oxigenación). ¿Cuál es el enfoque recomendado respecto al manejo de líquidos en esta fase posterior del shock?",
    opciones: {
      A: "Transición a una estrategia de manejo de fluidos más conservadora o incluso activamente negativa (buscando balance hídrico negativo mediante diuréticos si es necesario), una vez lograda la estabilización hemodinámica inicial, para evitar las consecuencias negativas de la sobrecarga de volumen acumulada",
      B: "Continuar la reanimación agresiva con líquidos de la misma forma que en la fase inicial, independientemente de los signos de sobrecarga de volumen",
      C: "El balance hídrico acumulado no tiene ninguna relación con los desenlaces clínicos en el paciente crítico",
      D: "Los diuréticos están completamente contraindicados en todo paciente que haya cursado con shock séptico, incluso después de la estabilización",
      E: "No existe ninguna diferencia en el enfoque de manejo de fluidos entre la fase de reanimación inicial y las fases posteriores de la enfermedad crítica",
    },
    respuestaCorrecta: "A",
    explicacion:
      "Una vez lograda la estabilización hemodinámica inicial en el shock séptico, la evidencia respalda la transición hacia una estrategia de manejo de fluidos más conservadora, evitando la administración innecesaria de líquidos adicionales y, cuando hay evidencia de sobrecarga de volumen, considerando activamente lograr un balance hídrico negativo (por ejemplo, mediante diuréticos), ya que el balance de líquidos acumulado excesivamente positivo se ha asociado a peores desenlaces, incluyendo mayor duración de la ventilación mecánica y mortalidad.",
    justificacionDistractores: {
      B: "Continuar la reanimación agresiva de la misma forma que en la fase inicial, ignorando los signos de sobrecarga de volumen ya presentes, contradice la evidencia que respalda una transición hacia manejo más conservador en esta fase posterior.",
      C: "El balance hídrico acumulado excesivamente positivo sí se ha asociado consistentemente a peores desenlaces clínicos en el paciente crítico, incluyendo mayor mortalidad y morbilidad respiratoria.",
      D: "Los diuréticos no están contraindicados de forma absoluta tras la estabilización hemodinámica del shock séptico; de hecho, pueden ser una herramienta útil para manejar la sobrecarga de volumen en esta fase posterior, cuando el paciente ya no está en shock activo.",
      E: "El enfoque de manejo de fluidos sí difiere significativamente entre las fases: reanimación inicial agresiva orientada a restaurar la perfusión, seguida de una fase posterior más conservadora orientada a evitar y corregir la sobrecarga de volumen acumulada.",
    },
    pearls: [
      "El concepto de las 'cuatro fases' del manejo de fluidos en el paciente crítico (rescate, optimización, estabilización, y desescalada/evacuación) ayuda a conceptualizar cómo debe evolucionar la estrategia de fluidos a lo largo del curso de la enfermedad crítica, en lugar de aplicar un enfoque único y estático.",
    ],
    referencias: [
      { guia: "Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock", anio: 2021, organizacion: "SCCM/ESICM" },
    ],
  },
  {
    id: "CRIT-0019",
    especialidad: "Medicina crítica",
    tema: "Shock cardiogénico refractario",
    nivel: "Avanzado",
    tipo: "Tratamiento",
    enunciado:
      "Paciente en shock cardiogénico severo pese a soporte con inotrópicos y vasopresores a dosis crecientes, con deterioro progresivo de la perfusión de órganos. ¿Qué opción de soporte adicional debe considerarse en este escenario refractario, en un centro con la capacidad apropiada?",
    opciones: {
      A: "Soporte circulatorio mecánico (como oxigenación por membrana extracorpórea venoarterial, ECMO-VA, o un dispositivo de asistencia ventricular de corta duración), que puede proporcionar soporte hemodinámico temporal mientras se define la causa subyacente y la posibilidad de recuperación o terapias definitivas",
      B: "Aumentar indefinidamente las dosis de inotrópicos y vasopresores sin límite, sin considerar opciones de soporte mecánico",
      C: "El soporte circulatorio mecánico no tiene ningún rol en el manejo del shock cardiogénico refractario",
      D: "Suspender todo el soporte hemodinámico y iniciar cuidados exclusivamente paliativos en todo paciente con shock cardiogénico refractario a inotrópicos, sin excepción",
      E: "La única opción en shock cardiogénico refractario es el trasplante cardiaco inmediato, sin considerar medidas puente",
    },
    respuestaCorrecta: "A",
    explicacion:
      "En el shock cardiogénico refractario al soporte farmacológico con inotrópicos y vasopresores, debe considerarse el soporte circulatorio mecánico (ECMO venoarterial, o dispositivos de asistencia ventricular de corta duración), que puede estabilizar hemodinámicamente al paciente como 'puente' — ya sea hacia la recuperación de la función cardiaca, hacia una terapia definitiva (como revascularización, dispositivo de asistencia ventricular de larga duración, o trasplante), o para permitir tiempo adicional para definir el pronóstico y las opciones terapéuticas.",
    justificacionDistractores: {
      B: "Aumentar las dosis de inotrópicos y vasopresores sin límite, sin considerar soporte mecánico, expone al paciente a efectos adversos crecientes (arritmias, isquemia, mayor demanda miocárdica de oxígeno) sin abordar la causa fundamental de la falla de bomba.",
      C: "El soporte circulatorio mecánico tiene un rol establecido y cada vez más utilizado específicamente en el shock cardiogénico refractario a manejo farmacológico, como puente a recuperación, decisión, o terapia definitiva.",
      D: "Pasar directamente a cuidados exclusivamente paliativos sin considerar opciones de soporte mecánico disponibles no es la conducta apropiada en todos los casos; la decisión debe individualizarse según el pronóstico, las comorbilidades, y las preferencias del paciente, no aplicarse de forma automática.",
      E: "El trasplante cardiaco inmediato no es una opción disponible de forma urgente en la mayoría de los escenarios agudos; el soporte mecánico temporal sirve precisamente como puente mientras se evalúan y organizan opciones terapéuticas definitivas, incluyendo potencialmente el trasplante en candidatos apropiados.",
    },
    pearls: [
      "La clasificación SCAI de shock cardiogénico (estadios A a E) es una herramienta útil para estratificar la severidad y guiar la escalada de las intervenciones terapéuticas, incluyendo la consideración oportuna de soporte circulatorio mecánico antes de que el paciente progrese a estadios de mayor deterioro.",
    ],
    referencias: [
      { guia: "2023 ESC Guidelines for the management of acute coronary syndromes", anio: 2023, organizacion: "ESC" },
    ],
  },
  {
    id: "CRIT-0020",
    especialidad: "Medicina crítica",
    tema: "Disfunción orgánica múltiple",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente crítico con compromiso simultáneo de la función respiratoria (requiere ventilación mecánica), renal (creatinina en ascenso con oliguria), y hematológica (trombocitopenia progresiva), en el contexto de una infección severa. ¿Qué herramienta se utiliza habitualmente para cuantificar objetivamente el grado de disfunción orgánica en este contexto, y cuál es su utilidad principal?",
    opciones: {
      A: "El score SOFA (Sequential Organ Failure Assessment), que cuantifica el grado de disfunción en múltiples sistemas orgánicos (respiratorio, cardiovascular, hepático, coagulación, renal, neurológico) mediante una puntuación objetiva, útil tanto para el seguimiento evolutivo del paciente como parte de los criterios de definición de sepsis",
      B: "El score de Glasgow es la única herramienta relevante para evaluar disfunción orgánica múltiple, sin considerar otros sistemas más allá del neurológico",
      C: "No existe ninguna herramienta estandarizada para cuantificar la disfunción orgánica múltiple en el paciente crítico",
      D: "El diagnóstico de disfunción orgánica múltiple se basa exclusivamente en la impresión clínica subjetiva, sin ningún componente objetivo o cuantificable",
      E: "El score SOFA solo evalúa la función respiratoria, sin considerar otros sistemas orgánicos",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El score SOFA es la herramienta estandarizada más utilizada para cuantificar objetivamente el grado de disfunción en múltiples sistemas orgánicos (respiratorio, cardiovascular, hepático, coagulación, renal, y neurológico), asignando una puntuación a cada sistema según parámetros específicos. Es útil tanto para el seguimiento evolutivo de la severidad del paciente crítico a lo largo del tiempo como componente de los criterios actuales de definición de sepsis (que incorporan un cambio agudo en el SOFA asociado a la infección).",
    justificacionDistractores: {
      B: "El score de Glasgow evalúa específicamente el nivel de conciencia (componente neurológico), pero no cuantifica la disfunción de otros sistemas orgánicos como el respiratorio, renal, hepático o hematológico, que sí están incluidos en el SOFA.",
      C: "El score SOFA es precisamente una herramienta estandarizada y ampliamente validada para este propósito, contrario a la afirmación de que no existe ninguna herramienta de este tipo.",
      D: "El SOFA proporciona un componente objetivo y cuantificable (basado en parámetros de laboratorio y clínicos específicos para cada sistema) que complementa, en lugar de basarse únicamente, en la impresión clínica subjetiva.",
      E: "El SOFA evalúa múltiples sistemas orgánicos de forma integral (respiratorio, cardiovascular, hepático, coagulación, renal, neurológico), no se limita únicamente a la función respiratoria.",
    },
    pearls: [
      "Un cambio agudo en el SOFA de al menos 2 puntos, asociado a una infección, es uno de los criterios utilizados en la definición actual (Sepsis-3) para diagnosticar sepsis, diferenciándola de una infección no complicada.",
    ],
    referencias: [
      { guia: "The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3)", anio: 2016, organizacion: "SCCM/ESICM" },
    ],
  },
];

MedIntBankLoader.registrarLote(PREGUNTAS_MEDICINA_CRITICA);
