/**
 * data/questions/medicina-preventiva.js
 * Referencias: ACIP (calendario de vacunación adultos, actualizado
 * anualmente), ACC/AHA 2018 (calculadora de riesgo cardiovascular
 * ASCVD).
 */

const PREGUNTAS_MEDICINA_PREVENTIVA = [
  {
    id: "PREV-0001",
    especialidad: "Medicina preventiva",
    tema: "Inmunización en adultos",
    nivel: "Básico",
    tipo: "Prevención",
    enunciado:
      "Paciente de 68 años, sin inmunocompromiso, se presenta para actualización de su esquema de vacunación. Según las recomendaciones actuales, ¿qué vacunas deben considerarse prioritariamente en este grupo etario, más allá de la influenza anual?",
    opciones: {
      A: "Ninguna vacuna adicional es necesaria después de los 65 años",
      B: "Vacuna neumocócica, vacuna contra el herpes zóster (recombinante), y refuerzo de Tdap/Td según el esquema, además de la influenza anual",
      C: "Solo la vacuna de la varicela, ya que las demás no aplican a partir de los 65 años",
      D: "La vacunación en adultos mayores debe suspenderse por el riesgo de eventos adversos relacionados con la edad",
      E: "Únicamente la vacuna contra el COVID-19, sin necesidad de otras vacunas en este grupo etario",
    },
    respuestaCorrecta: "B",
    explicacion:
      "En adultos mayores de 65 años, las recomendaciones de inmunización incluyen la vacuna neumocócica (según el esquema vigente de las vacunas conjugadas/polisacáridas disponibles), la vacuna recombinante contra el herpes zóster (recomendada en este grupo etario dado el aumento de riesgo e incidencia de zóster con la edad), el refuerzo de Tdap/Td según el esquema decenal, además de la vacuna de influenza anual.",
    justificacionDistractores: {
      A: "Los adultos mayores de 65 años tienen recomendaciones específicas de vacunación (neumocócica, zóster, entre otras) precisamente porque su riesgo de ciertas infecciones y sus complicaciones aumenta con la edad; no se suspende la vacunación a esa edad.",
      C: "La vacuna de varicela no es la prioridad en este grupo etario (se usa principalmente en la infancia o en adultos susceptibles específicos); la vacuna relevante relacionada en adultos mayores es la de herpes zóster, no la de varicela.",
      D: "La vacunación en adultos mayores no debe suspenderse por la edad; de hecho, este grupo se beneficia significativamente de la protección vacunal dado su mayor riesgo de complicaciones graves por enfermedades prevenibles.",
      E: "Aunque la vacunación contra COVID-19 es relevante, no es la única recomendada; el esquema de vacunación en adultos mayores incluye múltiples vacunas adicionales según el calendario vigente.",
    },
    pearls: [
      "La vacuna recombinante contra el herpes zóster ha reemplazado a la vacuna viva atenuada previa por su mayor eficacia, y se recomienda incluso en personas que ya recibieron la vacuna anterior o que tuvieron un episodio previo de zóster.",
      "Desde octubre de 2024, ACIP amplió la recomendación de la vacuna conjugada neumocócica a todos los adultos ≥50 años sin vacunación previa (antes el umbral general era 65 años), por lo que conviene revisar el estado vacunal desde esa edad, no solo a partir de los 65.",
    ],
    referencias: [
      { guia: "Recommended Adult Immunization Schedule", anio: 2026, organizacion: "ACIP/CDC" },
    ],
  },
  {
    id: "PREV-0002",
    especialidad: "Medicina preventiva",
    tema: "Riesgo cardiovascular",
    nivel: "Intermedio",
    tipo: "Prevención",
    enunciado:
      "Paciente de 55 años sin enfermedad cardiovascular establecida, con perfil lipídico y factores de riesgo conocidos. ¿Qué herramienta se recomienda utilizar para estimar el riesgo cardiovascular a 10 años y guiar la decisión de iniciar estatina en prevención primaria?",
    opciones: {
      A: "La calculadora de riesgo de enfermedad cardiovascular aterosclerótica (ASCVD), que integra edad, sexo, colesterol, presión arterial, tabaquismo y diabetes para estimar el riesgo a 10 años",
      B: "Únicamente el valor aislado de LDL, sin considerar otros factores de riesgo",
      C: "El índice de masa corporal como único parámetro relevante",
      D: "No existe ninguna herramienta validada para estimar el riesgo cardiovascular en prevención primaria",
      E: "La edad del paciente exclusivamente, sin otros factores",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La calculadora de riesgo de ASCVD (Pooled Cohort Equations, y sus versiones actualizadas), que integra edad, sexo, raza, colesterol total y HDL, presión arterial sistólica, tratamiento antihipertensivo, diabetes y tabaquismo, es la herramienta recomendada para estimar el riesgo cardiovascular a 10 años y guiar la decisión compartida sobre el inicio de estatinas en prevención primaria.",
    justificacionDistractores: {
      B: "El LDL aislado no captura el riesgo cardiovascular global del paciente; la decisión de tratamiento en prevención primaria se basa en el riesgo estimado global, no solo en un valor lipídico aislado.",
      C: "El IMC es un factor de riesgo relevante pero parcial; no sustituye a una calculadora de riesgo validada que integra múltiples variables cardiovasculares relevantes.",
      D: "Sí existen herramientas validadas específicamente diseñadas para este propósito, ampliamente utilizadas en la práctica clínica de prevención cardiovascular.",
      E: "La edad es solo uno de los componentes de las calculadoras de riesgo validadas; usarla de forma aislada ignora otros factores de riesgo modificables y no modificables relevantes.",
    },
    pearls: [
      "La decisión de iniciar estatina en prevención primaria no debe basarse únicamente en el resultado numérico de la calculadora; se recomienda un proceso de decisión compartida considerando también factores potenciadores de riesgo (historia familiar, marcadores inflamatorios, calcio coronario) en casos limítrofes.",
    ],
    referencias: [
      { guia: "2018 AHA/ACC/AACVPR/AAPA/ABC/ACPM/ADA/AGS/APhA/ASPC/NLA/PCNA Guideline on the Management of Blood Cholesterol", anio: 2018, organizacion: "ACC/AHA" },
    ],
  },
  {
    id: "PREV-0003",
    especialidad: "Medicina preventiva",
    tema: "Prevención con aspirina",
    nivel: "Intermedio",
    tipo: "Prevención",
    enunciado:
      "Paciente de 68 años sin enfermedad cardiovascular establecida, considerando iniciar aspirina en dosis baja como prevención primaria de eventos cardiovasculares. ¿Cuál es la recomendación actual respecto al uso rutinario de aspirina en prevención primaria en este grupo etario?",
    opciones: {
      A: "Se recomienda aspirina de forma rutinaria en todos los adultos mayores de 60 años sin excepción",
      B: "El uso rutinario de aspirina en prevención primaria en adultos mayores de 60 años generalmente no se recomienda, dado que el riesgo de sangrado tiende a superar el beneficio cardiovascular neto en este grupo etario; la decisión en personas de 40-59 años con riesgo elevado debe individualizarse",
      C: "La aspirina siempre debe iniciarse independientemente del riesgo de sangrado del paciente",
      D: "La aspirina en prevención primaria no tiene ningún riesgo asociado en ningún grupo etario",
      E: "La edad no es un factor relevante en la decisión de iniciar aspirina en prevención primaria",
    },
    respuestaCorrecta: "B",
    explicacion:
      "Las recomendaciones actuales han limitado significativamente el uso rutinario de aspirina en prevención primaria, particularmente en adultos mayores de 60 años, donde el riesgo de sangrado (gastrointestinal, intracraneal) generalmente supera el beneficio cardiovascular neto. En adultos de 40-59 años con riesgo cardiovascular a 10 años elevado, la decisión debe individualizarse mediante un proceso de decisión compartida, considerando el balance riesgo-beneficio específico del paciente.",
    justificacionDistractores: {
      A: "La recomendación de aspirina rutinaria para todos los adultos mayores de 60 años ha sido revisada; la evidencia actual muestra que el riesgo de sangrado supera el beneficio en la mayoría de los casos en este grupo etario.",
      C: "La decisión de iniciar aspirina siempre debe considerar el riesgo de sangrado individual del paciente (por ejemplo, antecedente de úlcera péptica, uso concomitante de anticoagulantes); no debe iniciarse de forma automática sin esa evaluación.",
      D: "La aspirina sí conlleva riesgos reales, particularmente de sangrado gastrointestinal e intracraneal, que deben sopesarse contra el beneficio cardiovascular esperado en cada paciente.",
      E: "La edad es un factor central en esta decisión: el riesgo de sangrado aumenta con la edad, mientras que el beneficio cardiovascular neto de la aspirina en prevención primaria disminuye relativamente, cambiando el balance riesgo-beneficio de forma importante en adultos mayores.",
    },
    pearls: [
      "El cambio en las recomendaciones sobre aspirina en prevención primaria refleja una reevaluación del balance riesgo-beneficio basada en ensayos clínicos más recientes que mostraron un beneficio cardiovascular menor al esperado, junto con un riesgo de sangrado no despreciable.",
    ],
    referencias: [
      { guia: "Aspirin Use to Prevent Cardiovascular Disease: US Preventive Services Task Force Recommendation Statement", anio: 2022, organizacion: "USPSTF" },
    ],
  },
  {
    id: "PREV-0004",
    especialidad: "Medicina preventiva",
    tema: "Tamizaje de osteoporosis",
    nivel: "Básico",
    tipo: "Prevención",
    enunciado:
      "Mujer de 66 años, sin fracturas previas, acude a consulta de rutina. ¿Está indicado el tamizaje de osteoporosis en esta paciente, y con qué método?",
    opciones: {
      A: "Sí; se recomienda tamizaje mediante densitometría ósea (DEXA) en todas las mujeres a partir de los 65 años, independientemente de la presencia de factores de riesgo adicionales",
      B: "No está indicado ningún tamizaje de osteoporosis en mujeres antes de los 80 años",
      C: "El tamizaje de osteoporosis se realiza mediante radiografía simple de columna como método de elección",
      D: "El tamizaje solo está indicado si la paciente ya presenta una fractura por fragilidad, no antes",
      E: "La densitometría ósea no tiene ninguna utilidad clínica para evaluar el riesgo de fractura",
    },
    respuestaCorrecta: "A",
    explicacion:
      "Se recomienda el tamizaje de osteoporosis mediante densitometría ósea (DEXA) en todas las mujeres a partir de los 65 años, independientemente de la presencia de factores de riesgo adicionales, dado el aumento significativo de la prevalencia de osteoporosis y el riesgo de fractura en este grupo etario. En mujeres posmenopáusicas más jóvenes, el tamizaje se considera si existen factores de riesgo elevados específicos.",
    justificacionDistractores: {
      B: "El tamizaje está indicado a partir de los 65 años en mujeres de riesgo promedio, no se difiere hasta los 80 años; esperar tanto tiempo perdería la oportunidad de identificar y tratar la osteoporosis antes de que ocurran fracturas.",
      C: "La radiografía simple no es el método de tamizaje de elección para osteoporosis, ya que tiene sensibilidad limitada para detectar la pérdida de densidad ósea temprana; la densitometría ósea (DEXA) es el estudio recomendado.",
      D: "El objetivo del tamizaje es identificar la osteoporosis antes de que ocurra una fractura, permitiendo intervención preventiva; esperar a que ya haya ocurrido una fractura pierde el propósito preventivo del tamizaje.",
      E: "La densitometría ósea es precisamente la herramienta estándar y de mayor utilidad clínica para evaluar la densidad mineral ósea y estimar el riesgo de fractura futuro, siendo la base del tamizaje de osteoporosis.",
    },
    pearls: [
      "El resultado de la densitometría ósea se expresa como T-score (comparación con adultos jóvenes sanos); un T-score de -2.5 o menor define osteoporosis, mientras que valores entre -1.0 y -2.5 definen osteopenia.",
    ],
    referencias: [
      { guia: "Screening for Osteoporosis to Prevent Fractures", anio: 2025, organizacion: "USPSTF" },
    ],
  },
  {
    id: "PREV-0005",
    especialidad: "Medicina preventiva",
    tema: "Tamizaje de diabetes tipo 2",
    nivel: "Básico",
    tipo: "Prevención",
    enunciado:
      "Paciente de 45 años con sobrepeso (IMC 27 kg/m²), asintomático, sin diagnóstico previo de diabetes. ¿Está indicado el tamizaje de diabetes tipo 2 en este paciente según las recomendaciones actuales?",
    opciones: {
      A: "Sí; se recomienda tamizaje para diabetes tipo 2 (como parte de la evaluación de riesgo cardiovascular) en adultos de 40 a 70 años con sobrepeso u obesidad, criterio que este paciente cumple claramente",
      B: "No está indicado ningún tamizaje de diabetes antes de los 60 años, independientemente del peso corporal",
      C: "El tamizaje de diabetes solo está indicado en pacientes con síntomas clásicos de hiperglucemia (poliuria, polidipsia)",
      D: "El único método válido de tamizaje para diabetes es la prueba de tolerancia oral a la glucosa de 2 horas, sin otras alternativas aceptadas",
      E: "El sobrepeso no es un factor relevante para determinar la necesidad de tamizaje de diabetes tipo 2",
    },
    respuestaCorrecta: "A",
    explicacion:
      "Se recomienda el tamizaje de diabetes tipo 2 (como parte de la evaluación de riesgo cardiovascular) en adultos de 40 a 70 años con sobrepeso u obesidad, criterio que este paciente de 45 años con IMC de 27 kg/m² cumple claramente. El tamizaje puede realizarse mediante glucemia en ayunas, hemoglobina glicosilada (HbA1c), o prueba de tolerancia oral a la glucosa, según la disponibilidad y preferencia clínica.",
    justificacionDistractores: {
      B: "El tamizaje está indicado a partir de los 40 años en adultos con sobrepeso u obesidad, no se difiere hasta los 60 años; el paciente descrito ya cumple los criterios de edad y peso para el tamizaje recomendado.",
      C: "El objetivo del tamizaje es precisamente detectar la diabetes en su fase asintomática temprana, antes de que se manifiesten síntomas clásicos de hiperglucemia significativa, permitiendo intervención más temprana.",
      D: "Existen múltiples métodos aceptados para el tamizaje de diabetes, incluyendo la glucemia en ayunas y la HbA1c, que son más prácticos y frecuentemente utilizados que la prueba de tolerancia oral a la glucosa de 2 horas, que también es válida pero no la única opción.",
      E: "El sobrepeso y la obesidad son precisamente factores de riesgo centrales que determinan la indicación de tamizaje de diabetes tipo 2 en el rango de edad especificado por las guías actuales.",
    },
    pearls: [
      "La ADA recomienda un umbral de inicio de tamizaje aún más temprano (35 años) en adultos con sobrepeso u obesidad, ligeramente más temprano que el umbral de 40 años recomendado por USPSTF, reflejando pequeñas diferencias entre las guías de distintas organizaciones.",
    ],
    referencias: [
      { guia: "Screening for Prediabetes and Type 2 Diabetes", anio: 2021, organizacion: "USPSTF" },
    ],
  },
  {
    id: "PREV-0006",
    especialidad: "Medicina preventiva",
    tema: "Tamizaje de depresión",
    nivel: "Básico",
    tipo: "Prevención",
    enunciado:
      "Paciente adulto acude a consulta de atención primaria de rutina, sin síntomas depresivos evidentes reportados espontáneamente. ¿Cuál es la recomendación actual respecto al tamizaje de depresión en la población adulta general?",
    opciones: {
      A: "Se recomienda el tamizaje de depresión en todos los adultos, incluyendo mujeres embarazadas y en el posparto, siempre que existan sistemas adecuados para garantizar el diagnóstico preciso, tratamiento efectivo, y seguimiento apropiado tras un tamizaje positivo",
      B: "El tamizaje de depresión no está recomendado en la población adulta general de atención primaria",
      C: "El tamizaje de depresión solo debe realizarse si el paciente reporta espontáneamente síntomas del estado de ánimo",
      D: "El tamizaje de depresión está contraindicado en mujeres embarazadas por el riesgo de generar ansiedad innecesaria",
      E: "No existen herramientas validadas y prácticas para el tamizaje de depresión en el entorno de atención primaria",
    },
    respuestaCorrecta: "A",
    explicacion:
      "Se recomienda el tamizaje de depresión en la población adulta general, incluyendo mujeres embarazadas y en el período posparto, como parte de la atención preventiva de rutina, siempre que existan sistemas adecuados implementados para garantizar el diagnóstico preciso tras un tamizaje positivo, así como el tratamiento efectivo y el seguimiento apropiado, ya que el tamizaje sin estos sistemas de apoyo tiene beneficio limitado.",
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
      { guia: "Screening for Depression and Suicide Risk in Adults", anio: 2023, organizacion: "USPSTF" },
    ],
  },
  {
    id: "PREV-0007",
    especialidad: "Medicina preventiva",
    tema: "Cesación tabáquica",
    nivel: "Básico",
    tipo: "Prevención",
    enunciado:
      "Paciente fumador activo expresa interés en dejar de fumar. ¿Cuál es el enfoque recomendado para maximizar las probabilidades de éxito en la cesación tabáquica?",
    opciones: {
      A: "Combinación de intervenciones conductuales (consejería) junto con farmacoterapia aprobada (como terapia de reemplazo de nicotina, bupropión, o vareniclina), ya que la combinación de ambos enfoques ha demostrado ser más efectiva que cualquiera de los dos por separado",
      B: "El consejo médico breve para dejar de fumar no tiene ningún impacto en las tasas de cesación tabáquica",
      C: "La farmacoterapia para cesación tabáquica debe evitarse siempre, confiando únicamente en la fuerza de voluntad del paciente",
      D: "Todos los pacientes fumadores deben recibir exactamente el mismo enfoque de tratamiento, sin individualización según sus preferencias o intentos previos",
      E: "La terapia de reemplazo de nicotina está contraindicada en todos los pacientes con antecedente de enfermedad cardiovascular",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El enfoque recomendado para maximizar las probabilidades de éxito en la cesación tabáquica es la combinación de intervenciones conductuales (consejería, ya sea breve o más intensiva) junto con farmacoterapia aprobada (terapia de reemplazo de nicotina, bupropión, o vareniclina), ya que múltiples estudios han demostrado que esta combinación es más efectiva para lograr la cesación sostenida que cualquiera de los dos enfoques utilizados de forma aislada.",
    justificacionDistractores: {
      B: "El consejo médico, incluso breve, ha demostrado tener un impacto positivo y medible en las tasas de cesación tabáquica, siendo una intervención de bajo costo y alto valor que debe ofrecerse sistemáticamente a todos los fumadores.",
      C: "La farmacoterapia tiene evidencia sólida de eficacia para mejorar las tasas de cesación tabáquica y debe ofrecerse como parte del enfoque recomendado, no evitarse sistemáticamente en favor de depender únicamente de la fuerza de voluntad.",
      D: "El enfoque debe individualizarse según las preferencias del paciente, los intentos previos de cesación y sus resultados, y las comorbilidades específicas, no aplicarse de forma idéntica y no personalizada a todos los pacientes.",
      E: "La terapia de reemplazo de nicotina generalmente se considera más segura que continuar fumando incluso en pacientes con enfermedad cardiovascular estable, ya que evita las miles de sustancias tóxicas adicionales del humo del tabaco; no está contraindicada de forma absoluta en todos estos pacientes, aunque se recomienda individualizar en casos de enfermedad cardiovascular inestable reciente.",
    },
    pearls: [
      "La vareniclina y el bupropión, junto con la terapia de reemplazo de nicotina, son las opciones farmacológicas de primera línea aprobadas para la cesación tabáquica, cada una con perfiles de eficacia y efectos adversos ligeramente distintos que permiten individualizar la elección.",
    ],
    referencias: [
      { guia: "Interventions for Tobacco Smoking Cessation in Adults, Including Pregnant Persons", anio: 2021, organizacion: "USPSTF" },
    ],
  },
  {
    id: "PREV-0008",
    especialidad: "Medicina preventiva",
    tema: "Tamizaje de aneurisma aórtico abdominal",
    nivel: "Básico",
    tipo: "Prevención",
    enunciado:
      "Varón de 68 años, exfumador, sin síntomas abdominales. ¿Está indicado el tamizaje de aneurisma aórtico abdominal en este paciente, y con qué método?",
    opciones: {
      A: "Sí; se recomienda tamizaje único (una sola vez) mediante ecografía abdominal en hombres de 65 a 75 años que han fumado alguna vez en su vida, criterio que este paciente cumple",
      B: "No está indicado ningún tamizaje de aneurisma aórtico abdominal en hombres bajo ninguna circunstancia",
      C: "El tamizaje debe repetirse anualmente de por vida en todos los hombres mayores de 65 años, independientemente de los hallazgos iniciales",
      D: "La tomografía computarizada con contraste es el método de tamizaje de primera línea recomendado para aneurisma aórtico abdominal",
      E: "El antecedente de tabaquismo no es relevante para determinar la indicación de tamizaje de aneurisma aórtico abdominal",
    },
    respuestaCorrecta: "A",
    explicacion:
      "Se recomienda el tamizaje único (una sola vez, no repetido de rutina si el resultado inicial es normal) mediante ecografía abdominal en hombres de 65 a 75 años que han fumado alguna vez en su vida, dado el riesgo significativamente aumentado de aneurisma aórtico abdominal en este grupo específico. Este paciente, con 68 años y antecedente de tabaquismo, cumple claramente los criterios para este tamizaje.",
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
      { guia: "Screening for Abdominal Aortic Aneurysm", anio: 2019, organizacion: "USPSTF" },
    ],
  },
];

MedIntBankLoader.registrarLote(PREGUNTAS_MEDICINA_PREVENTIVA);
