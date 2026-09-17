/**
 * data/questions/cardiologia.js
 * ------------------------------------------------------------------
 * Lote 1 de Cardiología — 15 preguntas.
 * Temas seleccionados por relevancia en exámenes de recertificación
 * internacionales (ABIM Internal Medicine, MRCP UK, boards europeos):
 * SCA, fibrilación auricular, insuficiencia cardiaca, HTA, dislipidemia,
 * síncope, valvulopatías, urgencias cardiovasculares y ECG básico —
 * los temas de mayor peso relativo en la mayoría de esos blueprints.
 *
 * Referencias verificadas como vigentes tras revisión de septiembre
 * 2026: ESC 2023 ACS, ESC 2024 AF, ESC 2026 IC (reemplaza al focused
 * update 2023 sobre la ESC 2021; elimina la categoría HFmrEF), ESC
 * 2024 HTA, ESC/EAS 2025 focused update de dislipidemia (sobre la
 * 2019), ESC 2019 TEP, ESC/EACTS 2025 valvulopatías (reemplaza a la
 * 2021), ESC 2018 síncope.
 *
 * Desde esta revisión, cada pregunta cita también la guía ACC/AHA
 * (o multisociedad americana) equivalente cuando existe, con un
 * comentario que indica si converge con la ESC o si hay una
 * diferencia real entre sociedades (p. ej. CHA2DS2-VA vs VASc en FA,
 * umbral diagnóstico de HTA, clase de recomendación de iSGLT2 en
 * HFpEF, score HCM Risk-SCD vs lista de factores de riesgo mayores,
 * o el nuevo esquema de 5 categorías del AHA/ACC 2026 para TEP).
 * Cuando no existe guía ACC/AHA dedicada al tema (pericarditis,
 * taponamiento, hiperpotasemia), se indica explícitamente.
 * ------------------------------------------------------------------
 */

