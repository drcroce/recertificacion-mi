/**
 * data/questions/neumologia.js
 * ------------------------------------------------------------------
 * Lote 1 de Neumología — 7 preguntas.
 * Referencias vigentes verificadas (julio 2026): GOLD 2026 (EPOC,
 * marco de clasificación ABE actualizado desde ABCD), GINA 2026
 * (asma), ATS/IDSA 2019 (neumonía adquirida en comunidad), guías
 * clásicas de derrame pleural (criterios de Light) y Fleischner
 * Society 2017 (nódulo pulmonar solitario, vigente sin actualización
 * posterior identificada).
 * ------------------------------------------------------------------
  * Revisión de contenido: diciembre de 2026.
 */

const PREGUNTAS_NEUMOLOGIA = [
  {
    id: "NEUMO-0001",
    especialidad: "Neumología",
    tema: "Enfermedad pulmonar obstructiva crónica",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado: "Paciente con EPOC confirmada por espirometría (FEV1/FVC posbroncodilatador <0.7), FEV1 58% del predicho, CAT de 15 y una sola exacerbación en el último año, tratada de forma ambulatoria con prednisona y antibiótico. ¿En qué grupo lo clasifica GOLD desde 2026?",
    opciones: {
      A: "Grupo A",
      B: "Grupo B, porque hacen falta 2 exacerbaciones moderadas para el grupo E",
      C: "Grupo E, por tener una exacerbación moderada en el último año",
      D: "GOLD 2, y ya no se asigna grupo",
      E: "Falta el recuento de eosinófilos para clasificarlo",
    },
    respuestaCorrecta: "C",
    explicacion: "GOLD 2026 amplió el grupo E, y GOLD 2027 lo mantiene: basta una exacerbación moderada o grave en el último año. Antes se pedían dos moderadas o una con hospitalización. Los grupos A y B quedan para pacientes sin exacerbaciones y se separan por síntomas (CAT ≥10 o mMRC ≥2). El cambio se apoya en estudios observacionales que muestran más riesgo futuro desde la primera exacerbación.",
    justificacionDistractores: {
      A: "Exige pocos síntomas (CAT <10) y ninguna exacerbación.",
      B: "Ese era el criterio hasta GOLD 2025. Desde 2026 los grupos A y B son solo para quien no tuvo exacerbaciones.",
      D: "GOLD 2 es el grado espirométrico. La clasificación ABE sigue vigente y la complementa.",
      E: "Los eosinófilos orientan el uso de corticoide inhalado, no el grupo.",
    },
    pearls: [
      "Exacerbación moderada: requiere corticoide sistémico, antibiótico o ambos. Grave: requiere hospitalización o atención en emergencia.",
      "Grupo E: LABA + LAMA de inicio, o triple terapia si los eosinófilos son ≥300/µL.",
    ],
    referencias: [
      {
        guia: "Global Strategy for Prevention, Diagnosis and Management of COPD: 2027 Report",
        organizacion: "GOLD",
        anio: 2027,
        comentario: "Mantiene el grupo E desde 1 exacerbación moderada.",
      },
      {
        guia: "GOLD 2026 Report: What is New and What is Noteworthy for the Practicing Clinician",
        organizacion: "COPD (J Chronic Obstr Pulm Dis)",
        anio: 2026,
        comentario: "DOI 10.1080/15412555.2026.2622744",
      },
    ],
  },
  {
    id: "NEUMO-0002",
    especialidad: "Neumología",
    tema: "Enfermedad pulmonar obstructiva crónica",
    nivel: "Intermedio",
    tipo: "Tratamiento",
    enunciado: "Paciente con EPOC grupo E (alto riesgo de exacerbación) sin tratamiento previo, con eosinófilos en sangre de 350 células/µL. ¿Cuál es la estrategia de tratamiento inicial más apropiada según GOLD 2027?",
    opciones: {
      A: "LABA en monoterapia",
      B: "Triple terapia inhalada: LABA + LAMA + corticoide inhalado",
      C: "Corticoide inhalado en monoterapia, sin broncodilatadores",
      D: "LABA + corticoide inhalado",
      E: "Antibiótico profiláctico continuo como estrategia inicial de primera línea",
    },
    respuestaCorrecta: "B",
    explicacion: "En pacientes del grupo E (alto riesgo de exacerbación) sin tratamiento previo, GOLD recomienda iniciar con doble broncodilatación (LABA + LAMA). Cuando el eosinófilo en sangre es ≥300 células/µL, existe mayor probabilidad de beneficio adicional con la adición de un corticoide inhalado (terapia triple LABA+LAMA+ICS) para reducir exacerbaciones futuras, por lo que es la opción inicial en este perfil.",
    justificacionDistractores: {
      A: "Un solo broncodilatador es insuficiente en el grupo E.",
      C: "El corticoide inhalado en monoterapia (sin broncodilatador de acción prolongada) no es una estrategia recomendada en EPOC; los broncodilatadores de acción prolongada son la base del tratamiento de mantenimiento.",
      D: "GOLD ya no recomienda LABA + corticoide inhalado en EPOC: si hace falta corticoide, se usa la triple terapia.",
      E: "Los antibióticos profilácticos continuos (por ejemplo, azitromicina) se consideran en casos seleccionados de exacerbadores frecuentes pese a tratamiento óptimo, no como estrategia de primera línea inicial.",
    },
    pearls: [
      "El umbral de eosinófilos ≥300 células/µL identifica a los pacientes con mayor probabilidad de beneficiarse de agregar un corticoide inhalado para reducir exacerbaciones; por debajo de 100 células/µL, el beneficio esperado es mínimo.",
    ],
    referencias: [
      {
        guia: "Global Strategy for Prevention, Diagnosis and Management of COPD: 2027 Report",
        anio: 2027,
        organizacion: "GOLD",
      },
    ],
  },
  {
    id: "NEUMO-0003",
    especialidad: "Neumología",
    tema: "Asma",
    nivel: "Intermedio",
    tipo: "Tratamiento",
    enunciado: "Paciente adulto con asma, síntomas 2-3 veces por semana, sin despertares nocturnos frecuentes, actualmente sin tratamiento controlador regular. Según el enfoque de manejo escalonado de GINA, ¿cuál es la estrategia preferida como tratamiento de alivio (rescate) en adultos y adolescentes, en lugar del uso de un beta-agonista de acción corta (SABA) en monoterapia?",
    opciones: {
      A: "SABA en monoterapia como única opción de alivio disponible",
      B: "Corticoide inhalado en dosis baja más formoterol, a demanda",
      C: "Antileucotrienos en monoterapia como tratamiento de rescate",
      D: "Corticoide oral en dosis baja continua desde el diagnóstico",
      E: "Anticolinérgico de acción corta como única opción de rescate",
    },
    respuestaCorrecta: "B",
    explicacion: "Desde hace varias actualizaciones, GINA recomienda que la estrategia preferida de alivio en adultos y adolescentes con asma sea la combinación de corticoide inhalado en dosis baja + formoterol a demanda (en lugar de SABA solo), ya que reduce el riesgo de exacerbaciones graves incluso cuando se usa como único tratamiento en asma leve, al tratar simultáneamente la inflamación subyacente en cada uso.",
    justificacionDistractores: {
      A: "El uso de SABA en monoterapia como estrategia de alivio ya no es la opción preferida por GINA, debido a evidencia de que el uso frecuente de SABA solo (sin tratamiento antiinflamatorio concurrente) se asocia a mayor riesgo de exacerbaciones graves y muerte relacionada con asma.",
      C: "Los antileucotrienos no son la estrategia de rescate preferida; su rol es como tratamiento controlador adicional en ciertos escalones, no como alivio de síntomas agudos.",
      D: "El corticoide oral continuo no es apropiado como manejo inicial en un paciente con síntomas leves-moderados no controlados; se reserva para asma grave no controlada con tratamiento inhalado optimizado.",
      E: "Los anticolinérgicos de acción corta no son la estrategia de rescate de primera línea en el enfoque GINA actual para population general con asma.",
    },
    pearls: [
      "El cambio de GINA hacia ICS-formoterol como estrategia de alivio (en vez de SABA solo) es uno de los cambios más importantes de las últimas actualizaciones, buscando reducir la mortalidad asociada al uso excesivo de SABA sin tratamiento antiinflamatorio.",
    ],
    referencias: [
      {
        guia: "Global Strategy for Asthma Management and Prevention (GINA)",
        anio: 2026,
        organizacion: "GINA",
      },
    ],
  },
  {
    id: "NEUMO-0004",
    especialidad: "Neumología",
    tema: "Neumonía adquirida en la comunidad",
    nivel: "Intermedio",
    tipo: "Pronóstico",
    enunciado: "Paciente de 74 años con neumonía adquirida en la comunidad. Signos vitales: frecuencia respiratoria 32/min, presión arterial 88/58 mmHg, confusión de inicio reciente, urea sérica elevada. ¿Qué puntaje CURB-65 tiene este paciente y qué implica respecto al sitio de manejo?",
    opciones: {
      A: "3 puntos; hospitalización en sala general",
      B: "5 puntos; hospitalización y valorar ingreso a cuidados intensivos",
      C: "4 puntos; hospitalización en sala general",
      D: "2 puntos; hospitalización corta u observación",
      E: "5 puntos; manejo ambulatorio con control en 48 horas",
    },
    respuestaCorrecta: "B",
    explicacion: "El CURB-65 da 1 punto por cada criterio: confusión, urea mayor de 7 mmol/L (BUN >19 mg/dL), frecuencia respiratoria de 30 o más, presión sistólica menor de 90 o diastólica de 60 o menos, y edad de 65 años o más. Este paciente cumple los cinco. Con 4-5 puntos la mortalidad a 30 días es muy alta y hay que valorar cuidados intensivos. La hipotensión con confusión obliga además a buscar y tratar sepsis.",
    justificacionDistractores: {
      A: "Cumple los cinco criterios: confusión, urea, frecuencia respiratoria, presión arterial y edad.",
      C: "Falta contar la edad: 74 años suma 1 punto.",
      D: "Cumple los cinco criterios.",
      E: "Con 5 puntos la mortalidad a 30 días es alta y el manejo ambulatorio no es seguro.",
    },
    pearls: [
      "CURB-65 ≥3 se asocia a mortalidad significativamente elevada y generalmente amerita hospitalización; puntajes de 4-5 deben hacer considerar manejo en cuidados intensivos.",
      "La ATS 2025 sugiere corticoide sistémico en la neumonía grave y lo desaconseja en la no grave.",
    ],
    referencias: [
      {
        guia: "Diagnosis and Treatment of Adults with Community-acquired Pneumonia: An Official ATS/IDSA Clinical Practice Guideline",
        anio: 2019,
        organizacion: "ATS/IDSA",
      },
      {
        guia: "Diagnosis and Management of Community-acquired Pneumonia: An Official ATS Clinical Practice Guideline",
        organizacion: "ATS",
        anio: 2025,
        comentario: "Actualiza cuatro preguntas de la guía de 2019. DOI 10.1164/rccm.202507-1692ST",
      },
    ],
  },
  {
    id: "NEUMO-0005",
    especialidad: "Neumología",
    tema: "Neumonía adquirida en la comunidad",
    nivel: "Intermedio",
    tipo: "Farmacología",
    enunciado: "Paciente ambulatorio, previamente sano, sin comorbilidades significativas, con diagnóstico de neumonía adquirida en la comunidad no complicada. ¿Cuál es la opción antibiótica empírica de primera línea recomendada para manejo ambulatorio en este perfil?",
    opciones: {
      A: "Amoxicilina en dosis alta (1 g cada 8 horas)",
      B: "Vancomicina intravenosa como monoterapia empírica",
      C: "Un carbapenem de amplio espectro de forma empírica",
      D: "Ningún antibiótico hasta obtener resultados de cultivo de esputo",
      E: "Azitromicina, sin importar la resistencia local del neumococo",
    },
    respuestaCorrecta: "A",
    explicacion: "En pacientes ambulatorios previamente sanos sin comorbilidades ni factores de riesgo para patógenos resistentes, la guía ATS/IDSA recomienda amoxicilina en dosis alta como primera línea, o un macrólido (azitromicina/claritromicina) en zonas con baja tasa de resistencia neumocócica a macrólidos, o doxiciclina como alternativa.",
    justificacionDistractores: {
      B: "La vancomicina cubre principalmente grampositivos resistentes (SARM) y no es apropiada como monoterapia empírica de primera línea en un paciente ambulatorio sin factores de riesgo para patógenos resistentes.",
      C: "Los carbapenémicos de amplio espectro se reservan para infecciones más graves o con factores de riesgo específicos para patógenos multirresistentes, no para NAC ambulatoria no complicada en un paciente sano.",
      D: "Diferir el inicio de antibióticos hasta cultivo retrasa el tratamiento de una infección potencialmente progresiva; el tratamiento empírico se inicia sin esperar resultados microbiológicos en la mayoría de los casos de NAC.",
      E: "Un macrólido solo se usa en monoterapia si la resistencia local del neumococo es menor de 25%.",
    },
    pearls: [
      "La elección del antibiótico empírico en NAC depende del sitio de manejo (ambulatorio vs. hospitalizado), presencia de comorbilidades, y factores de riesgo para patógenos resistentes (SARM, Pseudomonas) — no es una elección única para todos los pacientes.",
      "Duración: 5 días como regla, siempre con estabilidad clínica. La actualización ATS 2025 acepta entre 3 y 5 días en pacientes ambulatorios u hospitalizados no graves que alcanzan estabilidad.",
      "La ecografía pulmonar es una alternativa aceptable a la radiografía para el diagnóstico si hay experiencia en el centro (ATS 2025).",
    ],
    referencias: [
      {
        guia: "Diagnosis and Treatment of Adults with Community-acquired Pneumonia: An Official ATS/IDSA Clinical Practice Guideline",
        anio: 2019,
        organizacion: "ATS/IDSA",
      },
      {
        guia: "Diagnosis and Management of Community-acquired Pneumonia: An Official ATS Clinical Practice Guideline",
        organizacion: "ATS",
        anio: 2025,
        comentario: "Duración, virus positivo, ecografía y corticoides. DOI 10.1164/rccm.202507-1692ST",
      },
    ],
  },
  {
    id: "NEUMO-0006",
    especialidad: "Neumología",
    tema: "Derrame pleural",
    nivel: "Intermedio",
    tipo: "Interpretación",
    enunciado: "Paciente con derrame pleural. Relación de proteínas pleural/sérica de 0.4, relación de LDH pleural/sérica de 0.7 y LDH pleural mayor de dos tercios del límite superior normal sérico. No toma diuréticos. ¿Cómo se clasifica según los criterios de Light?",
    opciones: {
      A: "Trasudado, porque la relación de proteínas es menor de 0.5",
      B: "Exudado",
      C: "Indeterminado hasta conocer la celularidad y el pH",
      D: "Trasudado, porque hacen falta los tres criterios para llamarlo exudado",
      E: "Seudoexudado, que debe tratarse como insuficiencia cardiaca",
    },
    respuestaCorrecta: "B",
    explicacion: "Los criterios de Light clasifican un derrame como exudado si cumple al menos uno de los siguientes: relación proteína pleural/sérica >0.5, relación LDH pleural/sérica >0.6, o LDH pleural mayor a dos tercios del límite superior normal de LDH sérica. Este paciente cumple dos de los tres (los de LDH), por lo que es un exudado aunque la relación de proteínas sea menor de 0.5, orientando la búsqueda hacia causas locales (infección, malignidad, inflamación) en lugar de causas sistémicas típicas de trasudado (insuficiencia cardiaca, cirrosis, síndrome nefrótico).",
    justificacionDistractores: {
      A: "Basta un criterio positivo, y aquí la LDH cumple dos.",
      C: "La celularidad y el pH orientan la causa, no la clasificación.",
      D: "Se necesita solo uno de los tres.",
      E: "El seudoexudado aparece en trasudados tratados con diuréticos. Este paciente no los toma.",
    },
    pearls: [
      "En pacientes que reciben diuréticos, los criterios de Light pueden clasificar erróneamente un trasudado (por ejemplo, por insuficiencia cardiaca) como exudado; en ese contexto, el gradiente de albúmina sérica-pleural (>1.2 g/dL sugiere trasudado) es una herramienta complementaria útil.",
    ],
    referencias: [
      {
        guia: "British Thoracic Society Guideline for Pleural Disease",
        organizacion: "BTS",
        anio: 2023,
      },
    ],
  },
  {
    id: "NEUMO-0007",
    especialidad: "Neumología",
    tema: "Nódulo pulmonar solitario",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado: "Hallazgo incidental en tomografía de tórax: nódulo pulmonar sólido, único, de 7 mm, en paciente de 55 años sin antecedente de tabaquismo ni otros factores de riesgo para cáncer pulmonar. ¿Cuál es la conducta más apropiada según los criterios de seguimiento de nódulos pulmonares incidentales?",
    opciones: {
      A: "Biopsia inmediata del nódulo, independientemente del tamaño y del perfil de riesgo",
      B: "Tomografía de baja dosis a los 6-12 meses",
      C: "PET-CT inmediato como primer estudio en todo nódulo, sin importar el tamaño",
      D: "No requiere ningún seguimiento por tratarse de un hallazgo incidental",
      E: "Lobectomía quirúrgica directa sin biopsia ni seguimiento previo",
    },
    respuestaCorrecta: "B",
    explicacion: "Para nódulos pulmonares sólidos pequeños (en este rango de tamaño) en pacientes de bajo riesgo (sin tabaquismo significativo ni otros factores de riesgo), los algoritmos de seguimiento (como los de la Fleischner Society) recomiendan vigilancia con tomografía de baja dosis en un intervalo apropiado (6-12 meses para nódulos sólidos de 6 a 8 mm; por debajo de 6 mm y con bajo riesgo no hace falta seguimiento) en lugar de biopsia o cirugía inmediata, dado el bajo riesgo de malignidad en este perfil.",
    justificacionDistractores: {
      A: "La biopsia inmediata expone a procedimientos invasivos innecesarios en un nódulo pequeño de bajo riesgo, donde la probabilidad de malignidad es baja; el algoritmo prioriza vigilancia por imagen primero.",
      C: "El PET-CT tiene mayor utilidad en nódulos de mayor tamaño (generalmente ≥8-10 mm) donde puede ayudar a caracterizar el riesgo de malignidad; no es el estudio inicial de elección para un nódulo de 7 mm de bajo riesgo.",
      D: "Aunque el riesgo es bajo, un nódulo pulmonar incidental sólido no se ignora completamente; se recomienda al menos un seguimiento por imagen según el algoritmo de riesgo correspondiente.",
      E: "La cirugía directa sin biopsia ni seguimiento previo es una conducta excesivamente invasiva para un nódulo pequeño de bajo riesgo, y no está justificada como primer paso.",
    },
    pearls: [
      "El manejo de nódulos pulmonares incidentales depende de tres variables clave: tamaño del nódulo, características (sólido vs. en vidrio esmerilado vs. subsólido), y perfil de riesgo del paciente (tabaquismo, edad, antecedentes).",
      "Fleischner 2017, nódulo sólido único: <6 mm, sin control si el riesgo es bajo; 6-8 mm, tomografía a los 6-12 meses; >8 mm, valorar tomografía a los 3 meses, PET/CT o biopsia. No se aplica en menores de 35 años, cáncer conocido ni inmunosupresión.",
    ],
    referencias: [
      {
        guia: "Guidelines for Management of Incidental Pulmonary Nodules Detected on CT Images",
        anio: 2017,
        organizacion: "Fleischner Society",
      },
    ],
  },
  {
    id: "NEUMO-0008",
    especialidad: "Neumología",
    tema: "Neumotórax espontáneo",
    nivel: "Intermedio",
    tipo: "Urgencias",
    enunciado: "Paciente joven, alto y delgado, sin antecedente de enfermedad pulmonar conocida, presenta dolor torácico agudo y disnea. La radiografía de tórax confirma un neumotórax espontáneo primario de gran tamaño, con el paciente hemodinámicamente estable. ¿Cuál es el manejo apropiado?",
    opciones: {
      A: "Drenaje, por aspiración con aguja o tubo de pequeño calibre",
      B: "Observación domiciliaria sin ninguna intervención, independientemente del tamaño del neumotórax",
      C: "Toracotomía de urgencia como primera línea, sin considerar medidas menos invasivas",
      D: "El neumotórax espontáneo primario nunca requiere ninguna intervención, resolviéndose siempre de forma espontánea sin importar el tamaño",
      E: "Ventilación mecánica invasiva inmediata como tratamiento principal del neumotórax",
    },
    respuestaCorrecta: "A",
    explicacion: "Un neumotórax espontáneo primario de gran tamaño, incluso en un paciente hemodinámicamente estable, generalmente requiere intervención activa para el drenaje del aire pleural, ya sea mediante aspiración simple con aguja/catéter o colocación de un tubo de tórax, dependiendo del tamaño específico y los protocolos locales, cuando el paciente tiene síntomas, como en este caso.",
    justificacionDistractores: {
      B: "La observación sin ninguna intervención es apropiada principalmente para neumotórax pequeños y con síntomas mínimos; un neumotórax de gran tamaño generalmente requiere drenaje activo, no solo observación domiciliaria.",
      C: "La toracotomía de urgencia no es la primera línea para un neumotórax espontáneo primario no complicado; se prefieren medidas menos invasivas (aspiración o tubo de tórax) como manejo inicial, reservando la cirugía para casos recurrentes o complicados.",
      D: "Un neumotórax de gran tamaño no se resuelve de forma confiable solo con observación en un plazo clínicamente apropiado; requiere intervención activa para el drenaje del aire pleural.",
      E: "La ventilación mecánica invasiva no es el tratamiento del neumotórax en sí mismo; de hecho, la ventilación con presión positiva sin haber resuelto primero el neumotórax puede empeorar la situación al aumentar el riesgo de convertirlo en un neumotórax a tensión.",
    },
    pearls: [
      "El neumotórax espontáneo primario es característicamente más frecuente en hombres jóvenes, altos y delgados, asociado a la ruptura de bullas subpleurales apicales (blebs), sin enfermedad pulmonar subyacente evidente.",
      "La BTS 2023 decide por síntomas más que por tamaño: un neumotórax primario con pocos síntomas puede observarse sin drenaje aunque sea grande. Otra opción es un dispositivo ambulatorio con válvula de Heimlich.",
      "La guía europea de 2024 recomienda la aspiración con aguja antes que el tubo como tratamiento inicial del neumotórax primario.",
    ],
    referencias: [
      {
        guia: "British Thoracic Society Guideline for Pleural Disease",
        anio: 2023,
        organizacion: "British Thoracic Society",
      },
      {
        guia: "Joint ERS/EACTS/ESTS clinical practice guidelines on adults with spontaneous pneumothorax",
        organizacion: "ERS/EACTS/ESTS",
        anio: 2024,
        comentario: "DOI 10.1183/13993003.00797-2023",
      },
    ],
  },
  {
    id: "NEUMO-0009",
    especialidad: "Neumología",
    tema: "Hipertensión pulmonar",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado: "Paciente con disnea de esfuerzo progresiva, sin patología pulmonar ni cardiaca izquierda evidente, en quien se sospecha hipertensión pulmonar. El ecocardiograma sugiere presión sistólica de arteria pulmonar elevada. ¿Cuál es el estudio de referencia para confirmar el diagnóstico de hipertensión arterial pulmonar y establecer la severidad hemodinámica?",
    opciones: {
      A: "Cateterismo cardiaco derecho",
      B: "El ecocardiograma por sí solo es suficiente para confirmar definitivamente el diagnóstico y la severidad hemodinámica, sin necesidad de cateterismo",
      C: "La radiografía de tórax es el estudio de referencia para diagnosticar hipertensión pulmonar",
      D: "No existe ningún estudio confirmatorio más allá de la sospecha clínica para el diagnóstico de hipertensión pulmonar",
      E: "La espirometría es el estudio definitivo para establecer el diagnóstico de hipertensión arterial pulmonar",
    },
    respuestaCorrecta: "A",
    explicacion: "El cateterismo cardiaco derecho es el estudio de referencia (gold standard) para confirmar el diagnóstico de hipertensión pulmonar, ya que permite la medición directa de la presión arterial pulmonar media, la presión de enclavamiento pulmonar (fundamental para diferenciar la hipertensión pulmonar precapilar, como la hipertensión arterial pulmonar, de la poscapilar asociada a enfermedad cardiaca izquierda), y el gasto cardiaco, estableciendo así tanto el diagnóstico definitivo como la severidad hemodinámica.",
    justificacionDistractores: {
      B: "El ecocardiograma es una herramienta de tamizaje útil y no invasiva, pero no reemplaza al cateterismo cardiaco derecho para la confirmación diagnóstica definitiva ni para obtener las mediciones hemodinámicas precisas necesarias para clasificar la severidad y guiar el tratamiento.",
      C: "La radiografía de tórax puede mostrar hallazgos sugestivos (como dilatación de arterias pulmonares) pero no es el estudio de referencia para el diagnóstico definitivo ni para la cuantificación hemodinámica de la hipertensión pulmonar.",
      D: "Sí existe un estudio confirmatorio establecido (el cateterismo cardiaco derecho); el diagnóstico no se basa únicamente en la sospecha clínica sin confirmación hemodinámica objetiva.",
      E: "La espirometría evalúa la función pulmonar (útil para descartar enfermedad pulmonar obstructiva o restrictiva como causa asociada), pero no es el estudio definitivo para diagnosticar ni cuantificar la hipertensión pulmonar en sí misma.",
    },
    pearls: [
      "La presión de enclavamiento pulmonar medida durante el cateterismo es clave para clasificar la hipertensión pulmonar: una presión de enclavamiento normal (≤15 mmHg) sugiere causa precapilar (como hipertensión arterial pulmonar idiopática), mientras que una presión elevada sugiere causa poscapilar (asociada a enfermedad cardiaca izquierda).",
      "Definición vigente (ESC/ERS 2022): presión arterial pulmonar media mayor de 20 mmHg. Es precapilar si el enclavamiento es ≤15 mmHg y la resistencia vascular pulmonar es mayor de 2 unidades Wood.",
    ],
    referencias: [
      {
        guia: "2022 ESC/ERS Guidelines for the Diagnosis and Treatment of Pulmonary Hypertension",
        anio: 2022,
        organizacion: "ESC/ERS",
      },
    ],
  },
  {
    id: "NEUMO-0010",
    especialidad: "Neumología",
    tema: "Fibrosis pulmonar idiopática",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado: "Paciente de 68 años, exfumador, presenta disnea progresiva y tos seca crónica. La auscultación revela crepitantes finos tipo 'velcro' en las bases pulmonares, y la tomografía de alta resolución muestra un patrón de panalización con predominio basal y subpleural, sin otra causa identificable. ¿Cuál es el diagnóstico más probable y el hallazgo tomográfico característico que apoya este diagnóstico?",
    opciones: {
      A: "Fibrosis pulmonar idiopática; panalización basal y subpleural (patrón de neumonía intersticial usual)",
      B: "Neumonía adquirida en la comunidad, dado que la tos y la disnea son suficientes para ese diagnóstico sin considerar el patrón radiológico específico",
      C: "El patrón de panalización en tomografía no tiene ninguna relevancia diagnóstica en la evaluación de enfermedad pulmonar intersticial",
      D: "La fibrosis pulmonar idiopática es más común en pacientes jóvenes sin antecedente de tabaquismo",
      E: "El diagnóstico de fibrosis pulmonar idiopática requiere obligatoriamente biopsia pulmonar quirúrgica en todos los casos, independientemente de los hallazgos tomográficos",
    },
    respuestaCorrecta: "A",
    explicacion: "El cuadro clínico (disnea progresiva, tos seca crónica, crepitantes tipo velcro en bases) junto con el patrón tomográfico característico de neumonía intersticial usual (NIU) —panalización de predominio basal y subpleural, con posibles bronquiectasias por tracción, sin hallazgos atípicos que sugieran otra causa— es altamente sugestivo de fibrosis pulmonar idiopática, especialmente en un paciente de edad avanzada con antecedente de tabaquismo (un factor de riesgo reconocido) y sin otra causa identificable de enfermedad pulmonar intersticial.",
    justificacionDistractores: {
      B: "El cuadro clínico crónico y progresivo, junto con el patrón tomográfico característico descrito, no es compatible con una neumonía adquirida en la comunidad (que sería un proceso agudo); la evaluación radiológica específica es fundamental para el diagnóstico diferencial.",
      C: "El patrón de panalización en tomografía de alta resolución es precisamente uno de los hallazgos más importantes y específicos para apoyar el diagnóstico de neumonía intersticial usual/fibrosis pulmonar idiopática, con relevancia diagnóstica central.",
      D: "La fibrosis pulmonar idiopática es característicamente una enfermedad de adultos de edad avanzada (generalmente mayores de 60 años), con el tabaquismo como un factor de riesgo reconocido, no una enfermedad típica de pacientes jóvenes sin ese antecedente.",
      E: "Cuando el patrón tomográfico de alta resolución es característico y definitivo de NIU (como en este caso), el diagnóstico puede establecerse sin necesidad de biopsia pulmonar quirúrgica; esta última se reserva para casos con patrones tomográficos atípicos o inciertos.",
    },
    pearls: [
      "La evaluación multidisciplinaria (neumólogo, radiólogo, y patólogo cuando hay biopsia disponible) es el estándar recomendado para el diagnóstico definitivo de fibrosis pulmonar idiopática, dada la complejidad de diferenciarla de otras neumonías intersticiales.",
      "Nintedanib o pirfenidona frenan la caída de la capacidad vital. Nerandomilast se aprobó en Estados Unidos en octubre de 2025, y en diciembre para la fibrosis pulmonar progresiva. La combinación de prednisona, azatioprina y N-acetilcisteína está contraindicada porque aumentó la mortalidad (PANTHER).",
    ],
    referencias: [
      {
        guia: "Idiopathic Pulmonary Fibrosis (an Update) and Progressive Pulmonary Fibrosis in Adults: An Official ATS/ERS/JRS/ALAT Clinical Practice Guideline",
        anio: 2022,
        organizacion: "ATS/ERS/JRS/ALAT",
      },
    ],
  },
  {
    id: "NEUMO-0011",
    especialidad: "Neumología",
    tema: "Apnea obstructiva del sueño",
    nivel: "Básico",
    tipo: "Diagnóstico",
    enunciado: "Paciente con obesidad presenta ronquido intenso, pausas respiratorias observadas por su pareja durante el sueño, y somnolencia diurna excesiva. ¿Cuál es el estudio de referencia para confirmar el diagnóstico de apnea obstructiva del sueño, y qué mide el índice utilizado para clasificar la severidad?",
    opciones: {
      A: "Polisomnografía; eventos de apnea e hipopnea por hora de sueño (IAH)",
      B: "La sola presencia de ronquido, sin ningún estudio adicional, es suficiente para confirmar definitivamente el diagnóstico de apnea obstructiva del sueño",
      C: "La radiografía de tórax es el estudio de referencia para diagnosticar apnea obstructiva del sueño",
      D: "El diagnóstico de apnea obstructiva del sueño no requiere ningún estudio objetivo y se basa exclusivamente en la impresión subjetiva del paciente",
      E: "La espirometría es el estudio confirmatorio principal para el diagnóstico de apnea obstructiva del sueño",
    },
    respuestaCorrecta: "A",
    explicacion: "La polisomnografía (ya sea en laboratorio de sueño o, en casos seleccionados, mediante estudios domiciliarios simplificados) es el estudio de referencia para confirmar el diagnóstico de apnea obstructiva del sueño. Permite calcular el índice de apnea-hipopnea (IAH), que cuantifica el número de eventos respiratorios anormales por hora de sueño, utilizado para clasificar la severidad: leve (5-15 eventos/hora), moderada (15-30), y severa (más de 30).",
    justificacionDistractores: {
      B: "Aunque el ronquido y las pausas respiratorias observadas son síntomas sugestivos importantes, el diagnóstico definitivo y la cuantificación de la severidad requieren confirmación objetiva mediante polisomnografía, no se establece solo con la presencia de ronquido.",
      C: "La radiografía de tórax no tiene un rol en el diagnóstico de apnea obstructiva del sueño, que es un trastorno de la vía aérea superior durante el sueño, evaluado mediante estudios específicos del sueño.",
      D: "El diagnóstico requiere confirmación objetiva mediante estudio de sueño (polisomnografía), no se basa exclusivamente en la impresión subjetiva sin ninguna medición objetiva.",
      E: "La espirometría evalúa la función pulmonar durante la vigilia y no es el estudio confirmatorio para la apnea obstructiva del sueño, que es un trastorno específico de la respiración durante el sueño.",
    },
    pearls: [
      "El cuestionario STOP-BANG es una herramienta de tamizaje clínico ampliamente utilizada para estimar el riesgo de apnea obstructiva del sueño antes de proceder con estudios confirmatorios más formales como la polisomnografía.",
      "Desde diciembre de 2024 la tirzepatida está aprobada en Estados Unidos para la apnea moderada o grave en adultos con obesidad, junto con dieta y ejercicio.",
    ],
    referencias: [
      {
        guia: "Clinical Practice Guideline for Diagnostic Testing for Adult Obstructive Sleep Apnea: An American Academy of Sleep Medicine Clinical Practice Guideline",
        anio: 2017,
        organizacion: "American Academy of Sleep Medicine",
      },
    ],
  },
  {
    id: "NEUMO-0012",
    especialidad: "Neumología",
    tema: "Estado asmático",
    nivel: "Avanzado",
    tipo: "Urgencias",
    enunciado: "Paciente con asma conocida presenta exacerbación severa: dificultad para hablar en oraciones completas, uso de músculos accesorios, frecuencia respiratoria elevada, y saturación de oxígeno de 89%. ¿Cuál es el manejo inicial de esta exacerbación asmática severa?",
    opciones: {
      A: "Salbutamol repetido con ipratropio, oxígeno y corticoide sistémico en la primera hora",
      B: "Salbutamol a demanda y corticoide inhalado en dosis alta",
      C: "Aminofilina IV y oxígeno",
      D: "Ventilación no invasiva como primera medida",
      E: "Salbutamol, oxígeno y amoxicilina-clavulánico",
    },
    respuestaCorrecta: "A",
    explicacion: "El manejo inicial de una exacerbación asmática severa incluye broncodilatador beta-agonista de acción corta en dosis repetidas o nebulización continua, oxígeno suplementario para corregir la hipoxemia, y corticoide sistémico iniciado tempranamente (dado que su efecto antiinflamatorio, aunque no inmediato, es fundamental para revertir el proceso subyacente y prevenir recaídas), con adición de bromuro de ipratropio como broncodilatador adyuvante en exacerbaciones severas, evaluando la respuesta clínica de forma estrecha para decidir sobre escalamiento del tratamiento.",
    justificacionDistractores: {
      B: "En una crisis grave el corticoide debe ser sistémico y el broncodilatador, repetido.",
      C: "Tiene más efectos adversos y no supera a los beta-agonistas.",
      D: "La evidencia en asma es débil y no debe retrasar el tratamiento farmacológico.",
      E: "El antibiótico no se da de rutina: la mayoría de las crisis son virales o alérgicas.",
    },
    pearls: [
      "Un tórax silente (ausencia de sibilancias audibles) en un paciente con exacerbación asmática severa NO es un signo tranquilizador; puede indicar obstrucción tan severa que no hay suficiente flujo de aire para generar sibilancias, siendo un signo de alarma de insuficiencia respiratoria inminente.",
      "GINA 2026 bajó la meta de oxígeno: se inicia si la saturación es menor de 92% y se mantiene entre 92 y 95%. Si no responde en la primera hora, sulfato de magnesio 2 g IV en 20 minutos. Una PaCO2 normal en una crisis grave indica agotamiento.",
    ],
    referencias: [
      {
        guia: "Global Strategy for Asthma Management and Prevention (GINA)",
        anio: 2026,
        organizacion: "GINA",
      },
    ],
  },
];

MedIntBankLoader.registrarLote(PREGUNTAS_NEUMOLOGIA);
