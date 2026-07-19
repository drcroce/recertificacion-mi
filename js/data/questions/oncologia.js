/**
 * data/questions/oncologia.js
 * Referencias: USPSTF 2024 (cáncer de mama), USPSTF 2021 (colorrectal),
 * guías NCCN de neutropenia febril y síndrome de lisis tumoral.
 */

const PREGUNTAS_ONCOLOGIA = [
  {
    id: "ONCO-0001",
    especialidad: "Oncología",
    tema: "Tamizaje de cáncer de mama",
    nivel: "Básico",
    tipo: "Prevención",
    enunciado:
      "Mujer de 42 años, asintomática, sin antecedentes familiares de cáncer de mama ni otros factores de alto riesgo. Según la recomendación actual de la USPSTF, ¿a qué edad debe iniciar el tamizaje mamográfico y con qué frecuencia?",
    opciones: {
      A: "A partir de los 50 años, cada 2 años",
      B: "A partir de los 40 años, cada 2 años, hasta los 74 años",
      C: "A partir de los 30 años, anualmente, de por vida",
      D: "No se recomienda tamizaje mamográfico en mujeres de riesgo promedio a ninguna edad",
      E: "A partir de los 60 años únicamente",
    },
    respuestaCorrecta: "B",
    explicacion:
      "La actualización de la USPSTF recomienda que las mujeres de riesgo promedio inicien el tamizaje mamográfico a los 40 años, con una frecuencia bienal (cada 2 años), continuando hasta los 74 años. Este es un cambio respecto a recomendaciones previas que sugerían iniciar a los 50 años.",
    justificacionDistractores: {
      A: "La recomendación de iniciar a los 50 años corresponde a una versión anterior de la guía; la actualización vigente adelantó el inicio a los 40 años.",
      C: "Iniciar a los 30 años de forma anual y de por vida no corresponde a la recomendación de la USPSTF para mujeres de riesgo promedio; ese patrón se reserva para perfiles de alto riesgo específico bajo protocolos individualizados.",
      D: "El tamizaje mamográfico sí está recomendado en mujeres de riesgo promedio a partir de los 40 años; la afirmación de que no se recomienda tamizaje es incorrecta.",
      E: "Esperar hasta los 60 años para iniciar el tamizaje dejaría sin detección temprana a un rango etario significativo (40-59 años) donde el cáncer de mama también puede presentarse.",
    },
    pearls: [
      "El cambio de la USPSTF adelantando el inicio del tamizaje de 50 a 40 años refleja evidencia de un aumento en la incidencia de cáncer de mama en mujeres más jóvenes.",
    ],
    referencias: [
      { guia: "Final Recommendation Statement: Screening for Breast Cancer", anio: 2024, organizacion: "USPSTF" },
    ],
  },
  {
    id: "ONCO-0002",
    especialidad: "Oncología",
    tema: "Tamizaje de cáncer colorrectal",
    nivel: "Básico",
    tipo: "Prevención",
    enunciado:
      "Paciente asintomático de 46 años, sin antecedentes personales ni familiares de cáncer colorrectal, pólipos o enfermedad inflamatoria intestinal. ¿Corresponde iniciar tamizaje de cáncer colorrectal en este momento?",
    opciones: {
      A: "No, debe esperar hasta los 50 años según la recomendación vigente",
      B: "Sí, la recomendación actual de tamizaje en adultos de riesgo promedio inicia a los 45 años, por lo que este paciente ya es candidato",
      C: "No, el tamizaje solo está indicado si hay síntomas gastrointestinales presentes",
      D: "Sí, pero únicamente con colonoscopia, siendo esta la única opción de tamizaje aceptada",
      E: "No, el tamizaje de cáncer colorrectal se reserva exclusivamente para pacientes con antecedentes familiares",
    },
    respuestaCorrecta: "B",
    explicacion:
      "La USPSTF actualizó su recomendación para iniciar el tamizaje de cáncer colorrectal en adultos de riesgo promedio a partir de los 45 años (anteriormente 50 años), continuando hasta los 75 años, con decisión individualizada entre los 76-85 años. A los 46 años, este paciente ya es candidato a iniciar el tamizaje.",
    justificacionDistractores: {
      A: "La edad de inicio se adelantó de 50 a 45 años en la actualización vigente de la guía, en respuesta al aumento de incidencia de cáncer colorrectal en adultos más jóvenes.",
      C: "El tamizaje está diseñado precisamente para detectar cáncer colorrectal o lesiones premalignas en personas asintomáticas; esperar a que aparezcan síntomas contradice el propósito del tamizaje.",
      D: "Existen múltiples modalidades de tamizaje aceptadas (colonoscopia, prueba inmunoquímica fecal anual, prueba de ADN fecal combinada, entre otras), no solo la colonoscopia; la elección depende de las preferencias del paciente y disponibilidad.",
      E: "El tamizaje está recomendado en todos los adultos de riesgo promedio a partir de la edad indicada, no exclusivamente en quienes tienen antecedentes familiares (que de hecho requieren protocolos de inicio más temprano, no ausencia de tamizaje en la población general).",
    },
    pearls: [
      "El descenso del umbral de edad de 50 a 45 años para el tamizaje colorrectal refleja el aumento documentado de incidencia de cáncer colorrectal de inicio temprano (early-onset) en las últimas décadas.",
    ],
    referencias: [
      { guia: "Final Recommendation Statement: Screening for Colorectal Cancer", anio: 2021, organizacion: "USPSTF" },
    ],
  },
  {
    id: "ONCO-0003",
    especialidad: "Oncología",
    tema: "Neutropenia febril",
    nivel: "Avanzado",
    tipo: "Urgencias",
    enunciado:
      "Paciente en quimioterapia reciente presenta fiebre de 38.5°C con recuento absoluto de neutrófilos de 400 células/µL. ¿Cuál es la conducta más apropiada?",
    opciones: {
      A: "Manejo ambulatorio sin antibióticos, con reevaluación en 48 horas",
      B: "Iniciar antibióticos empíricos de amplio espectro con cobertura antipseudomónica de forma urgente, tras obtener cultivos, sin esperar su resultado para iniciar tratamiento",
      C: "Esperar el resultado de hemocultivos antes de iniciar cualquier antibiótico",
      D: "Iniciar antivirales empíricos como primera medida, sin cobertura antibacteriana",
      E: "Suspender la quimioterapia es la única medida necesaria, sin requerir tratamiento antimicrobiano",
    },
    respuestaCorrecta: "B",
    explicacion:
      "La neutropenia febril (fiebre con recuento absoluto de neutrófilos <500 células/µL, o <1000 con tendencia a descender) es una urgencia oncológica. Se deben obtener cultivos (hemocultivos y de otros sitios según sospecha clínica) e iniciar antibióticos empíricos de amplio espectro con cobertura antipseudomónica de inmediato, sin esperar los resultados microbiológicos, dado el riesgo de progresión rápida a sepsis en un paciente inmunocomprometido.",
    justificacionDistractores: {
      A: "El manejo ambulatorio sin antibióticos no es apropiado para la mayoría de los episodios de neutropenia febril, que requieren evaluación urgente e inicio de tratamiento antimicrobiano; el manejo ambulatorio se reserva solo para pacientes cuidadosamente seleccionados de bajo riesgo según escalas validadas.",
      C: "Esperar los resultados de cultivos antes de iniciar antibióticos retrasa peligrosamente el tratamiento en un paciente con alto riesgo de deterioro séptico rápido; los antibióticos empíricos se inician de inmediato tras obtener las muestras.",
      D: "La cobertura antibacteriana empírica de amplio espectro es la prioridad inicial en neutropenia febril; los antivirales se consideran según sospecha clínica específica, no como estrategia inicial sin cobertura antibacteriana.",
      E: "Suspender la quimioterapia no trata la infección subyacente que puede estar causando la fiebre; se requiere tratamiento antimicrobiano activo independientemente de la decisión sobre continuar o pausar la quimioterapia.",
    },
    pearls: [
      "La neutropenia febril es una urgencia médica: el objetivo es iniciar antibióticos empíricos dentro de la primera hora de la presentación, similar al enfoque de tiempo crítico en sepsis.",
    ],
    referencias: [
      { guia: "NCCN Clinical Practice Guidelines in Oncology: Prevention and Treatment of Cancer-Related Infections", anio: 2024, organizacion: "NCCN" },
    ],
  },
  {
    id: "ONCO-0004",
    especialidad: "Oncología",
    tema: "Síndrome de lisis tumoral",
    nivel: "Avanzado",
    tipo: "Urgencias",
    enunciado:
      "Paciente con linfoma de alto grado inicia quimioterapia y a las 24 horas presenta hiperkalemia, hiperfosfatemia, hipocalcemia e hiperuricemia, con elevación de creatinina. ¿Cuál es el diagnóstico y la medida preventiva que debió considerarse antes de iniciar el tratamiento en un paciente de alto riesgo?",
    opciones: {
      A: "Síndrome de lisis tumoral; la profilaxis con hidratación agresiva y un hipouricemiante (alopurinol o rasburicasa según el riesgo) antes de iniciar quimioterapia en pacientes de alto riesgo",
      B: "Reacción de hipersensibilidad a la quimioterapia; suspender el fármaco de inmediato sin otra medida",
      C: "Insuficiencia renal aguda por nefrotoxicidad directa del fármaco, sin relación con la lisis celular",
      D: "Síndrome de secreción inadecuada de hormona antidiurética inducido por quimioterapia",
      E: "Ninguna medida preventiva es posible; el síndrome de lisis tumoral no puede anticiparse",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El patrón de hiperkalemia, hiperfosfatemia, hipocalcemia, hiperuricemia y deterioro de función renal poco después de iniciar quimioterapia en una neoplasia de alto recambio celular (como linfoma de alto grado) es característico del síndrome de lisis tumoral, causado por la liberación masiva del contenido intracelular tras la muerte de células tumorales. En pacientes identificados como de alto riesgo antes de iniciar el tratamiento, la profilaxis incluye hidratación intravenosa agresiva y un agente hipouricemiante (alopurinol para riesgo moderado, rasburicasa para riesgo alto), medidas que deben anticiparse antes del inicio de la quimioterapia.",
    justificacionDistractores: {
      B: "El patrón metabólico descrito (hiperkalemia, hiperfosfatemia, hipocalcemia, hiperuricemia) es específico de lisis celular masiva, no del patrón típico de una reacción de hipersensibilidad medicamentosa.",
      C: "Aunque hay deterioro de la función renal, este se explica en el contexto del síndrome de lisis tumoral (por depósito de cristales de ácido úrico y fosfato de calcio en los túbulos renales), no como nefrotoxicidad directa aislada del fármaco.",
      D: "El SIADH causaría hiponatremia como hallazgo característico, no el patrón de alteraciones electrolíticas múltiples (hiperkalemia, hiperfosfatemia, hipocalcemia, hiperuricemia) descrito en este caso.",
      E: "El síndrome de lisis tumoral sí puede anticiparse mediante la estratificación de riesgo previa al tratamiento (según el tipo de neoplasia, carga tumoral y función renal basal), permitiendo instaurar medidas profilácticas antes de iniciar la quimioterapia en pacientes de alto riesgo.",
    },
    pearls: [
      "La regla mnemotécnica de las alteraciones del síndrome de lisis tumoral: hiperkalemia, hiperfosfatemia, hipocalcemia (secundaria a la precipitación de fosfato cálcico) e hiperuricemia — todas resultado de la liberación masiva de contenido intracelular.",
    ],
    referencias: [
      { guia: "Guidelines for the Management of Pediatric and Adult Tumor Lysis Syndrome: An Evidence-Based Review", anio: 2015, organizacion: "British Committee for Standards in Haematology" },
    ],
  },
  {
    id: "ONCO-0005",
    especialidad: "Oncología",
    tema: "Tamizaje de cáncer de cuello uterino",
    nivel: "Básico",
    tipo: "Prevención",
    enunciado:
      "Mujer de 32 años, asintomática, sin antecedentes relevantes, acude para tamizaje de rutina de cáncer de cuello uterino. ¿Cuál es la estrategia de tamizaje preferida según las recomendaciones actuales para su grupo de edad?",
    opciones: {
      A: "Prueba primaria de VPH (virus del papiloma humano) cada 5 años, o citología (Papanicolaou) sola cada 3 años, o co-testing (VPH + citología) cada 5 años, según la disponibilidad y las guías locales",
      B: "Citología anual de por vida, sin posibilidad de espaciar el intervalo bajo ninguna circunstancia",
      C: "No se requiere ningún tamizaje de cáncer de cuello uterino antes de los 40 años bajo ninguna circunstancia",
      D: "La prueba de VPH está contraindicada como estrategia de tamizaje primario en cualquier grupo de edad",
      E: "El tamizaje debe suspenderse permanentemente después de un único resultado normal, sin necesidad de repetirlo nunca más",
    },
    respuestaCorrecta: "A",
    explicacion:
      "Para mujeres de 30 a 65 años (como esta paciente de 32 años), las opciones de tamizaje recomendadas incluyen la prueba primaria de VPH cada 5 años, la citología sola cada 3 años, o el co-testing (combinación de VPH y citología) cada 5 años, permitiendo flexibilidad según la disponibilidad de recursos y las preferencias, todas ellas opciones válidas respaldadas por la evidencia actual.",
    justificacionDistractores: {
      B: "La citología anual de por vida ya no es la recomendación estándar; las guías actuales permiten espaciar los intervalos de tamizaje (cada 3 o 5 años según la modalidad) en mujeres con resultados previos normales, reduciendo estudios innecesarios sin comprometer la detección temprana.",
      C: "El tamizaje de cáncer de cuello uterino se recomienda iniciar generalmente a partir de los 21-25 años (según la guía específica), no se pospone hasta los 40 años en mujeres de riesgo promedio.",
      D: "La prueba de VPH como tamizaje primario es una opción respaldada y recomendada en las guías actuales para el grupo etario de 30-65 años, no está contraindicada.",
      E: "El tamizaje continuo con la periodicidad recomendada se mantiene durante el rango de edad indicado (generalmente hasta los 65 años en mujeres con historial adecuado de tamizaje normal), no se suspende permanentemente tras un único resultado normal.",
    },
    pearls: [
      "La vacunación contra el VPH no elimina la necesidad de continuar con el tamizaje según las guías vigentes, ya que la vacuna no cubre todos los genotipos oncogénicos del virus.",
    ],
    referencias: [
      { guia: "Cervical Cancer: Screening", anio: 2018, organizacion: "USPSTF" },
    ],
  },
  {
    id: "ONCO-0006",
    especialidad: "Oncología",
    tema: "Cáncer de pulmón",
    nivel: "Intermedio",
    tipo: "Prevención",
    enunciado:
      "Paciente de 58 años, fumador activo con 30 paquetes-año de historia tabáquica. ¿Está indicado el tamizaje de cáncer de pulmón en este paciente, y con qué modalidad?",
    opciones: {
      A: "Sí; el tamizaje anual con tomografía computarizada de baja dosis está indicado en adultos de 50-80 años con al menos 20 paquetes-año de historia tabáquica que fuman actualmente o dejaron de fumar en los últimos 15 años",
      B: "No está indicado ningún tamizaje de cáncer de pulmón en fumadores activos bajo ninguna circunstancia",
      C: "La radiografía de tórax anual es la modalidad de tamizaje preferida y recomendada para cáncer de pulmón",
      D: "El tamizaje de cáncer de pulmón solo está indicado en personas que nunca han fumado",
      E: "La citología de esputo es el método de tamizaje de elección para cáncer de pulmón según las guías actuales",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El tamizaje anual con tomografía computarizada de baja dosis está indicado en adultos de 50 a 80 años con una historia tabáquica de al menos 20 paquetes-año, que fuman actualmente o que dejaron de fumar en los últimos 15 años, dado el riesgo elevado de cáncer de pulmón en esta población y la evidencia de que este tamizaje reduce la mortalidad por esta causa. Este paciente, con 30 paquetes-año y tabaquismo activo, cumple claramente los criterios.",
    justificacionDistractores: {
      B: "El tamizaje sí está claramente indicado en fumadores activos con la historia tabáquica descrita, dado el riesgo significativamente elevado de cáncer de pulmón en este grupo específico.",
      C: "La radiografía de tórax no es la modalidad recomendada para el tamizaje de cáncer de pulmón, ya que no ha demostrado el mismo beneficio en reducción de mortalidad que la tomografía de baja dosis en los ensayos clínicos que fundamentan la recomendación actual.",
      D: "El tamizaje está dirigido específicamente a la población de alto riesgo por historia tabáquica significativa (actual o reciente), no a personas que nunca han fumado, que tienen un riesgo basal mucho menor.",
      E: "La citología de esputo no es el método de tamizaje recomendado por las guías actuales para cáncer de pulmón; la tomografía computarizada de baja dosis es la modalidad respaldada por la evidencia.",
    },
    pearls: [
      "El tamizaje de cáncer de pulmón debe discontinuarse cuando la persona ha dejado de fumar por más de 15 años, o cuando desarrolla un problema de salud que limita sustancialmente la esperanza de vida o la capacidad/voluntad de someterse a cirugía pulmonar curativa si se detecta cáncer.",
    ],
    referencias: [
      { guia: "Screening for Lung Cancer", anio: 2021, organizacion: "USPSTF" },
    ],
  },
  {
    id: "ONCO-0007",
    especialidad: "Oncología",
    tema: "Síndrome de vena cava superior",
    nivel: "Avanzado",
    tipo: "Urgencias",
    enunciado:
      "Paciente con cáncer de pulmón conocido presenta edema facial y de miembros superiores, distensión de venas del cuello y la pared torácica superior, y disnea. ¿Cuál es el diagnóstico más probable, y cuál es el abordaje inicial apropiado?",
    opciones: {
      A: "Síndrome de vena cava superior (por compresión u obstrucción tumoral de la vena cava superior); requiere confirmación por imagen (tomografía de tórax con contraste) y manejo según la severidad de los síntomas y la causa subyacente, considerando radioterapia, quimioterapia, o colocación de stent endovascular según el contexto clínico específico",
      B: "El cuadro descrito no tiene relación con la presencia de cáncer de pulmón conocido",
      C: "Insuficiencia cardiaca derecha aislada, sin ninguna relación con el proceso oncológico subyacente",
      D: "No se requiere ninguna evaluación de imagen para confirmar el diagnóstico antes de iniciar tratamiento",
      E: "La anticoagulación en dosis plena es siempre el único tratamiento necesario, independientemente de la causa subyacente del síndrome",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El cuadro de edema facial y de miembros superiores, distensión venosa del cuello y tórax superior, y disnea, en un paciente con cáncer de pulmón conocido, es característico del síndrome de vena cava superior, causado frecuentemente por compresión u obstrucción tumoral directa de la vena cava superior. El manejo inicial incluye confirmación por imagen (tomografía de tórax con contraste) para caracterizar la causa y extensión de la obstrucción, y el tratamiento se individualiza según la severidad de los síntomas y la naturaleza de la causa subyacente, pudiendo incluir radioterapia, quimioterapia dirigida al tumor causante, o colocación de un stent endovascular para alivio sintomático más rápido en casos seleccionados.",
    justificacionDistractores: {
      B: "El síndrome de vena cava superior está directamente relacionado con el proceso tumoral en un porcentaje significativo de casos, siendo el cáncer de pulmón una de las causas más frecuentes por compresión extrínseca o invasión directa de la vena cava.",
      C: "El patrón descrito (edema facial y de miembros superiores con distensión venosa cervical y torácica, no de miembros inferiores) es más característico del síndrome de vena cava superior que de la insuficiencia cardiaca derecha aislada, que generalmente también cursaría con edema de miembros inferiores.",
      D: "La confirmación por imagen (típicamente tomografía de tórax con contraste) es importante para caracterizar la causa, extensión, y planificar el tratamiento apropiado, no se debe omitir la evaluación diagnóstica antes de decidir el manejo específico.",
      E: "La anticoagulación puede ser parte del manejo si hay un componente trombótico asociado (por ejemplo, trombosis relacionada con catéter), pero no es el único tratamiento necesario en todos los casos, particularmente cuando la causa predominante es la compresión tumoral extrínseca, que requiere abordar el tumor subyacente.",
    },
    pearls: [
      "Aunque el síndrome de vena cava superior puede generar preocupación por su presentación dramática, en la mayoría de los casos no oncológicos agudos rápidamente progresivos no constituye una emergencia que requiera tratamiento en minutos, permitiendo tiempo razonable para la confirmación diagnóstica adecuada antes de iniciar el tratamiento específico, salvo en presentaciones con compromiso respiratorio o neurológico significativo.",
    ],
    referencias: [
      { guia: "NCCN Clinical Practice Guidelines in Oncology: Non-Small Cell Lung Cancer", anio: 2024, organizacion: "NCCN" },
    ],
  },
  {
    id: "ONCO-0008",
    especialidad: "Oncología",
    tema: "Compresión medular maligna",
    nivel: "Avanzado",
    tipo: "Urgencias",
    enunciado:
      "Paciente con cáncer de mama metastásico presenta dolor de espalda de inicio subagudo que empeora en decúbito, seguido de debilidad progresiva de miembros inferiores. ¿Cuál es la prioridad diagnóstica y terapéutica inmediata, y por qué el dolor que empeora en decúbito es un dato relevante?",
    opciones: {
      A: "Se debe sospechar compresión medular metastásica; el dolor que empeora característicamente en decúbito (a diferencia del dolor mecánico simple, que suele mejorar con el reposo) es una señal de alarma reconocida que debe motivar evaluación urgente con resonancia magnética y manejo inmediato si se confirma",
      B: "El dolor que empeora en decúbito es típico de un origen mecánico benigno y no requiere ninguna evaluación adicional urgente",
      C: "La debilidad progresiva de miembros inferiores en un paciente oncológico nunca se relaciona con posible compromiso medular",
      D: "El diagnóstico puede diferirse de forma segura hasta la siguiente consulta oncológica programada en varias semanas",
      E: "La resonancia magnética no aporta ninguna información relevante en la evaluación de sospecha de compresión medular",
    },
    respuestaCorrecta: "A",
    explicacion:
      "En un paciente con cáncer metastásico conocido, el dolor de espalda que empeora característicamente en decúbito (a diferencia del dolor mecánico simple, que típicamente mejora con el reposo), especialmente cuando se acompaña de debilidad progresiva, es una señal de alarma reconocida para compresión medular metastásica. Esto debe motivar evaluación urgente con resonancia magnética de la columna y manejo inmediato (corticoides, y definición de radioterapia o cirugía) si se confirma, dado el riesgo de progresión a déficit neurológico irreversible.",
    justificacionDistractores: {
      B: "Es precisamente lo contrario: el dolor que empeora en decúbito (en lugar de mejorar con el reposo, como sería típico de un dolor mecánico simple) es una característica de alarma que sugiere un proceso infiltrativo o compresivo, no un origen mecánico benigno simple.",
      C: "La debilidad progresiva de miembros inferiores en un paciente con cáncer metastásico conocido es precisamente uno de los síntomas de alarma clásicos que debe hacer sospechar activamente compresión medular como diagnóstico a descartar con urgencia.",
      D: "Diferir la evaluación varias semanas en presencia de estos síntomas de alarma expone al paciente a un riesgo significativo de progresión a déficit neurológico irreversible antes de que se implemente el tratamiento apropiado.",
      E: "La resonancia magnética es precisamente el estudio de elección para confirmar o descartar la compresión medular, proporcionando información anatómica detallada sobre la localización y extensión de la compresión, fundamental para planificar el tratamiento.",
    },
    pearls: [
      "El dolor de espalda que empeora en decúbito (a diferencia del dolor mecánico típico que mejora con el reposo) es una característica clínica clave que ayuda a diferenciar un posible proceso infiltrativo/compresivo de un dolor de espalda mecánico simple en el contexto de un paciente oncológico.",
    ],
    referencias: [
      { guia: "NCCN Clinical Practice Guidelines in Oncology: Central Nervous System Cancers", anio: 2024, organizacion: "NCCN" },
    ],
  },
  {
    id: "ONCO-0009",
    especialidad: "Oncología",
    tema: "Cáncer de mama",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Mujer de 45 años detecta una masa mamaria palpable, no dolorosa, de bordes irregulares. La mamografía diagnóstica y la ecografía muestran hallazgos sospechosos (BI-RADS 5). ¿Cuál es el siguiente paso apropiado antes de definir el tratamiento?",
    opciones: {
      A: "Biopsia (habitualmente biopsia con aguja gruesa guiada por imagen), para obtener confirmación histológica y caracterización molecular del tumor (receptores hormonales, HER2) antes de definir el plan de tratamiento específico",
      B: "Mastectomía inmediata sin biopsia previa, basándose únicamente en los hallazgos de imagen",
      C: "El resultado BI-RADS 5 no tiene ninguna implicación clínica relevante y no requiere ninguna acción adicional",
      D: "Se debe iniciar quimioterapia empírica sin confirmación histológica del tipo de cáncer",
      E: "La resonancia magnética mamaria reemplaza completamente la necesidad de biopsia para el diagnóstico definitivo",
    },
    respuestaCorrecta: "A",
    explicacion:
      "Ante hallazgos de imagen altamente sospechosos de malignidad (BI-RADS 5, que indica una probabilidad muy alta de malignidad), el siguiente paso apropiado es la biopsia (habitualmente con aguja gruesa guiada por imagen) para obtener confirmación histológica definitiva y caracterización molecular del tumor (estado de receptores de estrógeno, progesterona, y HER2), información fundamental que guía la selección del tratamiento sistémico y local apropiado.",
    justificacionDistractores: {
      B: "La cirugía definitiva (incluyendo mastectomía) no debe realizarse sin confirmación histológica previa mediante biopsia; se requiere el diagnóstico patológico y la caracterización molecular para planificar apropiadamente el tratamiento quirúrgico y sistémico.",
      C: "Un resultado BI-RADS 5 indica una probabilidad muy alta de malignidad (generalmente considerada mayor al 95%) y requiere acción diagnóstica inmediata (biopsia), no se ignora ni se considera irrelevante.",
      D: "Iniciar quimioterapia sin confirmación histológica del tipo específico de cáncer y sus características moleculares no es una práctica apropiada, ya que el tratamiento sistémico se selecciona específicamente según estas características (por ejemplo, terapia hormonal si hay receptores hormonales positivos, terapia anti-HER2 si está sobreexpresado).",
      E: "La resonancia magnética mamaria puede ser un estudio de imagen adicional en ciertos contextos, pero no reemplaza a la biopsia para el diagnóstico histológico definitivo, que requiere obtención de tejido para análisis patológico.",
    },
    pearls: [
      "La caracterización molecular del cáncer de mama (receptores hormonales y HER2) obtenida de la biopsia es fundamental para clasificar el subtipo tumoral y seleccionar el tratamiento sistémico apropiado, siendo tan importante como el diagnóstico histológico de malignidad en sí mismo.",
    ],
    referencias: [
      { guia: "NCCN Clinical Practice Guidelines in Oncology: Breast Cancer", anio: 2024, organizacion: "NCCN" },
    ],
  },
  {
    id: "ONCO-0010",
    especialidad: "Oncología",
    tema: "Cáncer colorrectal",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente de 62 años con cáncer colorrectal confirmado por colonoscopia y biopsia. ¿Qué estudio adicional es fundamental para completar la estadificación antes de definir el plan de tratamiento, y qué marcador tumoral, aunque no diagnóstico, es útil para el seguimiento?",
    opciones: {
      A: "Tomografía computarizada de tórax, abdomen y pelvis para evaluar la extensión locorregional y descartar metástasis a distancia; el antígeno carcinoembrionario (CEA) es un marcador tumoral útil para el seguimiento post-tratamiento, aunque no es diagnóstico ni específico para el cribado inicial",
      B: "No se requiere ningún estudio de imagen adicional una vez confirmado el diagnóstico histológico por colonoscopia",
      C: "El CEA es un marcador diagnóstico definitivo y suficiente para confirmar por sí solo la presencia de cáncer colorrectal, sin necesidad de biopsia",
      D: "La resonancia magnética cerebral es el estudio de estadificación obligatorio en todos los casos de cáncer colorrectal, independientemente de los síntomas",
      E: "La estadificación no tiene ninguna influencia en la elección del tratamiento del cáncer colorrectal",
    },
    respuestaCorrecta: "A",
    explicacion:
      "Tras la confirmación histológica del cáncer colorrectal, la tomografía computarizada de tórax, abdomen y pelvis es fundamental para completar la estadificación, evaluando la extensión locorregional y descartando metástasis a distancia (frecuentemente hepáticas o pulmonares), información que influye directamente en la planificación del tratamiento (quirúrgico, sistémico, o combinado). El antígeno carcinoembrionario (CEA) es un marcador tumoral útil principalmente para el seguimiento después del tratamiento (detectando recurrencia), no como herramienta diagnóstica o de cribado inicial, dado que carece de la sensibilidad y especificidad necesarias para ese propósito.",
    justificacionDistractores: {
      B: "La estadificación con estudios de imagen es un paso fundamental después de la confirmación histológica, ya que determina la extensión de la enfermedad y guía directamente las decisiones de tratamiento; no debe omitirse.",
      C: "El CEA no es un marcador diagnóstico definitivo por sí solo; puede estar elevado en diversas condiciones no malignas y algunos cánceres colorrectales pueden no elevarlo significativamente, por lo que el diagnóstico siempre requiere confirmación histológica mediante biopsia.",
      D: "La resonancia magnética cerebral no es un estudio de estadificación obligatorio de rutina en todos los casos de cáncer colorrectal; se reserva para cuando hay síntomas neurológicos específicos que sugieran metástasis cerebral, que no es un sitio de diseminación típico de rutina para este cáncer.",
      E: "La estadificación tiene una influencia directa y fundamental en la elección del tratamiento del cáncer colorrectal, determinando si se requiere cirugía sola, terapia neoadyuvante/adyuvante, o manejo de enfermedad metastásica con intención paliativa o, en casos seleccionados, potencialmente curativa (por ejemplo, resección de metástasis hepáticas aisladas).",
    },
    pearls: [
      "Un nivel de CEA preoperatorio elevado que no se normaliza después de la resección quirúrgica completa del tumor sugiere la posibilidad de enfermedad residual o metastásica no detectada, siendo útil para orientar estudios adicionales.",
    ],
    referencias: [
      { guia: "NCCN Clinical Practice Guidelines in Oncology: Colon Cancer", anio: 2024, organizacion: "NCCN" },
    ],
  },
  {
    id: "ONCO-0011",
    especialidad: "Oncología",
    tema: "Cuidados paliativos oncológicos",
    nivel: "Básico",
    tipo: "Tratamiento",
    enunciado:
      "Paciente con cáncer metastásico de reciente diagnóstico, que continuará recibiendo tratamiento oncológico activo dirigido a la enfermedad. ¿Cuál es el enfoque actual recomendado respecto al momento de integración de los cuidados paliativos en su manejo?",
    opciones: {
      A: "Los cuidados paliativos deben integrarse tempranamente junto con el tratamiento oncológico activo, no reservarse exclusivamente para la fase terminal de la enfermedad, dado que la evidencia muestra beneficios en calidad de vida y, en algunos estudios, incluso en supervivencia",
      B: "Los cuidados paliativos solo deben iniciarse cuando se suspende definitivamente todo tratamiento oncológico activo dirigido a la enfermedad",
      C: "Los cuidados paliativos son equivalentes y intercambiables con los cuidados de hospicio exclusivamente terminales, sin ninguna diferencia conceptual",
      D: "La integración temprana de cuidados paliativos empeora los desenlaces oncológicos y debe evitarse mientras el paciente reciba tratamiento activo",
      E: "Los cuidados paliativos se limitan exclusivamente al manejo del dolor, sin abordar otros aspectos de la atención del paciente oncológico",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El enfoque actual respaldado por la evidencia es la integración temprana de los cuidados paliativos junto con el tratamiento oncológico activo (no de forma secuencial o solo al final de la vida), dado que estudios han demostrado beneficios en la calidad de vida, el control de síntomas, el manejo del estrés psicológico, y en algunos estudios incluso en la supervivencia, cuando los cuidados paliativos se integran desde etapas tempranas del diagnóstico de cáncer metastásico o avanzado.",
    justificacionDistractores: {
      B: "Esperar a suspender todo tratamiento activo para iniciar cuidados paliativos representa el modelo antiguo y ya superado; el enfoque actual recomienda la integración concurrente y temprana, no secuencial.",
      C: "Los cuidados paliativos son un concepto más amplio que abarca el manejo de síntomas y la calidad de vida en cualquier etapa de una enfermedad grave, mientras que los cuidados de hospicio se refieren específicamente a la atención en la fase terminal cuando se ha suspendido el tratamiento curativo/dirigido a la enfermedad; no son términos equivalentes.",
      D: "La evidencia disponible no respalda que la integración temprana de cuidados paliativos empeore los desenlaces oncológicos; de hecho, varios estudios sugieren beneficios, incluyendo en algunos casos mejoría en la supervivencia, además de la mejoría en calidad de vida.",
      E: "Los cuidados paliativos abordan un espectro amplio de necesidades del paciente oncológico, incluyendo no solo el manejo del dolor sino también otros síntomas físicos, el apoyo psicológico, la comunicación sobre objetivos de cuidado, y el apoyo a la familia, entre otros aspectos.",
    },
    pearls: [
      "Un ensayo clínico influyente en pacientes con cáncer de pulmón metastásico mostró que la integración temprana de cuidados paliativos junto con el tratamiento oncológico estándar se asoció no solo a mejor calidad de vida, sino también a una supervivencia mayor comparada con el tratamiento oncológico estándar solo, cambiando la percepción tradicional de que los cuidados paliativos deben reservarse para el final de la vida.",
    ],
    referencias: [
      { guia: "ASCO Clinical Practice Guideline: Integration of Palliative Care into Standard Oncology Care", anio: 2017, organizacion: "ASCO" },
    ],
  },
  {
    id: "ONCO-0012",
    especialidad: "Oncología",
    tema: "Síndrome de lisis tumoral",
    nivel: "Intermedio",
    tipo: "Prevención",
    enunciado:
      "Paciente con linfoma de alto grado de gran masa tumoral (bulky) va a iniciar quimioterapia. Se le clasifica como de alto riesgo de síndrome de lisis tumoral. ¿Cuál es el agente hipouricemiante preferido para la profilaxis en este contexto de alto riesgo, en comparación con el alopurinol?",
    opciones: {
      A: "Rasburicasa, preferida sobre el alopurinol en pacientes de alto riesgo, dado que además de prevenir la formación de nuevo ácido úrico, también degrada activamente el ácido úrico ya existente, logrando un efecto más rápido y potente en la reducción de sus niveles",
      B: "El alopurinol es siempre preferido sobre la rasburicasa en todos los niveles de riesgo, sin excepción",
      C: "No existe ninguna diferencia en la eficacia entre alopurinol y rasburicasa para la profilaxis del síndrome de lisis tumoral",
      D: "La rasburicasa está indicada únicamente en pacientes de bajo riesgo de síndrome de lisis tumoral",
      E: "Ni el alopurinol ni la rasburicasa tienen ningún rol en la prevención del síndrome de lisis tumoral",
    },
    respuestaCorrecta: "A",
    explicacion:
      "En pacientes de alto riesgo de síndrome de lisis tumoral (como este caso, con linfoma de alto grado y gran masa tumoral), la rasburicasa es el agente hipouricemiante preferido sobre el alopurinol, ya que además de inhibir la formación de nuevo ácido úrico, la rasburicasa degrada activamente (mediante la enzima urato oxidasa recombinante) el ácido úrico ya circulante, logrando una reducción más rápida y potente de sus niveles, lo cual es particularmente relevante en el contexto de alto riesgo donde se anticipa una lisis celular masiva inminente.",
    justificacionDistractores: {
      B: "El alopurinol se reserva típicamente para pacientes de riesgo bajo a intermedio; en pacientes de alto riesgo, la rasburicasa es preferida precisamente por su mecanismo de acción más rápido y potente sobre el ácido úrico ya existente.",
      C: "Sí existe una diferencia relevante en el mecanismo y la rapidez de acción: el alopurinol solo previene la formación de nuevo ácido úrico, mientras que la rasburicasa también degrada activamente el ácido úrico circulante existente, siendo más efectiva en el contexto de alto riesgo con lisis celular inminente o en curso.",
      D: "Es precisamente lo contrario: la rasburicasa se reserva preferentemente para pacientes de alto riesgo de síndrome de lisis tumoral, donde su mecanismo de acción más potente y rápido ofrece mayor beneficio, mientras que el alopurinol suele ser suficiente en riesgo bajo-intermedio.",
      E: "Ambos agentes sí tienen un rol establecido y bien documentado en la prevención del síndrome de lisis tumoral, siendo pilares del manejo profiláctico según el nivel de riesgo del paciente.",
    },
    pearls: [
      "La rasburicasa está contraindicada en pacientes con deficiencia de glucosa-6-fosfato deshidrogenasa (G6PD), ya que puede precipitar hemólisis severa en estos pacientes; se recomienda evaluar este factor de riesgo antes de su administración cuando sea clínicamente relevante.",
    ],
    referencias: [
      { guia: "Guidelines for the Management of Pediatric and Adult Tumor Lysis Syndrome: An Evidence-Based Review", anio: 2015, organizacion: "British Committee for Standards in Haematology" },
    ],
  },
];

MedIntBankLoader.registrarLote(PREGUNTAS_ONCOLOGIA);