const PREGUNTAS_CARDIOLOGIA = [
  {
    id: "CARD-0001",
    especialidad: "Cardiología",
    tema: "Síndrome coronario agudo",
    nivel: "Intermedio",
    tipo: "Urgencias",
    enunciado:
      "Hombre de 58 años acude a emergencia por dolor torácico opresivo de 40 minutos de evolución, irradiado a brazo izquierdo, con diaforesis. El ECG muestra elevación del segmento ST de 3 mm en derivaciones II, III y aVF. Los signos vitales son estables. ¿Cuál es la conducta más apropiada?",
    opciones: {
      A: "Iniciar fibrinólisis inmediatamente sin importar el tiempo hasta un centro con capacidad de PCI",
      B: "Trasladar para angioplastia primaria (PCI) lo antes posible, idealmente con contacto médico-balón menor a 120 minutos",
      C: "Solicitar troponina seriada cada 2 horas antes de decidir estrategia de reperfusión",
      D: "Iniciar manejo médico conservador con doble antiagregación y reevaluar en 24 horas",
      E: "Realizar ecocardiograma de estrés antes de definir estrategia de reperfusión",
    },
    respuestaCorrecta: "B",
    explicacion:
      "Se trata de un STEMI inferior. La guía ESC 2023 de SCA prioriza la angioplastia primaria (PCI) como estrategia de reperfusión de elección cuando puede realizarse dentro de los primeros 120 minutos desde el primer contacto médico. Si ese tiempo no puede cumplirse, la fibrinólisis es la alternativa. El diagnóstico de STEMI es clínico + electrocardiográfico y no requiere esperar troponina para actuar.",
    justificacionDistractores: {
      A: "La fibrinólisis es la alternativa solo cuando la PCI no puede realizarse dentro de la ventana de 120 minutos; no es la primera línea si hay un centro con capacidad de PCI accesible en tiempo adecuado.",
      C: "Esperar troponina seriada retrasa la reperfusión de forma inaceptable; el diagnóstico de STEMI se hace con clínica + ECG, no con troponina.",
      D: "El manejo conservador sin reperfusión aumenta significativamente la mortalidad y el tamaño del infarto en un STEMI confirmado.",
      E: "Cualquier estudio que retrase la reperfusión está contraindicado en la fase aguda de un STEMI.",
    },
    pearls: [
      "En STEMI, 'tiempo es músculo': cada minuto de retraso a la reperfusión aumenta el daño miocárdico irreversible.",
      "El objetivo de contacto médico-balón es menor a 120 minutos; si no es alcanzable, fibrinólisis dentro de los primeros 10 minutos del diagnóstico.",
    ],
    referencias: [
      { guia: "2023 ESC Guidelines for the management of acute coronary syndromes", anio: 2023, organizacion: "ESC", comentario: "PCI primaria si contacto médico-balón <120 min; si no, fibrinólisis. Guía europea vigente para SCA." },
      { guia: "2025 ACC/AHA/ACEP/NAEMSP/SCAI Guideline for the Management of Patients With Acute Coronary Syndromes", anio: 2025, organizacion: "ACC/AHA", comentario: "Mismo umbral de 120 min desde el primer contacto médico y meta puerta-balón ≤90 min. Ambas convergen; cualquiera sustenta esta conducta." },
    ],
  },
  {
    id: "CARD-0002",
    especialidad: "Cardiología",
    tema: "Síndrome coronario agudo sin elevación del ST",
    nivel: "Avanzado",
    tipo: "Tratamiento",
    enunciado:
      "Mujer de 67 años con antecedente de diabetes tipo 2 presenta dolor torácico en reposo, troponina de alta sensibilidad elevada con curva ascendente, y cambios dinámicos del ST en el ECG. Score GRACE calculado en 145 puntos (alto riesgo). ¿Cuál es el momento óptimo para realizar coronariografía invasiva?",
    opciones: {
      A: "Inmediata, dentro de las primeras 2 horas",
      B: "Temprana, dentro de las primeras 24 horas",
      C: "Electiva, puede diferirse más de 72 horas si el paciente está estable",
      D: "Solo si presenta nuevo episodio de dolor torácico durante la hospitalización",
      E: "No está indicada la coronariografía en pacientes diabéticos por riesgo de nefropatía por contraste",
    },
    respuestaCorrecta: "B",
    explicacion:
      "Según la guía ESC 2023 de SCA, los pacientes con NSTE-ACS de alto riesgo (GRACE >140, cambios dinámicos del ST, o troponina elevada con curva característica) deben ser llevados a estrategia invasiva temprana, dentro de las 24 horas. La estrategia inmediata (menos de 2 horas) se reserva para pacientes de muy alto riesgo (inestabilidad hemodinámica, arritmias que amenazan la vida, angina refractaria, complicaciones mecánicas).",
    justificacionDistractores: {
      A: "La estrategia inmediata (menos de 2 horas) se reserva para el subgrupo de muy alto riesgo, no para alto riesgo con GRACE 145 sin inestabilidad hemodinámica.",
      C: "Diferir la coronariografía más de 72 horas en un paciente de alto riesgo aumenta el riesgo de eventos isquémicos recurrentes; no es la conducta recomendada.",
      D: "Esperar a un nuevo evento antes de intervenir contradice el principio de estratificación de riesgo temprana que sustenta toda la guía de NSTE-ACS.",
      E: "El riesgo de nefropatía por contraste se maneja con hidratación y minimización del volumen de contraste, pero no es motivo para negar una coronariografía indicada; la diabetes no es contraindicación.",
    },
    pearls: [
      "El score GRACE es el más validado para estratificar riesgo y decidir el momento de la coronariografía en NSTE-ACS.",
      "Muy alto riesgo = invasiva inmediata (<2h); alto riesgo = invasiva temprana (<24h); riesgo intermedio = invasiva durante la hospitalización (<72h).",
    ],
    referencias: [
      { guia: "2023 ESC Guidelines for the management of acute coronary syndromes", anio: 2023, organizacion: "ESC", comentario: "Define invasiva inmediata (<2h), temprana (<24h) y electiva (<72h) según riesgo (GRACE)." },
      { guia: "2025 ACC/AHA/ACEP/NAEMSP/SCAI Guideline for the Management of Patients With Acute Coronary Syndromes", anio: 2025, organizacion: "ACC/AHA", comentario: "Documento único que cubre STEMI y SCASEST, con criterios de riesgo equivalentes para las mismas ventanas de tiempo. Convergen; cualquiera aplica igual en este caso." },
    ],
  },
  {
    id: "CARD-0003",
    especialidad: "Cardiología",
    tema: "Fibrilación auricular",
    nivel: "Intermedio",
    tipo: "Tratamiento",
    enunciado:
      "Varón de 72 años con fibrilación auricular no valvular diagnosticada hace 1 semana. Antecedentes: hipertensión arterial, diabetes tipo 2, insuficiencia cardiaca. ¿Cuál es la conducta más apropiada respecto a anticoagulación?",
    opciones: {
      A: "No anticoagular porque la FA tiene menos de 48 horas de evolución conocida",
      B: "Calcular el score CHA2DS2-VA y, dado su alto riesgo, iniciar anticoagulación oral, preferentemente con un anticoagulante oral directo",
      C: "Indicar solo aspirina como profilaxis de eventos tromboembólicos",
      D: "Diferir la anticoagulación hasta confirmar que la FA es persistente y no paroxística",
      E: "Anticoagular únicamente si se decide estrategia de control de ritmo",
    },
    respuestaCorrecta: "B",
    explicacion:
      "La guía ESC 2024 de fibrilación auricular introduce el score CHA2DS2-VA (que elimina el criterio de sexo femenino como factor de riesgo independiente) para guiar la decisión de anticoagulación. Este paciente tiene hipertensión, diabetes e insuficiencia cardiaca, lo que lo coloca en alto riesgo tromboembólico independientemente del patrón temporal de la FA (paroxística, persistente o permanente) o de si se opta por control de ritmo o de frecuencia.",
    justificacionDistractores: {
      A: "El riesgo de ictus en FA no depende de si el episodio dura más o menos de 48 horas; depende del perfil de riesgo del paciente (CHA2DS2-VA).",
      C: "La aspirina sola no es efectiva para prevención de ictus en FA y ya no se recomienda con este fin.",
      D: "La decisión de anticoagular no debe diferirse esperando clasificar el patrón temporal de la FA; el riesgo tromboembólico aplica independientemente del patrón.",
      E: "La anticoagulación se indica según el riesgo tromboembólico (CHA2DS2-VA), no según la estrategia de control de ritmo o frecuencia elegida.",
    },
    pearls: [
      "El AF-CARE es el marco central de la guía ESC 2024: Comorbilidades, Anticoagulación, Reducción de síntomas (ritmo/frecuencia), Evaluación continua.",
      "El score CHA2DS2-VA reemplaza al CHA2DS2-VASc, eliminando el punto por sexo femenino como factor de riesgo independiente.",
    ],
    referencias: [
      { guia: "2024 ESC Guidelines for the management of atrial fibrillation", anio: 2024, organizacion: "ESC/EACTS", comentario: "Usa CHA2DS2-VA, que elimina el punto por sexo femenino como factor de riesgo independiente." },
      { guia: "2023 ACC/AHA/ACCP/HRS Guideline for the Diagnosis and Management of Atrial Fibrillation", anio: 2023, organizacion: "ACC/AHA/ACCP/HRS", comentario: "Todavía usa CHA2DS2-VASc (conserva el punto por sexo femenino). Es una diferencia real entre sociedades; en este paciente varón el resultado final no cambia (alto riesgo con cualquiera de los dos scores), así que cualquiera sustenta anticoagular." },
    ],
  },
  {
    id: "CARD-0004",
    especialidad: "Cardiología",
    tema: "Fibrilación auricular",
    nivel: "Básico",
    tipo: "Tratamiento",
    enunciado:
      "Según el marco AF-CARE de la guía ESC 2024 para el manejo de la fibrilación auricular, ¿cuál es el primer componente que debe abordarse en todo paciente con FA, independientemente de su riesgo tromboembólico o síntomas?",
    opciones: {
      A: "Anticoagulación oral inmediata",
      B: "Manejo de comorbilidades y factores de riesgo",
      C: "Cardioversión eléctrica programada",
      D: "Ablación por catéter",
      E: "Control estricto de frecuencia cardiaca con betabloqueante",
    },
    respuestaCorrecta: "B",
    explicacion:
      "El marco AF-CARE (Comorbidities and risk factors, Avoid stroke, Reduce symptoms, Evaluation) coloca el manejo de comorbilidades y factores de riesgo como el componente inicial y central, ya que las terapias para la FA son más efectivas y las recurrencias menos probables cuando las condiciones asociadas (HTA, obesidad, apnea del sueño, alcohol, diabetes) están controladas.",
    justificacionDistractores: {
      A: "La anticoagulación (la 'A' de avoid stroke) es el segundo componente del marco, no el primero.",
      C: "La cardioversión es parte del control de ritmo (la 'R' de reduce symptoms), que se aborda después de comorbilidades y anticoagulación.",
      D: "La ablación también es parte del componente de reducción de síntomas, no el punto de partida del marco.",
      E: "El control de frecuencia es parte del componente 'R', posterior al manejo de comorbilidades en la secuencia del marco AF-CARE.",
    },
    pearls: [
      "AF-CARE: Comorbidities → Avoid stroke → Reduce symptoms → Evaluation. El orden refleja la evidencia de que tratar comorbilidades mejora el éxito de las terapias posteriores.",
    ],
    referencias: [
      { guia: "2024 ESC Guidelines for the management of atrial fibrillation", anio: 2024, organizacion: "ESC/EACTS", comentario: "El marco AF-CARE (Comorbidities, Avoid stroke, Reduce symptoms, Evaluation) es terminología propia de esta guía." },
      { guia: "2023 ACC/AHA/ACCP/HRS Guideline for the Diagnosis and Management of Atrial Fibrillation", anio: 2023, organizacion: "ACC/AHA/ACCP/HRS", comentario: "No usa el acrónimo AF-CARE, pero comparte el principio de fondo (tratar comorbilidades como base). Para esta pregunta específica se necesita conocer la guía ESC 2024, ya que el acrónimo y su orden son exclusivos de ella." },
    ],
  },
  {
    id: "CARD-0005",
    especialidad: "Cardiología",
    tema: "Insuficiencia cardiaca",
    nivel: "Avanzado",
    tipo: "Tratamiento",
    enunciado:
      "Paciente de 61 años con insuficiencia cardiaca y fracción de eyección del 30% (HFrEF), ya en tratamiento con un IECA y un betabloqueante a dosis óptimas, persiste sintomático (NYHA II). ¿Cuál es el paso más adecuado según las guías actuales?",
    opciones: {
      A: "Aumentar la dosis de IECA hasta el máximo tolerado antes de agregar cualquier otro fármaco",
      B: "Sustituir el IECA por un ARNI (sacubitril/valsartán) y agregar un antagonista del receptor de mineralocorticoides y un inhibidor de SGLT2, conformando la terapia cuádruple",
      C: "Agregar digoxina como siguiente paso en el tratamiento",
      D: "Indicar solo un diurético de asa y reevaluar en 3 meses sin modificar el resto del tratamiento",
      E: "Suspender el betabloqueante por riesgo de empeorar la función sistólica",
    },
    respuestaCorrecta: "B",
    explicacion:
      "El estándar actual de tratamiento para HFrEF es la terapia con los cuatro pilares fundamentales —ahora denominada 'terapia médica fundacional' (FMT) en la guía ESC 2026—: un ARNI (preferido sobre IECA cuando es posible) o IECA, un betabloqueante, un antagonista del receptor de mineralocorticoides (ARM) y un inhibidor de SGLT2 (dapagliflozina o empagliflozina), iniciados y titulados de forma temprana y en paralelo cuando sea posible, no de forma secuencial estricta.",
    justificacionDistractores: {
      A: "Esperar a maximizar un solo fármaco antes de iniciar los demás retrasa beneficios comprobados en mortalidad; la guía prioriza iniciar los cuatro pilares tempranamente.",
      C: "La digoxina puede considerarse en casos seleccionados (por ejemplo, con FA concomitante) pero no es el siguiente paso estándar antes de completar la terapia cuádruple.",
      D: "Los diuréticos tratan la congestión sintomática pero no modifican el pronóstico; no reemplazan a la terapia con impacto en mortalidad.",
      E: "El betabloqueante es uno de los cuatro pilares con beneficio comprobado en mortalidad en HFrEF y no debe suspenderse por estar sintomático NYHA II.",
    },
    pearls: [
      "Los cuatro pilares de HFrEF (ARNI/IECA, betabloqueante, ARM, iSGLT2) reducen mortalidad y hospitalizaciones; el objetivo es iniciarlos todos tempranamente, no de forma escalonada lenta.",
      "La guía ESC 2026 elimina la categoría HFmrEF: ahora HFrEF se define como FEVI <50% con síntomas/signos de IC, y estos cuatro pilares (FMT) aplican a todo ese grupo, incluyendo a los pacientes antes clasificados como HFmrEF (FEVI 41-49%).",
    ],
    referencias: [
      { guia: "2026 ESC Guidelines for the management of heart failure", anio: 2026, organizacion: "ESC", comentario: "Los cuatro pilares se denominan ahora FMT (terapia médica fundacional)." },
      { guia: "2022 AHA/ACC/HFSA Guideline for the Management of Heart Failure", anio: 2022, organizacion: "AHA/ACC/HFSA", comentario: "Recomienda los mismos cuatro pilares (ARNI/IECA, betabloqueante, ARM, iSGLT2), iniciados y titulados en paralelo. Ambas convergen totalmente en el manejo farmacológico de HFrEF." },
    ],
  },
  {
    id: "CARD-0006",
    especialidad: "Cardiología",
    tema: "Insuficiencia cardiaca con fracción de eyección preservada",
    nivel: "Intermedio",
    tipo: "Farmacología",
    enunciado:
      "Paciente de 74 años con insuficiencia cardiaca y fracción de eyección del 55% (HFpEF), sintomática pese a manejo diurético adecuado. ¿Qué clase de fármaco tiene ahora recomendación Clase I para reducir hospitalizaciones por IC o muerte cardiovascular en este grupo?",
    opciones: {
      A: "IECA",
      B: "Antagonista del receptor de mineralocorticoides como terapia de primera línea",
      C: "Inhibidor de SGLT2 (dapagliflozina o empagliflozina)",
      D: "Digoxina",
      E: "Nitratos de acción prolongada",
    },
    respuestaCorrecta: "C",
    explicacion:
      "Los inhibidores de SGLT2 (dapagliflozina y empagliflozina) tienen recomendación Clase I en HFpEF, basada en los ensayos DELIVER y EMPEROR-Preserved, que demostraron reducción significativa de hospitalizaciones por IC y muerte cardiovascular en este fenotipo. En la guía ESC 2026, junto con los ARM, conforman la 'terapia médica fundacional' (FMT) específica para HFpEF (recordar que la categoría HFmrEF fue eliminada: hoy solo se distingue HFrEF, FEVI <50%, de HFpEF, FEVI ≥50%).",
    justificacionDistractores: {
      A: "Los IECA no han demostrado el mismo nivel de beneficio en HFpEF que en HFrEF; no tienen la misma recomendación Clase I en este fenotipo.",
      B: "Los ARM sí cuentan con recomendación Clase I en la guía ESC 2026, pero para IC crónica independientemente de la FEVI (junto a los iSGLT2 forman la FMT de HFpEF), no como monoterapia de primera línea por sí sola antes que el resto del tratamiento.",
      D: "La digoxina no está indicada de rutina en HFpEF; su uso se limita a control de frecuencia en FA concomitante.",
      E: "Los nitratos de acción prolongada no han demostrado beneficio pronóstico en HFpEF y pueden incluso empeorar la capacidad funcional en algunos estudios.",
    },
    pearls: [
      "DELIVER (dapagliflozina) y EMPEROR-Preserved (empagliflozina) son los ensayos pivote que cambiaron el manejo de HFpEF: los iSGLT2 ahora son pilar en todo el espectro de fracción de eyección.",
      "La guía ESC 2026 asigna Clase I a los ARM en IC crónica independientemente de la FEVI: en HFpEF, la FMT queda conformada por iSGLT2 + ARM.",
    ],
    referencias: [
      { guia: "2026 ESC Guidelines for the management of heart failure", anio: 2026, organizacion: "ESC", comentario: "Da recomendación Clase I tanto a iSGLT2 como a ARM en HFpEF (conforman la FMT de este fenotipo)." },
      { guia: "2022 AHA/ACC/HFSA Guideline for the Management of Heart Failure", anio: 2022, organizacion: "AHA/ACC/HFSA", comentario: "Dio a los iSGLT2 recomendación Clase 2a (no Clase I) en HFpEF, un grado más débil que la ESC. Si el examen especifica 'según la guía ACC/AHA', la respuesta correcta sería Clase 2a, no Clase I; conviene verificar cuál sociedad pide el enunciado." },
    ],
  },
  {
    id: "CARD-0007",
    especialidad: "Cardiología",
    tema: "Hipertensión arterial",
    nivel: "Básico",
    tipo: "Tratamiento",
    enunciado:
      "Mujer de 50 años, sin comorbilidades, con presión arterial confirmada en consultorio de 148/92 mmHg en dos visitas separadas, sin daño de órgano blanco. ¿Cuál es la conducta inicial más apropiada?",
    opciones: {
      A: "Iniciar de inmediato triple terapia antihipertensiva combinada",
      B: "Confirmar el diagnóstico de hipertensión (PA ≥140/90 mmHg) e iniciar de forma conjunta cambios en el estilo de vida (reducción de sodio, ejercicio, peso) y farmacoterapia, dado que la guía actual recomienda ambas medidas desde el inicio en todo paciente con hipertensión confirmada, independientemente del riesgo",
      C: "No requiere ninguna intervención porque no tiene daño de órgano blanco",
      D: "Iniciar únicamente un diurético tiazídico sin recomendar cambios de estilo de vida",
      E: "Referir directamente a evaluación de hipertensión secundaria antes de cualquier tratamiento",
    },
    respuestaCorrecta: "B",
    explicacion:
      "Con una PA confirmada de 148/92 mmHg en dos visitas, la paciente cumple criterio de hipertensión (≥140/90 mmHg). La guía ESC 2024 de manejo de presión arterial elevada e hipertensión recomienda, para todo paciente con hipertensión ya confirmada, iniciar de manera conjunta e inmediata tanto las medidas de estilo de vida como la farmacoterapia (recomendación Clase I), independientemente de la edad o del riesgo cardiovascular global; ya no se plantea como norma un periodo de prueba solo con estilo de vida antes de fármaco en este escalón (esa secuencia de 3 meses de estilo de vida antes de decidir fármaco se reserva para las personas con 'PA elevada', 120-139/70-89 mmHg, con riesgo cardiovascular alto).",
    justificacionDistractores: {
      A: "La triple terapia inmediata está reservada para hipertensión grado 2-3 o muy alto riesgo; es excesiva como primer paso en esta paciente.",
      C: "Una presión de 148/92 mmHg confirmada ya cumple criterio diagnóstico de hipertensión y requiere intervención, incluso sin daño de órgano blanco documentado.",
      D: "Omitir las medidas de estilo de vida contradice el enfoque recomendado, que siempre las incluye como base del tratamiento junto con el fármaco, no en su lugar.",
      E: "La hipertensión secundaria se investiga ante hallazgos sugestivos (edad de inicio atípica, resistencia al tratamiento, hallazgos clínicos específicos), no de rutina en toda hipertensión sin esas características.",
    },
    pearls: [
      "La guía ESC 2024 introduce la categoría 'PA elevada' (120-139/70-89 mmHg) junto a la hipertensión (≥140/90 mmHg); solo en 'PA elevada' con alto riesgo se reserva un ensayo de 3 meses de estilo de vida antes de decidir sobre fármaco. En hipertensión ya confirmada, estilo de vida y fármaco se inician juntos desde el principio.",
      "La meta de PA sistólica en la mayoría de los pacientes tratados es ahora 120-129 mmHg (estrategia 'opt-out' para frágiles, ≥85 años, hipotensión ortostática sintomática o expectativa de vida limitada).",
    ],
    referencias: [
      { guia: "2024 ESC Guidelines for the management of elevated blood pressure and hypertension", anio: 2024, organizacion: "ESC", comentario: "Recomienda iniciar estilo de vida y fármaco juntos en hipertensión confirmada (≥140/90), independientemente del riesgo." },
      { guia: "2017 ACC/AHA/AAPA/ABC/ACPM/AGS/APhA/ASH/ASPC/NMA/PCNA Guideline for the Prevention, Detection, Evaluation, and Management of High Blood Pressure in Adults", anio: 2017, organizacion: "ACC/AHA", comentario: "Define hipertensión desde 130/80 mmHg; con 148/92 esta paciente ya es HTA Estadio 2 según este criterio, para lo cual el ACC/AHA recomienda iniciar de entrada 2 fármacos de clases distintas (terapia combinada), un enfoque aún más agresivo que el europeo. En Ecuador, donde el MSP suele alinearse con criterios ACC/AHA, esta guía es probablemente la más relevante para decidir cuántos fármacos iniciar." },
    ],
  },
  {
    id: "CARD-0008",
    especialidad: "Cardiología",
    tema: "Dislipidemia",
    nivel: "Intermedio",
    tipo: "Prevención",
    enunciado:
      "Varón de 55 años con antecedente de infarto de miocardio hace 6 meses, en tratamiento con atorvastatina 80 mg/día. LDL de control: 78 mg/dL. ¿Cuál es la meta de LDL recomendada para prevención secundaria en este paciente de muy alto riesgo cardiovascular?",
    opciones: {
      A: "LDL menor a 130 mg/dL",
      B: "LDL menor a 100 mg/dL",
      C: "LDL menor a 70 mg/dL, con reducción de al menos 50% respecto al valor basal",
      D: "LDL menor a 55 mg/dL, con reducción de al menos 50% respecto al valor basal",
      E: "No existe una meta específica de LDL en prevención secundaria; solo se recomienda continuar la estatina indefinidamente",
    },
    respuestaCorrecta: "D",
    explicacion:
      "En pacientes de muy alto riesgo cardiovascular (enfermedad aterosclerótica establecida, como un infarto previo), la meta recomendada de LDL es menor a 55 mg/dL, junto con una reducción de al menos el 50% respecto al valor basal. Con un LDL de control de 78 mg/dL, este paciente no ha alcanzado la meta y debe intensificarse el tratamiento (por ejemplo, agregando ezetimiba o un inhibidor de PCSK9).",
    justificacionDistractores: {
      A: "130 mg/dL corresponde a una meta muy poco exigente, propia de prevención primaria de bajo riesgo, no de prevención secundaria post-infarto.",
      B: "100 mg/dL era una meta de guías más antiguas para riesgo alto; las guías actuales exigen metas más estrictas para riesgo muy alto.",
      C: "70 mg/dL era la meta de guías previas para riesgo muy alto; la meta actual es más estricta (<55 mg/dL) tras la evidencia de los inhibidores de PCSK9 y ezetimiba.",
      E: "Sí existe una meta numérica específica y bien definida; no basta con 'continuar la estatina' sin verificar si se alcanzó el objetivo.",
    },
    pearls: [
      "La actualización focalizada 2025 de la guía ESC/EAS mantiene sin cambios estas metas de LDL por estrato de riesgo, pero ahora favorece la estrategia 'fire to target': iniciar terapia de combinación (estatina + ezetimiba ± inhibidor de PCSK9) de forma más temprana y agresiva en muy alto riesgo, en lugar del escalonamiento estrictamente secuencial de la versión 2019.",
    ],
    referencias: [
      { guia: "2025 Focused Update of the 2019 ESC/EAS Guidelines for the management of dyslipidaemias", anio: 2025, organizacion: "ESC/EAS", comentario: "Mantiene la meta de LDL <55 mg/dL en muy alto riesgo, con estrategia de combinación temprana ('fire to target')." },
      { guia: "2018 AHA/ACC/AACVPR/AAPA/ABC/ACPM/ADA/AGS/APhA/ASPC/NLA/PCNA Guideline on the Management of Blood Cholesterol", anio: 2018, organizacion: "ACC/AHA (multisociedad)", comentario: "No fija una meta numérica única, sino un umbral de acción: en muy alto riesgo, si el LDL persiste ≥70 mg/dL pese a estatina de alta intensidad, recomienda agregar ezetimiba y luego considerar un iPCSK9. En este caso (LDL 78 mg/dL) ambas guías llevan a la misma decisión: intensificar tratamiento." },
    ],
  },
  {
    id: "CARD-0009",
    especialidad: "Cardiología",
    tema: "Síncope",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Mujer de 45 años consulta por episodio único de síncope mientras permanecía de pie prolongadamente en un ambiente caluroso, precedido de náuseas y visión borrosa, con recuperación completa e inmediata. Exploración física y ECG normales. ¿Cuál es el diagnóstico más probable y la conducta inicial?",
    opciones: {
      A: "Síncope cardiogénico; hospitalizar para monitoreo telemétrico",
      B: "Síncope reflejo (vasovagal); educar sobre factores desencadenantes y medidas posturales, sin necesidad de estudios adicionales extensos",
      C: "Epilepsia; iniciar tratamiento anticonvulsivante empírico",
      D: "Síncope de origen ortostático por disautonomía; iniciar fludrocortisona de inmediato",
      E: "Requiere estudio electrofisiológico invasivo antes de cualquier otra conducta",
    },
    respuestaCorrecta: "B",
    explicacion:
      "El cuadro descrito (desencadenante situacional claro, pródromos autonómicos como náuseas y visión borrosa, recuperación completa e inmediata, ECG normal) es característico de síncope reflejo vasovagal, la causa más común de síncope. En pacientes de bajo riesgo con presentación típica, la guía ESC de síncope no recomienda estudios extensos adicionales; el manejo inicial es educativo y conductual.",
    justificacionDistractores: {
      A: "No hay datos de alarma cardiogénica (palpitaciones previas, síncope de esfuerzo, antecedentes cardiacos, ECG anormal) que justifiquen hospitalización para monitoreo.",
      C: "No hay elementos sugestivos de crisis epiléptica (no hay movimientos tónico-clónicos, mordedura de lengua, período postictal prolongado descritos); el cuadro es típico de síncope reflejo.",
      D: "No se describe hipotensión ortostática documentada ni patrón de disautonomía; el desencadenante situacional apunta a mecanismo vasovagal, no disautonómico primario.",
      E: "El estudio electrofisiológico invasivo se reserva para sospecha de causa arrítmica tras evaluación inicial no concluyente, no como primer paso en un cuadro de bajo riesgo típico.",
    },
    pearls: [
      "La estratificación de riesgo en síncope se basa en historia clínica, examen físico y ECG; la mayoría de los síncopes reflejos de bajo riesgo no requieren estudios avanzados.",
    ],
    referencias: [
      { guia: "2018 ESC Guidelines for the diagnosis and management of syncope", anio: 2018, organizacion: "ESC", comentario: "Clasifica este cuadro como síncope reflejo de bajo riesgo, sin necesidad de estudios extensos." },
      { guia: "2017 ACC/AHA/HRS Guideline for the Evaluation and Management of Patients With Syncope", anio: 2017, organizacion: "ACC/AHA/HRS", comentario: "Coincide en que el síncope vasovagal típico de bajo riesgo no requiere hospitalización ni estudios avanzados; el manejo es educativo. Ambas guías convergen." },
    ],
  },
  {
    id: "CARD-0010",
    especialidad: "Cardiología",
    tema: "Pericarditis aguda",
    nivel: "Básico",
    tipo: "Tratamiento",
    enunciado:
      "Varón de 32 años con dolor torácico pleurítico que mejora al inclinarse hacia adelante, roce pericárdico a la auscultación, y elevación difusa del ST cóncava en el ECG sin cambios recíprocos. Diagnóstico: pericarditis aguda idiopática. ¿Cuál es el tratamiento de primera línea?",
    opciones: {
      A: "Corticoides sistémicos en dosis alta como monoterapia inicial",
      B: "AINE a dosis altas (por ejemplo, ibuprofeno) más colchicina, con protección gástrica",
      C: "Anticoagulación empírica",
      D: "Pericardiocentesis inmediata independientemente del tamaño del derrame",
      E: "Antibióticos de amplio espectro empíricos",
    },
    respuestaCorrecta: "B",
    explicacion:
      "El tratamiento de primera línea de la pericarditis aguda idiopática es la combinación de un AINE a dosis antiinflamatoria (ibuprofeno o aspirina) más colchicina, que reduce tanto los síntomas como el riesgo de recurrencia. Los corticoides se reservan como segunda línea (contraindicación a AINE, enfermedad autoinmune, o pericarditis recurrente refractaria) porque se asocian a mayor tasa de recurrencia si se usan de entrada.",
    justificacionDistractores: {
      A: "Los corticoides como monoterapia de primera línea se asocian a mayor riesgo de recurrencia; se reservan para casos específicos, no como tratamiento inicial estándar.",
      C: "No hay indicación de anticoagulación en pericarditis aguda no complicada; de hecho, puede aumentar el riesgo de hemopericardio si coexistiera derrame significativo.",
      D: "La pericardiocentesis se reserva para taponamiento cardiaco o derrame significativo sintomático, no para pericarditis aguda no complicada sin derrame relevante.",
      E: "No hay elementos que sugieran etiología bacteriana purulenta; la mayoría de los casos son idiopáticos o virales y no requieren antibióticos empíricos.",
    },
    pearls: [
      "Colchicina + AINE reduce recurrencias de pericarditis de forma significativa comparado con AINE solo (evidencia de los ensayos COPE e ICAP).",
      "El dolor de la pericarditis clásicamente mejora al sentarse e inclinarse hacia adelante, y empeora en decúbito.",
    ],
    referencias: [
      { guia: "2015 ESC Guidelines for the diagnosis and management of pericardial diseases", anio: 2015, organizacion: "ESC", comentario: "AINE en dosis antiinflamatoria + colchicina como primera línea; sigue siendo la referencia internacional vigente para este tema." },
      { guia: "No existe una guía dedicada de enfermedades pericárdicas del ACC/AHA", anio: 2015, organizacion: "ACC/AHA (sin guía específica)", comentario: "El ACC/AHA no ha publicado una guía propia de pericarditis/derrame pericárdico; en la práctica clínica estadounidense y latinoamericana se remite a esta misma guía ESC 2015 como referencia internacional. No hay divergencia porque no existe alternativa americana que comparar." },
    ],
  },
  {
    id: "CARD-0011",
    especialidad: "Cardiología",
    tema: "Interpretación de ECG",
    nivel: "Intermedio",
    tipo: "Interpretación",
    enunciado:
      "En un ECG se observa alargamiento progresivo del intervalo PR en latidos sucesivos hasta que una onda P no es seguida de complejo QRS (fenómeno que luego se repite cíclicamente). ¿Qué tipo de bloqueo auriculoventricular corresponde a este patrón?",
    opciones: {
      A: "Bloqueo AV de primer grado",
      B: "Bloqueo AV de segundo grado Mobitz I (Wenckebach)",
      C: "Bloqueo AV de segundo grado Mobitz II",
      D: "Bloqueo AV de tercer grado (completo)",
      E: "Bloqueo de rama izquierda",
    },
    respuestaCorrecta: "B",
    explicacion:
      "El patrón descrito —alargamiento progresivo del PR hasta que una onda P se bloquea, con reinicio posterior del ciclo— es característico del bloqueo AV de segundo grado tipo Mobitz I (fenómeno de Wenckebach). Generalmente tiene un origen a nivel del nodo AV, buen pronóstico, y frecuentemente no requiere marcapasos salvo que sea sintomático.",
    justificacionDistractores: {
      A: "El bloqueo de primer grado muestra un PR prolongado pero constante, sin ondas P bloqueadas; aquí el PR se alarga progresivamente y hay una onda P no conducida.",
      C: "El Mobitz II se caracteriza por PR constante antes del bloqueo súbito (sin alargamiento progresivo), a diferencia del patrón descrito, y tiene peor pronóstico al originarse infra-nodal.",
      D: "En el bloqueo completo no hay ninguna relación entre las ondas P y los complejos QRS (disociación AV completa); aquí sí existe una relación cíclica y progresiva.",
      E: "El bloqueo de rama izquierda es un trastorno de la conducción intraventricular, no un bloqueo AV, y se manifiesta con ensanchamiento del QRS, no con cambios en el intervalo PR.",
    },
    pearls: [
      "Regla mnemotécnica: en Wenckebach 'el PR crece y crece hasta que un QRS se pierde'; en Mobitz II el PR es fijo hasta que, sin aviso, un QRS se pierde.",
    ],
    referencias: [
      { guia: "2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy", anio: 2021, organizacion: "ESC", comentario: "Clasifica el bloqueo AV Mobitz I (Wenckebach) como generalmente nodal y de buen pronóstico." },
      { guia: "2018 ACC/AHA/HRS Guideline on the Evaluation and Management of Patients With Bradycardia and Cardiac Conduction Delay", anio: 2018, organizacion: "ACC/AHA/HRS", comentario: "Usa la misma clasificación electrocardiográfica (Mobitz I/Wenckebach vs Mobitz II) y coincide en el pronóstico relativamente benigno del Mobitz I nodal. Convergen completamente." },
    ],
  },
  {
    id: "CARD-0012",
    especialidad: "Cardiología",
    tema: "Interpretación de ECG",
    nivel: "Intermedio",
    tipo: "Interpretación",
    enunciado:
      "Paciente con insuficiencia renal crónica en hemodiálisis presenta en el ECG ondas T picudas y simétricas, ensanchamiento del complejo QRS y aplanamiento de la onda P. El potasio sérico reportado es de 7.2 mEq/L. ¿Cuál es el manejo inicial más urgente?",
    opciones: {
      A: "Iniciar resina de intercambio catiónico (poliestireno sulfonato de sodio) como primera medida",
      B: "Administrar gluconato de calcio intravenoso para estabilizar la membrana miocárdica, seguido de medidas para redistribuir e eliminar el potasio",
      C: "Programar hemodiálisis electiva en las próximas 24 horas sin medidas inmediatas",
      D: "Administrar potasio oral adicional para evaluar la respuesta cardiaca",
      E: "Iniciar únicamente furosemida intravenosa como única medida",
    },
    respuestaCorrecta: "B",
    explicacion:
      "Ante hiperkalemia severa con cambios electrocardiográficos (ondas T picudas, QRS ancho, aplanamiento de P), existe riesgo inminente de arritmias letales. La primera medida es el gluconato de calcio intravenoso, que no reduce el potasio sérico pero estabiliza la membrana miocárdica de inmediato, protegiendo contra la progresión a arritmias malignas mientras se instauran medidas para redistribuir (insulina + glucosa, beta-agonistas) y eliminar el potasio (diálisis en este caso, dado que el paciente ya es dializado).",
    justificacionDistractores: {
      A: "Las resinas de intercambio catiónico actúan lentamente (horas) y no son la medida inicial ante cambios electrocardiográficos que indican riesgo arrítmico inminente.",
      C: "Diferir la diálisis 24 horas sin medidas inmediatas de estabilización de membrana es peligroso dado el riesgo de arritmia letal con estos hallazgos electrocardiográficos.",
      D: "Administrar más potasio empeoraría directamente una emergencia potencialmente letal; es la conducta opuesta a la indicada.",
      E: "La furosemida puede ayudar a eliminar potasio en pacientes con función renal residual, pero no sustituye la estabilización de membrana urgente ni es suficiente como única medida en hiperkalemia severa con cambios en el ECG.",
    },
    pearls: [
      "El gluconato de calcio IV actúa en minutos pero su efecto dura solo 30-60 minutos: siempre debe seguirse de medidas para bajar el potasio real (insulina-glucosa, salbutamol, diálisis).",
    ],
    referencias: [
      { guia: "UK Kidney Association Clinical Practice Guideline: Treatment of Acute Hyperkalaemia in Adults", anio: 2023, organizacion: "UK Kidney Association", comentario: "Guía específica de hiperpotasemia aguda, de referencia internacional en nefrología." },
      { guia: "No existe una guía ACC/AHA dedicada a hiperpotasemia", anio: 2023, organizacion: "ACC/AHA (sin guía específica)", comentario: "El manejo de hiperpotasemia es liderado por sociedades de nefrología, no por ACC/AHA. Los mismos principios de estabilización de membrana con calcio se recogen en los protocolos de reanimación cardiopulmonar (ACLS) de la AHA, que coinciden con esta conducta." },
    ],
  },
  {
    id: "CARD-0013",
    especialidad: "Cardiología",
    tema: "Valvulopatías",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente de 78 años con disnea de esfuerzo progresiva y episodios de presíncope. Al examen: soplo sistólico eyectivo rudo en foco aórtico irradiado a carótidas, con pulso parvus et tardus. El ecocardiograma muestra área valvular aórtica de 0.8 cm² y gradiente medio de 48 mmHg, con fracción de eyección conservada. ¿Cuál es la conducta más apropiada?",
    opciones: {
      A: "Manejo médico conservador exclusivo, dado que la fracción de eyección está conservada",
      B: "Referir para reemplazo valvular aórtico (quirúrgico o transcatéter, según evaluación del equipo cardiológico), dado que se trata de estenosis aórtica severa sintomática",
      C: "Indicar únicamente vasodilatadores para mejorar el gasto cardiaco",
      D: "Repetir ecocardiograma en 2 años sin intervención, ya que la FEVI está preservada",
      E: "Iniciar betabloqueante a dosis altas como tratamiento definitivo",
    },
    respuestaCorrecta: "B",
    explicacion:
      "El paciente presenta estenosis aórtica severa (área <1.0 cm², gradiente medio >40 mmHg) sintomática (disnea, presíncope). En estenosis aórtica severa sintomática, la intervención (reemplazo valvular quirúrgico o transcatéter, TAVI) está indicada independientemente de la fracción de eyección, ya que el manejo médico no modifica la historia natural, que sin intervención tiene mal pronóstico una vez aparecen los síntomas.",
    justificacionDistractores: {
      A: "El manejo médico exclusivo no cambia la historia natural de la estenosis aórtica severa sintomática; la FEVI conservada no es motivo para diferir la intervención cuando hay síntomas.",
      C: "Los vasodilatadores deben usarse con extrema precaución en estenosis aórtica severa, ya que pueden causar hipotensión peligrosa al no poder aumentar el gasto cardiaco a través de la válvula estenótica; no son tratamiento definitivo.",
      D: "Diferir la evaluación con seguimiento pasivo en un paciente ya sintomático con estenosis severa retrasa una intervención necesaria y expone a riesgo de muerte súbita.",
      E: "Los betabloqueantes a dosis altas pueden ser peligrosos en estenosis aórtica severa por limitar la respuesta compensatoria de frecuencia cardiaca; no son tratamiento definitivo de la valvulopatía.",
    },
    pearls: [
      "La tríada clásica de la estenosis aórtica sintomática es angina, síncope y disnea (insuficiencia cardiaca) — su aparición marca un cambio pronóstico crítico que indica intervención.",
      "El pulso parvus et tardus (débil y retrasado) es un hallazgo clásico al examen físico en estenosis aórtica severa.",
      "La guía ESC/EACTS 2025 va más allá de este caso (ya claramente sintomático) y amplía la indicación de intervención incluso a pacientes asintomáticos con estenosis aórtica severa de alto gradiente y FEVI preservada, si el riesgo del procedimiento es bajo.",
    ],
    referencias: [
      { guia: "2025 ESC/EACTS Guidelines for the management of valvular heart disease", anio: 2025, organizacion: "ESC/EACTS", comentario: "Amplía la indicación de intervención incluso a casos asintomáticos de bajo riesgo con estenosis severa de alto gradiente." },
      { guia: "2020 ACC/AHA Guideline for the Management of Patients With Valvular Heart Disease", anio: 2020, organizacion: "ACC/AHA", comentario: "Coincide en indicar reemplazo valvular (quirúrgico o TAVI) en estenosis aórtica severa sintomática independientemente de la FEVI; usa una clasificación por etapas (A-D) similar en concepto a la que la ESC 2025 ahora también enfatiza. Convergen en la conducta de este caso." },
    ],
  },
  {
    id: "CARD-0014",
    especialidad: "Cardiología",
    tema: "Shock cardiogénico",
    nivel: "Avanzado",
    tipo: "Urgencias",
    enunciado:
      "Paciente con IAM anterior extenso desarrolla, a las pocas horas, hipotensión (PA 78/50 mmHg), extremidades frías, oliguria y alteración del estado de conciencia, con presión de enclavamiento elevada. ¿Cuál es el diagnóstico y el pilar inicial del manejo?",
    opciones: {
      A: "Shock hipovolémico; administrar cristaloides en bolo agresivo",
      B: "Shock cardiogénico; revascularización urgente (PCI) más soporte hemodinámico según necesidad, evitando sobrecarga de volumen",
      C: "Shock distributivo por sepsis; iniciar antibióticos empíricos de amplio espectro",
      D: "Shock anafiláctico; administrar epinefrina intramuscular",
      E: "Taponamiento cardiaco; realizar pericardiocentesis inmediata sin otros estudios",
    },
    respuestaCorrecta: "B",
    explicacion:
      "El cuadro (hipotensión, hipoperfusión periférica, oliguria, alteración de conciencia, presión de enclavamiento elevada en el contexto de un IAM extenso) es característico de shock cardiogénico. El pilar del manejo es la revascularización urgente de la arteria culpable (PCI), junto con soporte hemodinámico individualizado (inotrópicos, vasopresores o soporte mecánico según el caso); la administración agresiva de volumen está contraindicada porque puede empeorar la congestión pulmonar.",
    justificacionDistractores: {
      A: "La presión de enclavamiento elevada indica congestión, no hipovolemia; administrar volumen agresivo empeoraría el edema pulmonar en este contexto.",
      C: "No hay datos clínicos que sugieran un foco infeccioso; el cuadro está directamente relacionado temporalmente con el infarto extenso, apuntando a origen cardiogénico.",
      D: "No hay antecedente de exposición a alérgeno ni hallazgos característicos de anafilaxia (urticaria, angioedema, broncoespasmo); el contexto clínico es claramente cardiogénico.",
      E: "No se describen hallazgos específicos de taponamiento (pulso paradójico, ingurgitación yugular marcada, derrame pericárdico); el cuadro se explica por la extensión del infarto, y la pericardiocentesis sin confirmación diagnóstica no es la conducta inicial correcta.",
    },
    pearls: [
      "En shock cardiogénico post-IAM, la revascularización temprana de la arteria culpable es la intervención con mayor impacto en la supervivencia.",
      "A diferencia del shock hipovolémico, en el shock cardiogénico la administración agresiva de líquidos suele estar contraindicada por el riesgo de empeorar la congestión.",
    ],
    referencias: [
      { guia: "2023 ESC Guidelines for the management of acute coronary syndromes", anio: 2023, organizacion: "ESC", comentario: "En shock cardiogénico post-IAM, prioriza revascularización urgente de la arteria culpable." },
      { guia: "2025 ACC/AHA/ACEP/NAEMSP/SCAI Guideline for the Management of Patients With Acute Coronary Syndromes", anio: 2025, organizacion: "ACC/AHA", comentario: "Mismo enfoque: PCI urgente de la arteria culpable y soporte hemodinámico individualizado, evitando sobrecarga de volumen. Convergen completamente." },
    ],
  },
  {
    id: "CARD-0015",
    especialidad: "Cardiología",
    tema: "Tromboembolismo pulmonar",
    nivel: "Avanzado",
    tipo: "Urgencias",
    enunciado:
      "Paciente con disnea súbita, taquicardia e hipotensión (PA 85/55 mmHg) mantenida, con angioTAC que confirma embolia pulmonar bilateral extensa. ¿En qué categoría de riesgo se clasifica y cuál es el tratamiento indicado?",
    opciones: {
      A: "Riesgo bajo; anticoagulación ambulatoria con seguimiento en 1 semana",
      B: "Riesgo intermedio-bajo; anticoagulación hospitalaria sin necesidad de terapia de reperfusión",
      C: "Riesgo alto (TEP de alto riesgo/masiva); considerar trombólisis sistémica u otra terapia de reperfusión urgente, además de anticoagulación",
      D: "Riesgo intermedio-alto; solo observación hospitalaria sin anticoagulación hasta confirmar deterioro",
      E: "No requiere clasificación de riesgo; el manejo es igual independientemente de la presencia de hipotensión",
    },
    respuestaCorrecta: "C",
    explicacion:
      "La hipotensión sostenida (PA sistólica <90 mmHg o caída >40 mmHg) en el contexto de TEP confirmado define TEP de alto riesgo (antes llamada 'masiva'). En este grupo, la mortalidad temprana es elevada y está indicada la terapia de reperfusión urgente (trombólisis sistémica, o alternativas como trombectomía si hay contraindicación para trombólisis), además de la anticoagulación.",
    justificacionDistractores: {
      A: "La presencia de hipotensión sostenida excluye completamente la categoría de riesgo bajo, que se define por ausencia de inestabilidad hemodinámica y biomarcadores negativos.",
      B: "El riesgo intermedio-bajo no cursa con hipotensión sostenida; este paciente tiene inestabilidad hemodinámica franca, que define alto riesgo.",
      D: "Omitir la anticoagulación en TEP confirmado es incorrecto salvo contraindicación absoluta; la anticoagulación se inicia de inmediato salvo esa excepción.",
      E: "La presencia o ausencia de inestabilidad hemodinámica es precisamente el criterio central que determina la categoría de riesgo y la necesidad de reperfusión urgente en TEP.",
    },
    pearls: [
      "TEP de alto riesgo = inestabilidad hemodinámica (shock o hipotensión sostenida) → trombólisis urgente si no hay contraindicación.",
      "En TEP normotenso, la disfunción del ventrículo derecho más biomarcadores positivos define riesgo intermedio-alto, que requiere monitorización estrecha por posible deterioro.",
    ],
    referencias: [
      { guia: "2019 ESC Guidelines for the diagnosis and management of acute pulmonary embolism", anio: 2019, organizacion: "ESC", comentario: "Clasifica en 4 categorías (bajo / intermedio-bajo / intermedio-alto / alto riesgo) según hemodinamia, disfunción de VD y biomarcadores." },
      { guia: "2026 AHA/ACC/ACCP/ACEP/CHEST/SCAI/SHM/SIR/SVM/SVN Guideline for the Evaluation and Management of Acute Pulmonary Embolism in Adults", anio: 2026, organizacion: "AHA/ACC (multisociedad)", comentario: "Guía muy reciente que reemplaza el esquema europeo de 4 niveles por 5 categorías clínicas (A-E). Este paciente, con hipotensión sostenida, correspondería a la categoría E (máximo riesgo), equivalente al 'alto riesgo' de la ESC. Por ser la más actualizada, es la más pertinente de citar en un examen reciente, aunque el concepto de fondo (inestabilidad hemodinámica = reperfusión urgente) es igual en ambas." },
    ],
  },
  {
    id: "CARD-0016",
    especialidad: "Cardiología",
    tema: "Miocardiopatía hipertrófica",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado:
      "Varón de 22 años, deportista, presenta síncope durante el ejercicio. Ecocardiograma muestra grosor septal de 18 mm sin dilatación ventricular ni otra causa que explique la hipertrofia (sin hipertensión, sin estenosis aórtica). Antecedente familiar: primo con muerte súbita a los 30 años. ¿Cuál es el diagnóstico más probable y la conducta inicial más apropiada?",
    opciones: {
      A: "Corazón de atleta fisiológico; continuar el deporte sin restricciones ni más evaluación",
      B: "Miocardiopatía hipertrófica; realizar estratificación de riesgo de muerte súbita (score HCM Risk-SCD) y restricción de deporte competitivo de alta intensidad mientras se completa la evaluación",
      C: "Estenosis aórtica congénita; el síncope se debe exclusivamente a obstrucción valvular fija",
      D: "Miocarditis aguda; iniciar tratamiento antiinflamatorio sin más estudios",
      E: "Hipertensión arterial no diagnosticada como causa de la hipertrofia, sin necesidad de investigar otras causas",
    },
    respuestaCorrecta: "B",
    explicacion:
      "El grosor septal aumentado sin causa secundaria evidente (hipertensión, estenosis aórtica), junto con síncope de esfuerzo y antecedente familiar de muerte súbita, es altamente sugestivo de miocardiopatía hipertrófica. La guía ESC 2023 de miocardiopatías recomienda estratificar el riesgo de muerte súbita mediante herramientas validadas (HCM Risk-SCD) para decidir sobre la necesidad de desfibrilador implantable, y restringir el deporte competitivo de alta intensidad mientras se completa la evaluación, dado que el síncope de esfuerzo es un marcador de riesgo relevante.",
    justificacionDistractores: {
      A: "El 'corazón de atleta' fisiológico rara vez alcanza grosores septales tan marcados (18 mm) y no se asocia a síncope de esfuerzo ni antecedente familiar de muerte súbita; estos hallazgos son señales de alarma que descartan una explicación puramente fisiológica.",
      C: "No se describe ningún hallazgo de estenosis valvular aórtica (gradiente, morfología valvular anormal) que explique la hipertrofia; el patrón es de hipertrofia septal asimétrica típica de miocardiopatía hipertrófica.",
      D: "No hay elementos clínicos (fiebre, dolor torácico, elevación de troponina con contexto viral) que sugieran miocarditis aguda; el cuadro crónico con antecedente familiar apunta a una causa genética estructural, no inflamatoria aguda.",
      E: "El enunciado específica ausencia de hipertensión; además, el antecedente familiar de muerte súbita a edad temprana es un dato que debe investigarse activamente, no descartarse asumiendo una causa secundaria no confirmada.",
    },
    pearls: [
      "El síncope de esfuerzo, el antecedente familiar de muerte súbita, y el grosor parietal marcadamente aumentado son factores de riesgo mayores de muerte súbita en miocardiopatía hipertrófica que orientan la decisión de desfibrilador implantable.",
      "El mavacamten (inhibidor de la miosina cardiaca) es una opción terapéutica más reciente para pacientes sintomáticos con miocardiopatía hipertrófica obstructiva pese a tratamiento médico óptimo.",
    ],
    referencias: [
      { guia: "2023 ESC Guidelines for the Management of Cardiomyopathies", anio: 2023, organizacion: "ESC", comentario: "Usa el score numérico HCM Risk-SCD (riesgo estimado a 5 años) para decidir sobre desfibrilador implantable." },
      { guia: "2024 AHA/ACC/AMSSM/HRS/PACES/SCMR Guideline for the Management of Hypertrophic Cardiomyopathy", anio: 2024, organizacion: "AHA/ACC (multisociedad)", comentario: "No usa un score numérico; aplica una lista de factores de riesgo mayores (antecedente familiar de muerte súbita, grosor septal ≥30 mm, síncope inexplicado, TVNS, aneurisma apical, FEVI <50%). Es una diferencia metodológica real entre sociedades; conviene precisar en el examen si piden el score europeo o el listado americano." },
    ],
  },
  {
    id: "CARD-0017",
    especialidad: "Cardiología",
    tema: "Disección aórtica",
    nivel: "Avanzado",
    tipo: "Urgencias",
    enunciado:
      "Paciente de 60 años con hipertensión mal controlada presenta dolor torácico desgarrante de inicio súbito irradiado a espalda. Angiotomografía confirma disección aórtica que compromete la aorta ascendente. ¿Cuál es la conducta más apropiada?",
    opciones: {
      A: "Manejo médico exclusivo con control estricto de presión arterial y frecuencia cardiaca, sin necesidad de cirugía",
      B: "Cirugía de urgencia, dado que la disección de aorta ascendente (tipo A) es una emergencia quirúrgica, independientemente del control de la presión arterial",
      C: "Reposo domiciliario con antihipertensivos orales y reevaluación en una semana",
      D: "Trombolisis sistémica como tratamiento de elección",
      E: "El manejo es idéntico al de una disección que solo compromete la aorta descendente (tipo B), con manejo médico como primera línea en ambos casos",
    },
    respuestaCorrecta: "B",
    explicacion:
      "La disección aórtica que compromete la aorta ascendente (tipo A) es una emergencia quirúrgica dado su altísimo riesgo de complicaciones catastróficas (rotura, taponamiento, insuficiencia aórtica aguda, compromiso coronario). Mientras se organiza la cirugía urgente, se inicia manejo médico con betabloqueante intravenoso para control de frecuencia y presión arterial (objetivo de presión sistólica 100-120 mmHg, frecuencia 60-80 lpm), pero esto no reemplaza la indicación quirúrgica.",
    justificacionDistractores: {
      A: "El manejo médico exclusivo sin cirugía en disección tipo A se asocia a una mortalidad extremadamente alta; la cirugía urgente es el tratamiento definitivo indicado.",
      C: "El reposo domiciliario es completamente inapropiado para una emergencia con riesgo de muerte súbita por rotura aórtica; requiere manejo hospitalario urgente en una unidad de cuidados intensivos con preparación quirúrgica inmediata.",
      D: "La trombolisis sistémica está contraindicada en disección aórtica, ya que puede precipitar o agravar el sangrado y la rotura de la pared aórtica disecada.",
      E: "El manejo difiere fundamentalmente según el tipo: la disección tipo A es una emergencia quirúrgica, mientras que la tipo B no complicada generalmente se maneja médicamente, reservando la cirugía o el tratamiento endovascular para complicaciones específicas.",
    },
    pearls: [
      "Regla práctica: tipo A (compromete aorta ascendente) = cirugía urgente; tipo B (solo aorta descendente) no complicada = manejo médico, con intervención reservada para complicaciones (malperfusión, rotura, dilatación progresiva, hipertensión refractaria).",
      "El objetivo hemodinámico inicial en cualquier disección aórtica aguda es reducir el estrés de la pared aórtica: presión sistólica 100-120 mmHg y frecuencia cardiaca 60-80 lpm, típicamente con betabloqueante intravenoso como primera línea.",
    ],
    referencias: [
      { guia: "2024 ESC Guidelines for the Management of Peripheral Arterial and Aortic Diseases", anio: 2024, organizacion: "ESC", comentario: "Tipo A (aorta ascendente) = cirugía urgente; tipo B no complicado = manejo médico." },
      { guia: "2022 ACC/AHA/AATS/ACR/ASA/SCA/SCAI/SIR/STS/SVM Guideline for the Diagnosis and Management of Aortic Disease", anio: 2022, organizacion: "ACC/AHA (multisociedad)", comentario: "Misma clasificación por tipo (A/B) y misma indicación de cirugía urgente en tipo A. Convergen completamente." },
    ],
  },
  {
    id: "CARD-0018",
    especialidad: "Cardiología",
    tema: "Taponamiento cardiaco",
    nivel: "Intermedio",
    tipo: "Urgencias",
    enunciado:
      "Paciente con derrame pericárdico conocido presenta hipotensión, ingurgitación yugular marcada, y ruidos cardiacos apagados. Se observa una caída de la presión arterial sistólica mayor a 10 mmHg durante la inspiración. ¿Cuál es el diagnóstico más probable y el hallazgo que describe el enunciado?",
    opciones: {
      A: "Taponamiento cardiaco; el hallazgo descrito es pulso paradójico",
      B: "Insuficiencia cardiaca derecha aislada; el hallazgo es un signo inespecífico sin nombre particular",
      C: "Embolia pulmonar masiva; el hallazgo se denomina signo de Kussmaul",
      D: "Neumotórax a tensión; el hallazgo no tiene relevancia diagnóstica en este contexto",
      E: "Pericarditis constrictiva crónica; el hallazgo descrito es característico y exclusivo de esta entidad",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La tríada de hipotensión, ingurgitación yugular y ruidos cardiacos apagados (tríada de Beck) junto con una caída inspiratoria de la presión arterial sistólica mayor a 10 mmHg (pulso paradójico) es característica de taponamiento cardiaco, una emergencia que requiere pericardiocentesis o drenaje quirúrgico urgente para aliviar la compresión sobre las cavidades cardiacas.",
    justificacionDistractores: {
      B: "La combinación específica de hipotensión, ingurgitación yugular, ruidos apagados y pulso paradójico en el contexto de un derrame pericárdico conocido es un patrón reconocido con nombre específico (taponamiento cardiaco), no un hallazgo inespecífico sin relevancia diagnóstica particular.",
      C: "Aunque la embolia pulmonar masiva puede causar hipotensión e ingurgitación yugular, el hallazgo descrito (caída inspiratoria de la presión sistólica) se denomina pulso paradójico, no signo de Kussmaul (que es la elevación, no caída, de la presión venosa yugular con la inspiración).",
      D: "El neumotórax a tensión es un diagnóstico diferencial importante de la tríada de Beck, pero el hallazgo de pulso paradójico sí tiene relevancia diagnóstica específica y no debe descartarse como irrelevante.",
      E: "El pulso paradójico puede observarse también en pericarditis constrictiva y otras condiciones (asma severa, EPOC), no es exclusivo de esa entidad; en este caso, el contexto clínico agudo con derrame pericárdico conocido apunta a taponamiento, no a constricción crónica.",
    },
    pearls: [
      "El pulso paradójico se define como una caída de la presión arterial sistólica mayor a 10 mmHg durante la inspiración; refleja la interdependencia ventricular exagerada que ocurre cuando el pericardio a tensión limita el llenado cardiaco.",
    ],
    referencias: [
      { guia: "2015 ESC Guidelines for the Diagnosis and Management of Pericardial Diseases", anio: 2015, organizacion: "ESC", comentario: "Describe la tríada de Beck y el pulso paradójico como hallazgos clásicos de taponamiento cardiaco." },
      { guia: "No existe una guía dedicada de enfermedades pericárdicas del ACC/AHA", anio: 2015, organizacion: "ACC/AHA (sin guía específica)", comentario: "Igual que en pericarditis aguda, el ACC/AHA no tiene guía propia sobre taponamiento; la comunidad americana también usa esta guía ESC 2015 como referencia. No hay divergencia que comparar." },
    ],
  },
  {
    id: "CARD-0019",
    especialidad: "Cardiología",
    tema: "Arritmias ventriculares",
    nivel: "Avanzado",
    tipo: "Urgencias",
    enunciado:
      "Paciente con antecedente de uso reciente de un antibiótico macrólido presenta un episodio de taquicardia ventricular polimórfica con QT prolongado en el ECG basal (torsades de pointes), actualmente con pulso pero inestable. ¿Cuál es el tratamiento de primera línea inmediato?",
    opciones: {
      A: "Sulfato de magnesio intravenoso, independientemente del nivel sérico de magnesio, junto con la suspensión inmediata de cualquier fármaco que prolongue el QT",
      B: "Amiodarona intravenosa como primera línea, dado que es un antiarrítmico de amplio espectro",
      C: "Betabloqueante intravenoso como tratamiento único, sin otras medidas",
      D: "Observación sin tratamiento farmacológico mientras el paciente mantenga pulso",
      E: "Calcio intravenoso como primera línea para estabilizar el ritmo",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El sulfato de magnesio intravenoso es el tratamiento de primera línea para torsades de pointes, administrado independientemente del nivel sérico de magnesio del paciente, ya que suprime la arritmia por un mecanismo distinto a la simple corrección de un déficit. Debe combinarse con la suspensión inmediata de cualquier fármaco que prolongue el intervalo QT (en este caso, el macrólido) y la corrección de otras alteraciones electrolíticas asociadas (potasio).",
    justificacionDistractores: {
      B: "La amiodarona, pese a ser un antiarrítmico de amplio espectro, en realidad prolonga el intervalo QT y puede empeorar las torsades de pointes; está contraindicada como tratamiento de esta arritmia específica.",
      C: "El betabloqueante puede tener un rol en el síndrome de QT largo congénito para prevención a largo plazo, pero no es el tratamiento agudo de primera línea de un episodio activo de torsades de pointes; el magnesio es la prioridad inmediata.",
      D: "Una taquicardia ventricular polimórfica, aunque el paciente mantenga pulso momentáneamente, tiene alto riesgo de degenerar en fibrilación ventricular; requiere tratamiento activo inmediato, no solo observación.",
      E: "El calcio intravenoso no es el tratamiento de las torsades de pointes; su uso está indicado en otros contextos (hiperkalemia, hipocalcemia sintomática), no en esta arritmia específica.",
    },
    pearls: [
      "El magnesio en torsades de pointes actúa suprimiendo los postpotenciales tempranos que desencadenan la arritmia, un efecto independiente de si existe o no hipomagnesemia documentada.",
      "Siempre debe buscarse y corregirse la causa del QT prolongado (fármacos, alteraciones electrolíticas como hipokalemia/hipomagnesemia, bradicardia marcada) además del tratamiento agudo del episodio.",
    ],
    referencias: [
      { guia: "2022 ESC Guidelines for the Management of Patients with Ventricular Arrhythmias and the Prevention of Sudden Cardiac Death", anio: 2022, organizacion: "ESC", comentario: "Magnesio IV de primera línea en torsades de pointes, independiente del nivel sérico." },
      { guia: "2017 AHA/ACC/HRS Guideline for Management of Patients With Ventricular Arrhythmias and the Prevention of Sudden Cardiac Death", anio: 2017, organizacion: "AHA/ACC/HRS", comentario: "Misma recomendación de magnesio IV como primera línea en torsades de pointes. Convergen completamente." },
    ],
  },
  {
    id: "CARD-0020",
    especialidad: "Cardiología",
    tema: "Enfermedad arterial periférica",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente de 68 años, fumador, con dolor en pantorrilla al caminar que cede con el reposo (claudicación intermitente). ¿Cuál es la prueba de primera línea para el diagnóstico de enfermedad arterial periférica, y qué valor confirma el diagnóstico?",
    opciones: {
      A: "Índice tobillo-brazo (ITB); un valor ≤0.90 confirma el diagnóstico de enfermedad arterial periférica",
      B: "Angiografía por sustracción digital como primer estudio, sin necesidad de pruebas no invasivas previas",
      C: "Resonancia magnética como único estudio diagnóstico válido",
      D: "El diagnóstico es exclusivamente clínico y no requiere ninguna prueba objetiva",
      E: "Doppler venoso de miembros inferiores, ya que evalúa directamente la circulación arterial",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El índice tobillo-brazo (ITB), una prueba no invasiva, económica y de fácil realización, es la primera línea para el diagnóstico y tamizaje de enfermedad arterial periférica. Un valor de ITB ≤0.90 confirma el diagnóstico, mientras que un valor >1.40 sugiere arterias no compresibles (calcificación arterial), un hallazgo que requiere pruebas adicionales.",
    justificacionDistractores: {
      B: "La angiografía (invasiva) no es el estudio de primera línea; se reserva para cuando se planifica revascularización, después de confirmar el diagnóstico con pruebas no invasivas como el ITB.",
      C: "La resonancia magnética puede ser útil en la planificación de revascularización, pero no es la prueba diagnóstica inicial de primera línea; el ITB es más simple, accesible y suficiente para el diagnóstico inicial.",
      D: "Aunque la clínica de claudicación intermitente orienta fuertemente el diagnóstico, se recomienda confirmación objetiva con ITB, que además permite cuantificar la severidad y monitorizar la progresión.",
      E: "El Doppler venoso evalúa el sistema venoso (por ejemplo, para trombosis venosa profunda), no el sistema arterial; para evaluar la circulación arterial se requiere un estudio Doppler arterial o el cálculo del ITB.",
    },
    pearls: [
      "Un ITB >1.40 no descarta enfermedad arterial periférica; sugiere arterias no compresibles (frecuente en diabetes o enfermedad renal crónica por calcificación arterial) y requiere una prueba alternativa, como el índice dedo-brazo.",
    ],
    referencias: [
      { guia: "2024 ESC Guidelines for the Management of Peripheral Arterial and Aortic Diseases", anio: 2024, organizacion: "ESC", comentario: "ITB ≤0.90 confirma el diagnóstico; primera línea no invasiva de tamizaje." },
      { guia: "2024 ACC/AHA/AACVPR/APMA/ABC/SCAI/SVM/SVN/SVS/SIR/VESS Guideline for the Management of Lower Extremity Peripheral Artery Disease", anio: 2024, organizacion: "ACC/AHA (multisociedad)", comentario: "Misma prueba de primera línea (ITB) y mismo umbral diagnóstico. Publicada el mismo año que la europea; convergen completamente." },
    ],
  },
];

MedIntBankLoader.registrarLote(PREGUNTAS_CARDIOLOGIA);
