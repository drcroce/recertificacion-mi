/**
 * data/questions/medicina-preventiva.js
 * Referencias: ACIP (calendario de vacunación adultos, actualizado
 * anualmente), ACC/AHA 2018 (calculadora de riesgo cardiovascular
 * ASCVD).
  * Revisión de contenido: diciembre de 2026.
 */

const PREGUNTAS_MEDICINA_PREVENTIVA = [
  {
    id: "PREV-0001",
    especialidad: "Medicina preventiva",
    tema: "Inmunización en adultos",
    nivel: "Básico",
    tipo: "Prevención",
    enunciado: "Paciente de 68 años, sin inmunocompromiso, se presenta para actualización de su esquema de vacunación. Según las recomendaciones actuales, ¿qué vacunas deben considerarse prioritariamente en este grupo etario, más allá de la influenza anual?",
    opciones: {
      A: "Solo neumocócica polisacárida, repetida cada 5 años",
      B: "Neumocócica conjugada, zóster recombinante y refuerzo de Td/Tdap",
      C: "Zóster viva atenuada y neumocócica cada año",
      D: "Hepatitis A, meningocócica y fiebre amarilla",
      E: "Solo COVID-19 y Tdap",
    },
    respuestaCorrecta: "B",
    explicacion: "En adultos mayores de 65 años, las recomendaciones de inmunización incluyen la vacuna neumocócica (según el esquema vigente de las vacunas conjugadas/polisacáridas disponibles), la vacuna recombinante contra el herpes zóster (recomendada en este grupo etario dado el aumento de riesgo e incidencia de zóster con la edad), el refuerzo de Tdap/Td según el esquema decenal, además de la vacuna de influenza anual.",
    justificacionDistractores: {
      A: "Las conjugadas de 20 o 21 serotipos bastan con una dosis. La polisacárida sola ya no es el esquema preferido.",
      C: "La vacuna viva fue reemplazada por la recombinante, y la neumocócica no es anual.",
      D: "Se indican por viaje, exposición o enfermedad de base, no por edad.",
      E: "Omite dos vacunas prioritarias a esta edad.",
    },
    pearls: [
      "La vacuna recombinante contra el herpes zóster ha reemplazado a la vacuna viva atenuada previa por su mayor eficacia, y se recomienda incluso en personas que ya recibieron la vacuna anterior o que tuvieron un episodio previo de zóster.",
      "Desde octubre de 2024, ACIP amplió la recomendación de la vacuna conjugada neumocócica a todos los adultos ≥50 años sin vacunación previa (antes el umbral general era 65 años), por lo que conviene revisar el estado vacunal desde esa edad, no solo a partir de los 65.",
      "Virus respiratorio sincitial: una dosis para todos desde los 75 años, y desde los 50 si hay riesgo elevado (enfermedad cardiaca o pulmonar crónica, diabetes con complicaciones, inmunosupresión). A los 68 años depende de sus comorbilidades.",
      "El calendario citado es el de Estados Unidos. En Ecuador, verifique qué vacunas ofrece el esquema del Ministerio de Salud Pública para adultos mayores.",
    ],
    referencias: [
      {
        guia: "Recommended Adult Immunization Schedule, United States, 2025 (addendum del 2 de julio de 2025)",
        organizacion: "CDC",
        anio: 2025,
        comentario: "Es el calendario que el CDC mantenía publicado en diciembre de 2026.",
      },
    ],
  },
  {
    id: "PREV-0002",
    especialidad: "Medicina preventiva",
    tema: "Riesgo cardiovascular",
    nivel: "Intermedio",
    tipo: "Prevención",
    enunciado: "Paciente de 55 años sin enfermedad cardiovascular, con LDL de 140 mg/dL. Según la guía ACC/AHA 2026, ¿qué herramienta debe usarse para estimar su riesgo a 10 años y decidir sobre la estatina?",
    opciones: {
      A: "Las ecuaciones PREVENT",
      B: "Las Pooled Cohort Equations de 2013",
      C: "La escala de Framingham de 1998",
      D: "El CHA2DS2-VA",
      E: "El cociente colesterol total/HDL",
    },
    respuestaCorrecta: "A",
    explicacion: "La guía ACC/AHA de dislipidemia de 2026 recomienda las ecuaciones PREVENT entre los 30 y los 79 años en lugar de las Pooled Cohort Equations de 2013. PREVENT elimina la raza, añade la función renal y permite estimar el riesgo a 10 y a 30 años. Las categorías cambian porque las cifras son más bajas: bajo <3%, limítrofe 3 a <5%, intermedio 5 a <10% y alto ≥10%. La estatina se recomienda desde el riesgo intermedio, y es razonable en el limítrofe tras conversarlo con el paciente.",
    justificacionDistractores: {
      B: "Sobrestiman el riesgo en poblaciones actuales y usan la raza como variable. La guía de 2026 las sustituyó por PREVENT.",
      C: "Solo predice enfermedad coronaria y se desarrolló en una población poco diversa.",
      D: "Estima riesgo de ictus en fibrilación auricular.",
      E: "Es un marcador aislado y no integra los demás factores.",
    },
    pearls: [
      "El umbral de 7.5% pertenece a las ecuaciones antiguas. Con PREVENT, el riesgo intermedio empieza en 5%.",
      "Metas de LDL en prevención primaria (2026): <100 mg/dL en riesgo limítrofe o intermedio y <70 en riesgo alto.",
      "Mida la lipoproteína(a) una vez en la vida. Si hay duda, el calcio coronario ayuda a decidir.",
      "En Europa se usan SCORE2 y SCORE2-OP. Para América Latina, la OPS ofrece la calculadora HEARTS, basada en las tablas de la OMS.",
    ],
    referencias: [
      {
        guia: "2026 ACC/AHA/Multisociety Guideline on the Management of Dyslipidemia",
        organizacion: "ACC/AHA",
        anio: 2026,
        comentario: "DOI 10.1161/CIR.0000000000001423",
      },
    ],
  },
  {
    id: "PREV-0003",
    especialidad: "Medicina preventiva",
    tema: "Prevención con aspirina",
    nivel: "Intermedio",
    tipo: "Prevención",
    enunciado: "Paciente de 68 años sin enfermedad cardiovascular establecida, considerando iniciar aspirina en dosis baja como prevención primaria de eventos cardiovasculares. ¿Cuál es la recomendación actual respecto al uso rutinario de aspirina en prevención primaria en este grupo etario?",
    opciones: {
      A: "Iniciarla si el riesgo a 10 años es de 10% o más",
      B: "No iniciarla, porque el riesgo de sangrado supera al beneficio",
      C: "Iniciarla si además tiene diabetes",
      D: "Iniciarla junto con un inhibidor de bomba de protones",
      E: "Iniciarla en días alternos",
    },
    respuestaCorrecta: "B",
    explicacion: "Las recomendaciones actuales han limitado significativamente el uso rutinario de aspirina en prevención primaria, particularmente en adultos mayores de 60 años, donde el riesgo de sangrado (gastrointestinal, intracraneal) generalmente supera el beneficio cardiovascular neto. En adultos de 40-59 años con riesgo cardiovascular a 10 años de 10% o más, la decisión debe individualizarse mediante un proceso de decisión compartida, considerando el balance riesgo-beneficio específico del paciente.",
    justificacionDistractores: {
      A: "Ese criterio se aplica de forma individual entre los 40 y los 59 años.",
      C: "En ASCEND, la reducción de eventos se compensó con hemorragias mayores.",
      D: "Reduce el sangrado digestivo alto, pero no el intracraneal ni cambia la recomendación.",
      E: "No hay evidencia de que esa pauta sea más segura.",
    },
    pearls: [
      "El cambio en las recomendaciones sobre aspirina en prevención primaria refleja una reevaluación del balance riesgo-beneficio basada en ensayos clínicos más recientes que mostraron un beneficio cardiovascular menor al esperado, junto con un riesgo de sangrado no despreciable.",
      "Si ya la toma en prevención primaria, la USPSTF sugiere valorar suspenderla cerca de los 75 años. En prevención secundaria se mantiene.",
      "Sin confirmar en la fuente original: la edad de 75 años para suspender la aspirina. El resumen de la USPSTF no la menciona.",
    ],
    referencias: [
      {
        guia: "Aspirin Use to Prevent Cardiovascular Disease: US Preventive Services Task Force Recommendation Statement",
        anio: 2022,
        organizacion: "USPSTF",
      },
    ],
  },
  {
    id: "PREV-0004",
    especialidad: "Medicina preventiva",
    tema: "Tamizaje de osteoporosis",
    nivel: "Básico",
    tipo: "Prevención",
    enunciado: "Mujer de 66 años, sin fracturas previas, acude a consulta de rutina. ¿Está indicado el tamizaje de osteoporosis en esta paciente, y con qué método?",
    opciones: {
      A: "Sí; densitometría, por tener 65 años o más",
      B: "No está indicado ningún tamizaje de osteoporosis en mujeres antes de los 80 años",
      C: "El tamizaje de osteoporosis se realiza mediante radiografía simple de columna como método de elección",
      D: "El tamizaje solo está indicado si la paciente ya presenta una fractura por fragilidad, no antes",
      E: "La densitometría ósea no tiene ninguna utilidad clínica para evaluar el riesgo de fractura",
    },
    respuestaCorrecta: "A",
    explicacion: "Se recomienda el tamizaje de osteoporosis mediante densitometría ósea (DEXA) en todas las mujeres a partir de los 65 años, independientemente de la presencia de factores de riesgo adicionales, dado el aumento significativo de la prevalencia de osteoporosis y el riesgo de fractura en este grupo etario. En mujeres posmenopáusicas más jóvenes, el tamizaje se considera si existen factores de riesgo elevados específicos.",
    justificacionDistractores: {
      B: "El tamizaje está indicado a partir de los 65 años en mujeres de riesgo promedio, no se difiere hasta los 80 años; esperar tanto tiempo perdería la oportunidad de identificar y tratar la osteoporosis antes de que ocurran fracturas.",
      C: "La radiografía simple no es el método de tamizaje de elección para osteoporosis, ya que tiene sensibilidad limitada para detectar la pérdida de densidad ósea temprana; la densitometría ósea (DEXA) es el estudio recomendado.",
      D: "El objetivo del tamizaje es identificar la osteoporosis antes de que ocurra una fractura, permitiendo intervención preventiva; esperar a que ya haya ocurrido una fractura pierde el propósito preventivo del tamizaje.",
      E: "La densitometría ósea es precisamente la herramienta estándar y de mayor utilidad clínica para evaluar la densidad mineral ósea y estimar el riesgo de fractura futuro, siendo la base del tamizaje de osteoporosis.",
    },
    pearls: [
      "El resultado de la densitometría ósea se expresa como T-score (comparación con adultos jóvenes sanos); un T-score de -2.5 o menor define osteoporosis, mientras que valores entre -1.0 y -2.5 definen osteopenia.",
      "En hombres la evidencia es insuficiente para recomendar o desaconsejar el tamizaje (USPSTF 2025). En mujeres posmenopáusicas menores de 65 años se aplica primero una herramienta clínica de riesgo.",
    ],
    referencias: [
      {
        guia: "Screening for Osteoporosis to Prevent Fractures",
        anio: 2025,
        organizacion: "USPSTF",
      },
    ],
  },
  {
    id: "PREV-0005",
    especialidad: "Medicina preventiva",
    tema: "Tamizaje de diabetes tipo 2",
    nivel: "Básico",
    tipo: "Prevención",
    enunciado: "Paciente de 37 años con IMC de 27 kg/m², asintomático y sin otros factores de riesgo. ¿Está indicado el tamizaje de diabetes tipo 2 según la USPSTF?",
    opciones: {
      A: "Sí, por tener entre 35 y 70 años y sobrepeso",
      B: "No, debe esperar a los 40 años",
      C: "No, debe esperar a los 45 años",
      D: "No, solo si aparece poliuria o pérdida de peso",
      E: "Sí, pero solo con prueba de tolerancia oral a la glucosa",
    },
    respuestaCorrecta: "A",
    explicacion: "Desde 2021 la USPSTF recomienda el tamizaje de prediabetes y diabetes tipo 2 entre los 35 y los 70 años en personas con sobrepeso u obesidad. En 2015 el inicio era a los 40. Puede hacerse con glucemia en ayunas, HbA1c o prueba de tolerancia oral, y se repite cada 3 años si es normal.",
    justificacionDistractores: {
      B: "Ese era el umbral de 2015. En 2021 la USPSTF lo bajó a 35.",
      C: "Era el umbral general antiguo de la ADA, que también bajó a 35.",
      D: "El tamizaje se dirige a personas asintomáticas.",
      E: "También son válidas la glucemia en ayunas y la HbA1c.",
    },
    pearls: [
      "La ADA tamiza a todos desde los 35 años, con o sin sobrepeso, y antes si hay IMC ≥25 (≥23 en ascendencia asiática) con un factor de riesgo: familiar de primer grado, hipertensión, dislipidemia, ovario poliquístico o sedentarismo.",
      "Quien tuvo diabetes gestacional se controla cada 1 a 3 años durante toda la vida.",
    ],
    referencias: [
      {
        guia: "Screening for Prediabetes and Type 2 Diabetes",
        anio: 2021,
        organizacion: "USPSTF",
      },
    ],
  },
  {
    id: "PREV-0006",
    especialidad: "Medicina preventiva",
    tema: "Tamizaje de depresión",
    nivel: "Básico",
    tipo: "Prevención",
    enunciado: "Paciente adulto acude a consulta de atención primaria de rutina, sin síntomas depresivos evidentes reportados espontáneamente. ¿Cuál es la recomendación actual respecto al tamizaje de depresión en la población adulta general?",
    opciones: {
      A: "Tamizar a todos los adultos, si hay medios para confirmar, tratar y seguir",
      B: "El tamizaje de depresión no está recomendado en la población adulta general de atención primaria",
      C: "El tamizaje de depresión solo debe realizarse si el paciente reporta espontáneamente síntomas del estado de ánimo",
      D: "El tamizaje de depresión está contraindicado en mujeres embarazadas por el riesgo de generar ansiedad innecesaria",
      E: "No existen herramientas validadas y prácticas para el tamizaje de depresión en el entorno de atención primaria",
    },
    respuestaCorrecta: "A",
    explicacion: "Se recomienda el tamizaje de depresión en la población adulta general, incluyendo mujeres embarazadas y en el período posparto, como parte de la atención preventiva de rutina, siempre que existan sistemas adecuados implementados para garantizar el diagnóstico preciso tras un tamizaje positivo, así como el tratamiento efectivo y el seguimiento apropiado, ya que el tamizaje sin estos sistemas de apoyo tiene beneficio limitado.",
    justificacionDistractores: {
      B: "El tamizaje de depresión sí está recomendado en la población adulta general de atención primaria como parte de la atención preventiva rutinaria, no se limita a pacientes que ya presentan síntomas evidentes.",
      C: "El propósito del tamizaje es precisamente identificar depresión en pacientes que podrían no reportar espontáneamente sus síntomas, ya sea por estigma, falta de reconocimiento de los síntomas, u otras razones; limitar el tamizaje solo a quienes reportan síntomas pierde ese objetivo preventivo.",
      D: "El tamizaje de depresión en mujeres embarazadas y en el posparto está específicamente recomendado, no contraindicado, dado el riesgo reconocido de depresión perinatal y sus consecuencias tanto para la madre como para el desarrollo del bebé si no se identifica y trata oportunamente.",
      E: "Existen herramientas de tamizaje validadas y prácticas para su uso en atención primaria, como el Cuestionario de Salud del Paciente (PHQ-9 o su versión abreviada PHQ-2), ampliamente utilizadas para este propósito.",
    },
    pearls: [
      "El PHQ-2 (dos preguntas iniciales sobre ánimo deprimido y anhedonia) es frecuentemente utilizado como herramienta de tamizaje rápido inicial; si es positivo, se complementa con el PHQ-9 completo para una evaluación más detallada de la severidad.",
    ],
    referencias: [
      {
        guia: "Screening for Depression and Suicide Risk in Adults",
        anio: 2023,
        organizacion: "USPSTF",
      },
    ],
  },
  {
    id: "PREV-0007",
    especialidad: "Medicina preventiva",
    tema: "Cesación tabáquica",
    nivel: "Básico",
    tipo: "Prevención",
    enunciado: "Paciente fumador activo expresa interés en dejar de fumar. ¿Cuál es el enfoque recomendado para maximizar las probabilidades de éxito en la cesación tabáquica?",
    opciones: {
      A: "Consejería conductual más vareniclina o reemplazo combinado de nicotina",
      B: "Consejería sola, y fármacos si recae",
      C: "Parche de nicotina solo, sin seguimiento",
      D: "Cigarrillo electrónico como primera opción",
      E: "Bupropión, también con antecedente de convulsiones",
    },
    respuestaCorrecta: "A",
    explicacion: "El enfoque recomendado para maximizar las probabilidades de éxito en la cesación tabáquica es la combinación de intervenciones conductuales (consejería, ya sea breve o más intensiva) junto con farmacoterapia aprobada (terapia de reemplazo de nicotina, bupropión, o vareniclina), ya que múltiples estudios han demostrado que esta combinación es más efectiva para lograr la cesación sostenida que cualquiera de los dos enfoques utilizados de forma aislada.",
    justificacionDistractores: {
      B: "Ofrecer ambos desde el inicio aumenta el éxito.",
      C: "El parche con chicle o pastilla es más eficaz que una sola forma, y el seguimiento mejora el resultado.",
      D: "No está aprobado como tratamiento por las agencias reguladoras, y la USPSTF considera insuficiente la evidencia.",
      E: "El bupropión está contraindicado en epilepsia y trastornos de la conducta alimentaria.",
    },
    pearls: [
      "La vareniclina y el bupropión, junto con la terapia de reemplazo de nicotina, son las opciones farmacológicas de primera línea aprobadas para la cesación tabáquica, cada una con perfiles de eficacia y efectos adversos ligeramente distintos que permiten individualizar la elección.",
      "EAGLES mostró que la vareniclina no aumenta los eventos psiquiátricos graves y es la monoterapia más eficaz. Puede iniciarse aunque el paciente no quiera dejarlo de inmediato.",
    ],
    referencias: [
      {
        guia: "Interventions for Tobacco Smoking Cessation in Adults, Including Pregnant Persons",
        anio: 2021,
        organizacion: "USPSTF",
      },
    ],
  },
  {
    id: "PREV-0008",
    especialidad: "Medicina preventiva",
    tema: "Tamizaje de aneurisma aórtico abdominal",
    nivel: "Básico",
    tipo: "Prevención",
    enunciado: "Varón de 68 años, exfumador, sin síntomas abdominales. ¿Está indicado el tamizaje de aneurisma aórtico abdominal en este paciente, y con qué método?",
    opciones: {
      A: "Sí; una ecografía abdominal única",
      B: "No está indicado ningún tamizaje de aneurisma aórtico abdominal en hombres bajo ninguna circunstancia",
      C: "El tamizaje debe repetirse anualmente de por vida en todos los hombres mayores de 65 años, independientemente de los hallazgos iniciales",
      D: "La tomografía computarizada con contraste es el método de tamizaje de primera línea recomendado para aneurisma aórtico abdominal",
      E: "El antecedente de tabaquismo no es relevante para determinar la indicación de tamizaje de aneurisma aórtico abdominal",
    },
    respuestaCorrecta: "A",
    explicacion: "Se recomienda el tamizaje único (una sola vez, no repetido de rutina si el resultado inicial es normal) mediante ecografía abdominal en hombres de 65 a 75 años que han fumado alguna vez en su vida, dado el riesgo significativamente aumentado de aneurisma aórtico abdominal en este grupo específico. Este paciente, con 68 años y antecedente de tabaquismo, cumple claramente los criterios para este tamizaje.",
    justificacionDistractores: {
      B: "El tamizaje sí está indicado específicamente en el subgrupo de hombres de 65-75 años con antecedente de tabaquismo, dado el riesgo elevado de aneurisma aórtico abdominal en este grupo particular.",
      C: "El tamizaje se recomienda como un evento único (una sola vez) en la población general de riesgo elevado, no como una repetición anual de por vida; si el resultado inicial es normal, generalmente no se requiere repetición rutinaria posterior.",
      D: "La ecografía abdominal (no la tomografía computarizada) es el método de tamizaje de primera línea recomendado, siendo no invasiva, sin radiación, de menor costo, y con adecuada sensibilidad para la detección de aneurisma aórtico abdominal.",
      E: "El antecedente de tabaquismo es precisamente uno de los factores de riesgo más importantes y determinantes para la indicación de tamizaje de aneurisma aórtico abdominal, siendo parte central de los criterios de selección de la población a tamizar.",
    },
    pearls: [
      "El tamizaje de aneurisma aórtico abdominal ha demostrado reducir la mortalidad relacionada específicamente con esta condición en la población de riesgo elevado (hombres fumadores de 65-75 años), siendo uno de los ejemplos más claros de tamizaje efectivo dirigido a un subgrupo de riesgo bien definido.",
    ],
    referencias: [
      {
        guia: "Screening for Abdominal Aortic Aneurysm",
        anio: 2019,
        organizacion: "USPSTF",
      },
    ],
  },
];

MedIntBankLoader.registrarLote(PREGUNTAS_MEDICINA_PREVENTIVA);
