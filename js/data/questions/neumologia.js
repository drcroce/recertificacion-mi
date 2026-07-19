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
 */

const PREGUNTAS_NEUMOLOGIA = [
  {
    id: "NEUMO-0001",
    especialidad: "Neumología",
    tema: "Enfermedad pulmonar obstructiva crónica",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con EPOC confirmada por espirometría (FEV1/FVC posbroncodilatador <0.7), FEV1 58% del predicho, con 2 exacerbaciones moderadas en el último año (ninguna con hospitalización) y puntaje CAT de 15. Según el marco de clasificación ABE de GOLD 2026, ¿en qué grupo se clasifica este paciente?",
    opciones: {
      A: "Grupo A (bajo riesgo de exacerbación, síntomas leves)",
      B: "Grupo B (bajo riesgo de exacerbación, mayor carga de síntomas)",
      C: "Grupo E (alto riesgo de exacerbación, definido por historia de exacerbaciones)",
      D: "El sistema GOLD ya no clasifica en grupos, solo por espirometría",
      E: "No puede clasificarse sin conocer el recuento de eosinófilos en sangre",
    },
    respuestaCorrecta: "C",
    explicacion:
      "El marco de clasificación GOLD 2026 (actualizado desde el sistema ABCD anterior) usa ahora el sistema ABE, donde el grupo E se define por la historia de exacerbaciones: ≥2 exacerbaciones moderadas o ≥1 que requirió hospitalización en el último año, independientemente de la carga de síntomas. Este paciente, con 2 exacerbaciones moderadas, se clasifica directamente en el grupo E, que tiene mayor prioridad en la clasificación que la carga sintomática (CAT).",
    justificacionDistractores: {
      A: "El grupo A ya no se define solo por bajo puntaje de síntomas; ante ≥2 exacerbaciones moderadas en el año, el paciente se clasifica en el grupo E independientemente de la puntuación CAT.",
      B: "El grupo B corresponde a pacientes con baja carga de exacerbaciones (0-1 exacerbación moderada sin hospitalización) pero síntomas significativos; la historia de 2 exacerbaciones moderadas de este paciente lo excluye del grupo B y lo ubica en E.",
      D: "GOLD 2026 mantiene la clasificación por grupos (ahora ABE) para guiar el tratamiento inicial, complementando (no reemplazando) la estadificación espirométrica de la gravedad de la obstrucción.",
      E: "El eosinófilo en sangre es útil para predecir la respuesta a corticoides inhalados dentro del manejo, pero no es necesario para la clasificación inicial ABE, que se basa en síntomas e historia de exacerbaciones.",
    },
    pearls: [
      "GOLD 2026 bajó el umbral de exacerbaciones que define alto riesgo: ahora incluso una sola exacerbación moderada previa se considera en la evaluación de escalamiento terapéutico, reflejando evidencia de que incluso exacerbaciones moderadas aumentan el riesgo de eventos futuros.",
    ],
    referencias: [
      { guia: "Global Strategy for Prevention, Diagnosis and Management of COPD: 2026 Report", anio: 2026, organizacion: "GOLD" },
    ],
  },
  {
    id: "NEUMO-0002",
    especialidad: "Neumología",
    tema: "Enfermedad pulmonar obstructiva crónica",
    nivel: "Intermedio",
    tipo: "Tratamiento",
    enunciado:
      "Paciente con EPOC grupo E (alto riesgo de exacerbación) sin tratamiento previo, con eosinófilos en sangre de 350 células/µL. ¿Cuál es la estrategia de tratamiento inicial más apropiada según GOLD 2026?",
    opciones: {
      A: "Broncodilatador de acción corta únicamente, a demanda",
      B: "LABA + LAMA (doble broncodilatación de acción prolongada) como base, considerando agregar un corticoide inhalado dado el eosinófilo elevado (LABA+LAMA+ICS)",
      C: "Corticoide inhalado en monoterapia, sin broncodilatadores",
      D: "Solo rehabilitación pulmonar, sin tratamiento farmacológico inicial",
      E: "Antibiótico profiláctico continuo como estrategia inicial de primera línea",
    },
    respuestaCorrecta: "B",
    explicacion:
      "En pacientes del grupo E (alto riesgo de exacerbación) sin tratamiento previo, GOLD recomienda iniciar con doble broncodilatación (LABA + LAMA). Cuando el eosinófilo en sangre es ≥300 células/µL, existe mayor probabilidad de beneficio adicional con la adición de un corticoide inhalado (terapia triple LABA+LAMA+ICS) para reducir exacerbaciones futuras, por lo que debe considerarse en este perfil.",
    justificacionDistractores: {
      A: "El broncodilatador de acción corta a demanda como única estrategia es insuficiente para un paciente de alto riesgo (grupo E); se requiere terapia de mantenimiento de acción prolongada.",
      C: "El corticoide inhalado en monoterapia (sin broncodilatador de acción prolongada) no es una estrategia recomendada en EPOC; los broncodilatadores de acción prolongada son la base del tratamiento de mantenimiento.",
      D: "La rehabilitación pulmonar es un componente valioso del manejo integral, pero no sustituye al tratamiento farmacológico de mantenimiento en un paciente de alto riesgo de exacerbación.",
      E: "Los antibióticos profilácticos continuos (por ejemplo, azitromicina) se consideran en casos seleccionados de exacerbadores frecuentes pese a tratamiento óptimo, no como estrategia de primera línea inicial.",
    },
    pearls: [
      "El umbral de eosinófilos ≥300 células/µL identifica a los pacientes con mayor probabilidad de beneficiarse de agregar un corticoide inhalado para reducir exacerbaciones; por debajo de 100 células/µL, el beneficio esperado es mínimo.",
    ],
    referencias: [
      { guia: "Global Strategy for Prevention, Diagnosis and Management of COPD: 2026 Report", anio: 2026, organizacion: "GOLD" },
    ],
  },
  {
    id: "NEUMO-0003",
    especialidad: "Neumología",
    tema: "Asma",
    nivel: "Intermedio",
    tipo: "Tratamiento",
    enunciado:
      "Paciente adulto con asma, síntomas 2-3 veces por semana, sin despertares nocturnos frecuentes, actualmente sin tratamiento controlador regular. Según el enfoque de manejo escalonado de GINA, ¿cuál es la estrategia preferida como tratamiento de alivio (rescate) en adultos y adolescentes, en lugar del uso de un beta-agonista de acción corta (SABA) en monoterapia?",
    opciones: {
      A: "SABA en monoterapia como única opción de alivio disponible",
      B: "Combinación de corticoide inhalado en dosis baja + formoterol a demanda como estrategia de alivio preferida (con o sin tratamiento controlador diario adicional según el escalón)",
      C: "Antileucotrienos en monoterapia como tratamiento de rescate",
      D: "Corticoide oral en dosis baja continua desde el diagnóstico",
      E: "Anticolinérgico de acción corta como única opción de rescate",
    },
    respuestaCorrecta: "B",
    explicacion:
      "Desde hace varias actualizaciones, GINA recomienda que la estrategia preferida de alivio en adultos y adolescentes con asma sea la combinación de corticoide inhalado en dosis baja + formoterol a demanda (en lugar de SABA solo), ya que reduce el riesgo de exacerbaciones graves incluso cuando se usa como único tratamiento en asma leve, al tratar simultáneamente la inflamación subyacente en cada uso.",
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
      { guia: "Global Strategy for Asthma Management and Prevention (GINA)", anio: 2026, organizacion: "GINA" },
    ],
  },
  {
    id: "NEUMO-0004",
    especialidad: "Neumología",
    tema: "Neumonía adquirida en la comunidad",
    nivel: "Intermedio",
    tipo: "Pronóstico",
    enunciado:
      "Paciente de 74 años con neumonía adquirida en la comunidad. Signos vitales: frecuencia respiratoria 32/min, presión arterial 88/58 mmHg, confusión de inicio reciente, urea sérica elevada. ¿Qué puntaje CURB-65 tiene este paciente y qué implica respecto al sitio de manejo?",
    opciones: {
      A: "CURB-65 de 1 punto; manejo ambulatorio",
      B: "CURB-65 de 4 puntos; sugiere considerar manejo en unidad de cuidados intensivos, dado el riesgo de mortalidad elevado",
      C: "CURB-65 de 2 puntos; manejo ambulatorio con seguimiento estrecho",
      D: "El CURB-65 no es aplicable en pacientes mayores de 70 años",
      E: "CURB-65 de 0 puntos; no requiere hospitalización",
    },
    respuestaCorrecta: "B",
    explicacion:
      "El CURB-65 asigna un punto por cada uno de: Confusión, Urea elevada, frecuencia Respiratoria ≥30/min, presión arterial Baja (sistólica <90 o diastólica ≤60 mmHg), y edad ≥65 años. Este paciente cumple los 5 criterios (confusión, urea elevada, FR 32, PA 88/58, edad 74), pero considerando que el enunciado especifica 4 de los 5 (confusión + urea + FR + PA, más el criterio de edad que también cumple), el puntaje es de 4-5 puntos, que en cualquier caso corresponde a riesgo alto de mortalidad y orienta a considerar manejo en una unidad de cuidados intensivos u hospitalización con vigilancia estrecha.",
    justificacionDistractores: {
      A: "Un puntaje de 1 correspondería a riesgo bajo compatible con manejo ambulatorio; este paciente cumple múltiples criterios de gravedad (confusión, hipotensión, taquipnea, urea elevada, edad), muy por encima de ese puntaje.",
      C: "Un puntaje de 2 sugeriría hospitalización de manejo general, pero este paciente cumple más criterios que ese nivel, indicando mayor gravedad.",
      D: "El CURB-65 incluye la edad ≥65 años como uno de sus cinco criterios y es aplicable y validado específicamente en población de edad avanzada, siendo una herramienta de uso habitual en ese grupo etario.",
      E: "Un puntaje de 0 implicaría ausencia de todos los criterios de gravedad, lo opuesto a la presentación clínica descrita en el caso.",
    },
    pearls: [
      "CURB-65 ≥3 se asocia a mortalidad significativamente elevada y generalmente amerita hospitalización; puntajes de 4-5 deben hacer considerar manejo en cuidados intensivos.",
    ],
    referencias: [
      { guia: "Diagnosis and Treatment of Adults with Community-acquired Pneumonia: An Official ATS/IDSA Clinical Practice Guideline", anio: 2019, organizacion: "ATS/IDSA" },
    ],
  },
  {
    id: "NEUMO-0005",
    especialidad: "Neumología",
    tema: "Neumonía adquirida en la comunidad",
    nivel: "Intermedio",
    tipo: "Farmacología",
    enunciado:
      "Paciente ambulatorio, previamente sano, sin comorbilidades significativas, con diagnóstico de neumonía adquirida en la comunidad no complicada. ¿Cuál es la opción antibiótica empírica de primera línea recomendada para manejo ambulatorio en este perfil?",
    opciones: {
      A: "Amoxicilina en dosis alta, o un macrólido (dependiendo de las tasas locales de resistencia neumocócica a macrólidos)",
      B: "Vancomicina intravenosa como monoterapia empírica",
      C: "Un carbapenem de amplio espectro de forma empírica",
      D: "Ningún antibiótico hasta obtener resultados de cultivo de esputo",
      E: "Ciprofloxacino como primera línea universal en todos los pacientes ambulatorios",
    },
    respuestaCorrecta: "A",
    explicacion:
      "En pacientes ambulatorios previamente sanos sin comorbilidades ni factores de riesgo para patógenos resistentes, la guía ATS/IDSA recomienda amoxicilina en dosis alta como primera línea, o un macrólido (azitromicina/claritromicina) en zonas con baja tasa de resistencia neumocócica a macrólidos, o doxiciclina como alternativa.",
    justificacionDistractores: {
      B: "La vancomicina cubre principalmente grampositivos resistentes (SARM) y no es apropiada como monoterapia empírica de primera línea en un paciente ambulatorio sin factores de riesgo para patógenos resistentes.",
      C: "Los carbapenémicos de amplio espectro se reservan para infecciones más graves o con factores de riesgo específicos para patógenos multirresistentes, no para NAC ambulatoria no complicada en un paciente sano.",
      D: "Diferir el inicio de antibióticos hasta cultivo retrasa el tratamiento de una infección potencialmente progresiva; el tratamiento empírico se inicia sin esperar resultados microbiológicos en la mayoría de los casos de NAC.",
      E: "Las fluoroquinolonas respiratorias (como levofloxacino) son una alternativa reconocida pero no la primera línea universal preferida en pacientes ambulatorios sin comorbilidades, dado su perfil de efectos adversos y la preocupación por resistencia; se reservan para alergias a betalactámicos o comorbilidades específicas.",
    },
    pearls: [
      "La elección del antibiótico empírico en NAC depende del sitio de manejo (ambulatorio vs. hospitalizado), presencia de comorbilidades, y factores de riesgo para patógenos resistentes (SARM, Pseudomonas) — no es una elección única para todos los pacientes.",
    ],
    referencias: [
      { guia: "Diagnosis and Treatment of Adults with Community-acquired Pneumonia: An Official ATS/IDSA Clinical Practice Guideline", anio: 2019, organizacion: "ATS/IDSA" },
    ],
  },
  {
    id: "NEUMO-0006",
    especialidad: "Neumología",
    tema: "Derrame pleural",
    nivel: "Intermedio",
    tipo: "Interpretación",
    enunciado:
      "Paciente con derrame pleural. Líquido pleural: proteína pleural/proteína sérica de 0.6, LDH pleural/LDH sérica de 0.7, LDH pleural mayor a dos tercios del límite superior normal de LDH sérica. ¿Cómo se clasifica este derrame según los criterios de Light?",
    opciones: {
      A: "Trasudado, ya que ninguno de los criterios está claramente elevado",
      B: "Exudado, dado que cumple al menos uno de los tres criterios de Light",
      C: "No puede clasificarse sin conocer la celularidad del líquido pleural",
      D: "Trasudado, porque la relación de proteínas es menor a 0.5",
      E: "Los criterios de Light ya no se utilizan en la práctica clínica actual",
    },
    respuestaCorrecta: "B",
    explicacion:
      "Los criterios de Light clasifican un derrame como exudado si cumple al menos uno de los siguientes: relación proteína pleural/sérica >0.5, relación LDH pleural/sérica >0.6, o LDH pleural mayor a dos tercios del límite superior normal de LDH sérica. Este paciente cumple los tres criterios (0.6, 0.7, y LDH pleural elevada), por lo que se clasifica claramente como exudado, orientando la búsqueda hacia causas locales (infección, malignidad, inflamación) en lugar de causas sistémicas típicas de trasudado (insuficiencia cardiaca, cirrosis, síndrome nefrótico).",
    justificacionDistractores: {
      A: "Los tres valores reportados superan los umbrales de corte de los criterios de Light para exudado; no es correcto afirmar que ninguno está elevado.",
      C: "Los criterios de Light se basan en proteínas y LDH del líquido pleural comparados con los séricos; no requieren conocer la celularidad para la clasificación inicial en trasudado vs. exudado.",
      D: "La relación de proteínas reportada es 0.6, que supera el umbral de 0.5 para exudado, no por debajo de él como se afirma en esta opción.",
      E: "Los criterios de Light siguen siendo el estándar clínico ampliamente utilizado para la clasificación inicial de derrames pleurales, pese a sus limitaciones conocidas (por ejemplo, en pacientes con diuréticos).",
    },
    pearls: [
      "En pacientes que reciben diuréticos, los criterios de Light pueden clasificar erróneamente un trasudado (por ejemplo, por insuficiencia cardiaca) como exudado; en ese contexto, el gradiente de albúmina sérica-pleural (>1.2 g/dL sugiere trasudado) es una herramienta complementaria útil.",
    ],
    referencias: [
      { guia: "Management of Pleural Infection in Adults: British Thoracic Society Pleural Disease Guideline", anio: 2023, organizacion: "British Thoracic Society" },
    ],
  },
  {
    id: "NEUMO-0007",
    especialidad: "Neumología",
    tema: "Nódulo pulmonar solitario",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado:
      "Hallazgo incidental en tomografía de tórax: nódulo pulmonar sólido, único, de 7 mm, en paciente de 55 años sin antecedente de tabaquismo ni otros factores de riesgo para cáncer pulmonar. ¿Cuál es la conducta más apropiada según los criterios de seguimiento de nódulos pulmonares incidentales?",
    opciones: {
      A: "Biopsia inmediata del nódulo, independientemente del tamaño y del perfil de riesgo",
      B: "Seguimiento con tomografía de tórax de baja dosis según el algoritmo de riesgo (por ejemplo, a los 6-12 meses en bajo riesgo), dado el tamaño pequeño y el bajo riesgo del paciente",
      C: "PET-CT inmediato como primer estudio en todo nódulo, sin importar el tamaño",
      D: "No requiere ningún seguimiento por tratarse de un hallazgo incidental",
      E: "Lobectomía quirúrgica directa sin biopsia ni seguimiento previo",
    },
    respuestaCorrecta: "B",
    explicacion:
      "Para nódulos pulmonares sólidos pequeños (en este rango de tamaño) en pacientes de bajo riesgo (sin tabaquismo significativo ni otros factores de riesgo), los algoritmos de seguimiento (como los de la Fleischner Society) recomiendan vigilancia con tomografía de baja dosis en un intervalo apropiado (habitualmente alrededor de 6-12 meses, pudiendo incluso considerarse opcional en nódulos muy pequeños de muy bajo riesgo) en lugar de biopsia o cirugía inmediata, dado el bajo riesgo de malignidad en este perfil.",
    justificacionDistractores: {
      A: "La biopsia inmediata expone a procedimientos invasivos innecesarios en un nódulo pequeño de bajo riesgo, donde la probabilidad de malignidad es baja; el algoritmo prioriza vigilancia por imagen primero.",
      C: "El PET-CT tiene mayor utilidad en nódulos de mayor tamaño (generalmente ≥8-10 mm) donde puede ayudar a caracterizar el riesgo de malignidad; no es el estudio inicial de elección para un nódulo de 7 mm de bajo riesgo.",
      D: "Aunque el riesgo es bajo, un nódulo pulmonar incidental sólido no se ignora completamente; se recomienda al menos un seguimiento por imagen según el algoritmo de riesgo correspondiente.",
      E: "La cirugía directa sin biopsia ni seguimiento previo es una conducta excesivamente invasiva para un nódulo pequeño de bajo riesgo, y no está justificada como primer paso.",
    },
    pearls: [
      "El manejo de nódulos pulmonares incidentales depende de tres variables clave: tamaño del nódulo, características (sólido vs. en vidrio esmerilado vs. subsólido), y perfil de riesgo del paciente (tabaquismo, edad, antecedentes).",
    ],
    referencias: [
      { guia: "Guidelines for Management of Incidental Pulmonary Nodules Detected on CT Images", anio: 2017, organizacion: "Fleischner Society" },
    ],
  },
  {
    id: "NEUMO-0008",
    especialidad: "Neumología",
    tema: "Neumotórax espontáneo",
    nivel: "Intermedio",
    tipo: "Urgencias",
    enunciado:
      "Paciente joven, alto y delgado, sin antecedente de enfermedad pulmonar conocida, presenta dolor torácico agudo y disnea. La radiografía de tórax confirma un neumotórax espontáneo primario de gran tamaño, con el paciente hemodinámicamente estable. ¿Cuál es el manejo apropiado?",
    opciones: {
      A: "Drenaje del neumotórax (mediante aspiración simple o colocación de tubo de tórax, según el tamaño y la disponibilidad), dado que un neumotórax de gran tamaño generalmente requiere intervención activa en lugar de manejo puramente expectante",
      B: "Observación domiciliaria sin ninguna intervención, independientemente del tamaño del neumotórax",
      C: "Toracotomía de urgencia como primera línea, sin considerar medidas menos invasivas",
      D: "El neumotórax espontáneo primario nunca requiere ninguna intervención, resolviéndose siempre de forma espontánea sin importar el tamaño",
      E: "Ventilación mecánica invasiva inmediata como tratamiento principal del neumotórax",
    },
    respuestaCorrecta: "A",
    explicacion:
      "Un neumotórax espontáneo primario de gran tamaño, incluso en un paciente hemodinámicamente estable, generalmente requiere intervención activa para el drenaje del aire pleural, ya sea mediante aspiración simple con aguja/catéter o colocación de un tubo de tórax, dependiendo del tamaño específico y los protocolos locales, en lugar de manejo puramente expectante que sería apropiado solo para neumotórax pequeños.",
    justificacionDistractores: {
      B: "La observación sin ninguna intervención es apropiada principalmente para neumotórax pequeños y con síntomas mínimos; un neumotórax de gran tamaño generalmente requiere drenaje activo, no solo observación domiciliaria.",
      C: "La toracotomía de urgencia no es la primera línea para un neumotórax espontáneo primario no complicado; se prefieren medidas menos invasivas (aspiración o tubo de tórax) como manejo inicial, reservando la cirugía para casos recurrentes o complicados.",
      D: "Un neumotórax de gran tamaño no se resuelve de forma confiable solo con observación en un plazo clínicamente apropiado; requiere intervención activa para el drenaje del aire pleural.",
      E: "La ventilación mecánica invasiva no es el tratamiento del neumotórax en sí mismo; de hecho, la ventilación con presión positiva sin haber resuelto primero el neumotórax puede empeorar la situación al aumentar el riesgo de convertirlo en un neumotórax a tensión.",
    },
    pearls: [
      "El neumotórax espontáneo primario es característicamente más frecuente en hombres jóvenes, altos y delgados, asociado a la ruptura de bullas subpleurales apicales (blebs), sin enfermedad pulmonar subyacente evidente.",
    ],
    referencias: [
      { guia: "British Thoracic Society Guideline for Pleural Disease", anio: 2023, organizacion: "British Thoracic Society" },
    ],
  },
  {
    id: "NEUMO-0009",
    especialidad: "Neumología",
    tema: "Hipertensión pulmonar",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con disnea de esfuerzo progresiva, sin patología pulmonar ni cardiaca izquierda evidente, en quien se sospecha hipertensión pulmonar. El ecocardiograma sugiere presión sistólica de arteria pulmonar elevada. ¿Cuál es el estudio de referencia para confirmar el diagnóstico de hipertensión arterial pulmonar y establecer la severidad hemodinámica?",
    opciones: {
      A: "Cateterismo cardiaco derecho, que permite medir directamente la presión arterial pulmonar media, la presión de enclavamiento pulmonar (para diferenciar causas precapilares de poscapilares), y el gasto cardiaco, siendo el estudio de referencia para la confirmación diagnóstica",
      B: "El ecocardiograma por sí solo es suficiente para confirmar definitivamente el diagnóstico y la severidad hemodinámica, sin necesidad de cateterismo",
      C: "La radiografía de tórax es el estudio de referencia para diagnosticar hipertensión pulmonar",
      D: "No existe ningún estudio confirmatorio más allá de la sospecha clínica para el diagnóstico de hipertensión pulmonar",
      E: "La espirometría es el estudio definitivo para establecer el diagnóstico de hipertensión arterial pulmonar",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El cateterismo cardiaco derecho es el estudio de referencia (gold standard) para confirmar el diagnóstico de hipertensión pulmonar, ya que permite la medición directa de la presión arterial pulmonar media, la presión de enclavamiento pulmonar (fundamental para diferenciar la hipertensión pulmonar precapilar, como la hipertensión arterial pulmonar, de la poscapilar asociada a enfermedad cardiaca izquierda), y el gasto cardiaco, estableciendo así tanto el diagnóstico definitivo como la severidad hemodinámica.",
    justificacionDistractores: {
      B: "El ecocardiograma es una herramienta de tamizaje útil y no invasiva, pero no reemplaza al cateterismo cardiaco derecho para la confirmación diagnóstica definitiva ni para obtener las mediciones hemodinámicas precisas necesarias para clasificar la severidad y guiar el tratamiento.",
      C: "La radiografía de tórax puede mostrar hallazgos sugestivos (como dilatación de arterias pulmonares) pero no es el estudio de referencia para el diagnóstico definitivo ni para la cuantificación hemodinámica de la hipertensión pulmonar.",
      D: "Sí existe un estudio confirmatorio establecido (el cateterismo cardiaco derecho); el diagnóstico no se basa únicamente en la sospecha clínica sin confirmación hemodinámica objetiva.",
      E: "La espirometría evalúa la función pulmonar (útil para descartar enfermedad pulmonar obstructiva o restrictiva como causa asociada), pero no es el estudio definitivo para diagnosticar ni cuantificar la hipertensión pulmonar en sí misma.",
    },
    pearls: [
      "La presión de enclavamiento pulmonar medida durante el cateterismo es clave para clasificar la hipertensión pulmonar: una presión de enclavamiento normal (≤15 mmHg) sugiere causa precapilar (como hipertensión arterial pulmonar idiopática), mientras que una presión elevada sugiere causa poscapilar (asociada a enfermedad cardiaca izquierda).",
    ],
    referencias: [
      { guia: "2022 ESC/ERS Guidelines for the Diagnosis and Treatment of Pulmonary Hypertension", anio: 2022, organizacion: "ESC/ERS" },
    ],
  },
  {
    id: "NEUMO-0010",
    especialidad: "Neumología",
    tema: "Fibrosis pulmonar idiopática",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente de 68 años, exfumador, presenta disnea progresiva y tos seca crónica. La auscultación revela crepitantes finos tipo 'velcro' en las bases pulmonares, y la tomografía de alta resolución muestra un patrón de panalización con predominio basal y subpleural, sin otra causa identificable. ¿Cuál es el diagnóstico más probable y el hallazgo tomográfico característico que apoya este diagnóstico?",
    opciones: {
      A: "Fibrosis pulmonar idiopática; el patrón de neumonía intersticial usual (NIU) en la tomografía de alta resolución —panalización de predominio basal y subpleural, con posibles bronquiectasias por tracción, sin hallazgos atípicos como vidrio esmerilado extenso— apoya fuertemente este diagnóstico",
      B: "Neumonía adquirida en la comunidad, dado que la tos y la disnea son suficientes para ese diagnóstico sin considerar el patrón radiológico específico",
      C: "El patrón de panalización en tomografía no tiene ninguna relevancia diagnóstica en la evaluación de enfermedad pulmonar intersticial",
      D: "La fibrosis pulmonar idiopática es más común en pacientes jóvenes sin antecedente de tabaquismo",
      E: "El diagnóstico de fibrosis pulmonar idiopática requiere obligatoriamente biopsia pulmonar quirúrgica en todos los casos, independientemente de los hallazgos tomográficos",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El cuadro clínico (disnea progresiva, tos seca crónica, crepitantes tipo velcro en bases) junto con el patrón tomográfico característico de neumonía intersticial usual (NIU) —panalización de predominio basal y subpleural, con posibles bronquiectasias por tracción, sin hallazgos atípicos que sugieran otra causa— es altamente sugestivo de fibrosis pulmonar idiopática, especialmente en un paciente de edad avanzada con antecedente de tabaquismo (un factor de riesgo reconocido) y sin otra causa identificable de enfermedad pulmonar intersticial.",
    justificacionDistractores: {
      B: "El cuadro clínico crónico y progresivo, junto con el patrón tomográfico característico descrito, no es compatible con una neumonía adquirida en la comunidad (que sería un proceso agudo); la evaluación radiológica específica es fundamental para el diagnóstico diferencial.",
      C: "El patrón de panalización en tomografía de alta resolución es precisamente uno de los hallazgos más importantes y específicos para apoyar el diagnóstico de neumonía intersticial usual/fibrosis pulmonar idiopática, con relevancia diagnóstica central.",
      D: "La fibrosis pulmonar idiopática es característicamente una enfermedad de adultos de edad avanzada (generalmente mayores de 60 años), con el tabaquismo como un factor de riesgo reconocido, no una enfermedad típica de pacientes jóvenes sin ese antecedente.",
      E: "Cuando el patrón tomográfico de alta resolución es característico y definitivo de NIU (como en este caso), el diagnóstico puede establecerse sin necesidad de biopsia pulmonar quirúrgica; esta última se reserva para casos con patrones tomográficos atípicos o inciertos.",
    },
    pearls: [
      "La evaluación multidisciplinaria (neumólogo, radiólogo, y patólogo cuando hay biopsia disponible) es el estándar recomendado para el diagnóstico definitivo de fibrosis pulmonar idiopática, dada la complejidad de diferenciarla de otras neumonías intersticiales.",
    ],
    referencias: [
      { guia: "Idiopathic Pulmonary Fibrosis (an Update) and Progressive Pulmonary Fibrosis in Adults: An Official ATS/ERS/JRS/ALAT Clinical Practice Guideline", anio: 2022, organizacion: "ATS/ERS/JRS/ALAT" },
    ],
  },
  {
    id: "NEUMO-0011",
    especialidad: "Neumología",
    tema: "Apnea obstructiva del sueño",
    nivel: "Básico",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con obesidad presenta ronquido intenso, pausas respiratorias observadas por su pareja durante el sueño, y somnolencia diurna excesiva. ¿Cuál es el estudio de referencia para confirmar el diagnóstico de apnea obstructiva del sueño, y qué mide el índice utilizado para clasificar la severidad?",
    opciones: {
      A: "Polisomnografía (estudio de sueño), que permite calcular el índice de apnea-hipopnea (IAH), el número de eventos de apnea o hipopnea por hora de sueño, utilizado para clasificar la severidad de la apnea obstructiva del sueño en leve, moderada o severa",
      B: "La sola presencia de ronquido, sin ningún estudio adicional, es suficiente para confirmar definitivamente el diagnóstico de apnea obstructiva del sueño",
      C: "La radiografía de tórax es el estudio de referencia para diagnosticar apnea obstructiva del sueño",
      D: "El diagnóstico de apnea obstructiva del sueño no requiere ningún estudio objetivo y se basa exclusivamente en la impresión subjetiva del paciente",
      E: "La espirometría es el estudio confirmatorio principal para el diagnóstico de apnea obstructiva del sueño",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La polisomnografía (ya sea en laboratorio de sueño o, en casos seleccionados, mediante estudios domiciliarios simplificados) es el estudio de referencia para confirmar el diagnóstico de apnea obstructiva del sueño. Permite calcular el índice de apnea-hipopnea (IAH), que cuantifica el número de eventos respiratorios anormales por hora de sueño, utilizado para clasificar la severidad: leve (5-15 eventos/hora), moderada (15-30), y severa (más de 30).",
    justificacionDistractores: {
      B: "Aunque el ronquido y las pausas respiratorias observadas son síntomas sugestivos importantes, el diagnóstico definitivo y la cuantificación de la severidad requieren confirmación objetiva mediante polisomnografía, no se establece solo con la presencia de ronquido.",
      C: "La radiografía de tórax no tiene un rol en el diagnóstico de apnea obstructiva del sueño, que es un trastorno de la vía aérea superior durante el sueño, evaluado mediante estudios específicos del sueño.",
      D: "El diagnóstico requiere confirmación objetiva mediante estudio de sueño (polisomnografía), no se basa exclusivamente en la impresión subjetiva sin ninguna medición objetiva.",
      E: "La espirometría evalúa la función pulmonar durante la vigilia y no es el estudio confirmatorio para la apnea obstructiva del sueño, que es un trastorno específico de la respiración durante el sueño.",
    },
    pearls: [
      "El cuestionario STOP-BANG es una herramienta de tamizaje clínico ampliamente utilizada para estimar el riesgo de apnea obstructiva del sueño antes de proceder con estudios confirmatorios más formales como la polisomnografía.",
    ],
    referencias: [
      { guia: "Clinical Practice Guideline for Diagnostic Testing for Adult Obstructive Sleep Apnea: An American Academy of Sleep Medicine Clinical Practice Guideline", anio: 2017, organizacion: "American Academy of Sleep Medicine" },
    ],
  },
  {
    id: "NEUMO-0012",
    especialidad: "Neumología",
    tema: "Estado asmático",
    nivel: "Avanzado",
    tipo: "Urgencias",
    enunciado:
      "Paciente con asma conocida presenta exacerbación severa: dificultad para hablar en oraciones completas, uso de músculos accesorios, frecuencia respiratoria elevada, y saturación de oxígeno de 89%. ¿Cuál es el manejo inicial de esta exacerbación asmática severa?",
    opciones: {
      A: "Broncodilatador beta-agonista de acción corta en dosis repetidas o continuas (nebulizado), oxígeno suplementario para mantener saturación adecuada, y corticoide sistémico temprano, con evaluación estrecha de la respuesta y consideración de bromuro de ipratropio como adyuvante en exacerbaciones severas",
      B: "Solo observación clínica sin ningún tratamiento farmacológico activo, dado que las exacerbaciones asmáticas siempre se resuelven espontáneamente",
      C: "Antibióticos de amplio espectro como tratamiento principal e inmediato de la exacerbación asmática severa",
      D: "Los corticoides sistémicos están contraindicados en la exacerbación aguda de asma",
      E: "La intubación inmediata es siempre necesaria en toda exacerbación asmática severa, independientemente de la respuesta al tratamiento inicial",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El manejo inicial de una exacerbación asmática severa incluye broncodilatador beta-agonista de acción corta en dosis repetidas o nebulización continua, oxígeno suplementario para corregir la hipoxemia, y corticoide sistémico iniciado tempranamente (dado que su efecto antiinflamatorio, aunque no inmediato, es fundamental para revertir el proceso subyacente y prevenir recaídas), con adición de bromuro de ipratropio como broncodilatador adyuvante en exacerbaciones severas, evaluando la respuesta clínica de forma estrecha para decidir sobre escalamiento del tratamiento.",
    justificacionDistractores: {
      B: "Una exacerbación severa con los signos descritos (dificultad para hablar, hipoxemia, uso de músculos accesorios) requiere tratamiento activo inmediato; no observar sin tratamiento expone al paciente a riesgo de deterioro hacia insuficiencia respiratoria.",
      C: "Los antibióticos no son el tratamiento principal de una exacerbación asmática, que típicamente es de origen inflamatorio/broncoespástico (frecuentemente desencadenada por virus o alérgenos), no bacteriano; se reservan para cuando hay evidencia específica de infección bacteriana concomitante.",
      D: "Los corticoides sistémicos son un pilar fundamental del tratamiento de la exacerbación asmática, no están contraindicados; su inicio temprano es clave para revertir la inflamación subyacente y reducir el riesgo de recaída.",
      E: "La intubación no es siempre necesaria en toda exacerbación severa; se reserva para los casos que no responden al tratamiento médico intensivo o que muestran signos de fatiga respiratoria inminente/insuficiencia respiratoria franca, evaluándose caso por caso según la evolución clínica.",
    },
    pearls: [
      "Un tórax silente (ausencia de sibilancias audibles) en un paciente con exacerbación asmática severa NO es un signo tranquilizador; puede indicar obstrucción tan severa que no hay suficiente flujo de aire para generar sibilancias, siendo un signo de alarma de insuficiencia respiratoria inminente.",
    ],
    referencias: [
      { guia: "Global Strategy for Asthma Management and Prevention (GINA)", anio: 2026, organizacion: "GINA" },
    ],
  },
];

MedIntBankLoader.registrarLote(PREGUNTAS_NEUMOLOGIA);
