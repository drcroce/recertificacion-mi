/**
 * data/questions/hematologia.js
 * Referencias: ASH guidelines (VTE 2020, transfusión de glóbulos
 * rojos 2025 -confirmar en cada consulta futura-), anemia ferropénica
 * (guías de práctica clínica generales).
 */

const PREGUNTAS_HEMATOLOGIA = [
  {
    id: "HEMA-0001",
    especialidad: "Hematología",
    tema: "Anemia",
    nivel: "Básico",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con anemia microcítica hipocrómica, ferritina sérica baja, e hierro sérico bajo con capacidad total de fijación de hierro elevada. ¿Cuál es el diagnóstico más probable y el siguiente paso apropiado?",
    opciones: {
      A: "Anemia de enfermedad crónica; no requiere estudio adicional",
      B: "Anemia ferropénica; buscar la causa subyacente de la pérdida o déficit de hierro (por ejemplo, sangrado gastrointestinal oculto en un adulto sin causa evidente)",
      C: "Talasemia; iniciar suplementación de hierro sin más evaluación",
      D: "Anemia megaloblástica por déficit de vitamina B12",
      E: "Anemia hemolítica autoinmune",
    },
    respuestaCorrecta: "B",
    explicacion:
      "El patrón de ferritina baja, hierro sérico bajo y capacidad total de fijación de hierro elevada es característico de anemia ferropénica (a diferencia de la anemia de enfermedad crónica, donde la ferritina suele estar normal o elevada y la capacidad de fijación de hierro está baja o normal). En un adulto sin causa evidente de pérdida de hierro, debe buscarse activamente la causa subyacente, siendo el sangrado gastrointestinal oculto una causa importante a descartar, especialmente en hombres y mujeres postmenopáusicas.",
    justificacionDistractores: {
      A: "La anemia de enfermedad crónica típicamente muestra ferritina normal o elevada (reactante de fase aguda) con capacidad de fijación de hierro baja o normal, un patrón opuesto al descrito en este caso.",
      C: "En la talasemia, la ferritina y el hierro sérico suelen ser normales o elevados (no bajos), y el diagnóstico requiere estudios específicos (electroforesis de hemoglobina), no debe tratarse empíricamente con hierro sin confirmar el diagnóstico correcto.",
      D: "El déficit de vitamina B12 causa anemia macrocítica (no microcítica), con un patrón de laboratorio completamente distinto al descrito.",
      E: "La anemia hemolítica autoinmune se caracteriza por signos de hemólisis (reticulocitosis, LDH elevada, haptoglobina baja, bilirrubina indirecta elevada) y prueba de Coombs positiva, no por el patrón de deficiencia de hierro descrito.",
    },
    pearls: [
      "En un hombre adulto o mujer postmenopáusica con anemia ferropénica sin causa evidente (por ejemplo, dietética), siempre debe descartarse una fuente de sangrado gastrointestinal, incluyendo evaluación endoscópica según el contexto clínico.",
    ],
    referencias: [
      { guia: "American Gastroenterological Association Institute Guideline on the Gastrointestinal Evaluation of Iron Deficiency Anemia", anio: 2020, organizacion: "AGA" },
    ],
  },
  {
    id: "HEMA-0002",
    especialidad: "Hematología",
    tema: "Tromboembolismo venoso",
    nivel: "Intermedio",
    tipo: "Tratamiento",
    enunciado:
      "Paciente con trombosis venosa profunda proximal no provocada, sin cáncer activo ni otras contraindicaciones para anticoagulación prolongada. ¿Cuál es la duración mínima recomendada del tratamiento anticoagulante, y qué debe considerarse después de ese período?",
    opciones: {
      A: "Duración fija de 4 semanas en todos los casos, sin reevaluación posterior",
      B: "Al menos 3 meses de anticoagulación, con reevaluación posterior del riesgo de recurrencia frente al riesgo de sangrado para decidir sobre la extensión indefinida del tratamiento, dado que se trata de un evento no provocado",
      C: "Anticoagulación de por vida obligatoria sin posibilidad de reevaluación, independientemente del riesgo de sangrado",
      D: "No requiere anticoagulación si el trombo es proximal, solo si es distal",
      E: "7 días de tratamiento son suficientes en trombosis proximal no provocada",
    },
    respuestaCorrecta: "B",
    explicacion:
      "En trombosis venosa profunda proximal no provocada, se recomienda un mínimo de 3 meses de anticoagulación. Dado que se trata de un evento no provocado (mayor riesgo de recurrencia que los eventos provocados por factores transitorios), debe reevaluarse después de ese período si el paciente es candidato a anticoagulación extendida indefinida, balanceando el riesgo de recurrencia trombótica contra el riesgo de sangrado del tratamiento prolongado.",
    justificacionDistractores: {
      A: "Una duración fija de solo 4 semanas es insuficiente para trombosis venosa profunda proximal; el mínimo recomendado es de 3 meses.",
      C: "La anticoagulación de por vida no es 'obligatoria sin reevaluación'; la decisión de extenderla indefinidamente debe individualizarse balanceando riesgo de recurrencia y de sangrado, no aplicarse de forma automática sin considerar el perfil del paciente.",
      D: "La trombosis proximal (venas poplítea, femoral, iliaca) tiene mayor riesgo embólico que la distal y sí requiere anticoagulación; de hecho, es la distal aislada la que en algunos casos seleccionados puede manejarse de forma diferente.",
      E: "7 días es claramente insuficiente para el tratamiento de una trombosis venosa profunda proximal; el estándar mínimo es de 3 meses.",
    },
    pearls: [
      "Los eventos trombóticos 'no provocados' (sin un factor de riesgo transitorio claro identificable) tienen mayor tasa de recurrencia tras suspender la anticoagulación que los 'provocados', lo cual influye directamente en la decisión de extender el tratamiento.",
    ],
    referencias: [
      { guia: "American Society of Hematology 2020 Guidelines for Management of Venous Thromboembolism: Treatment of Deep Vein Thrombosis and Pulmonary Embolism", anio: 2020, organizacion: "ASH" },
    ],
  },
  {
    id: "HEMA-0003",
    especialidad: "Hematología",
    tema: "Transfusión sanguínea",
    nivel: "Intermedio",
    tipo: "Tratamiento",
    enunciado:
      "Paciente hospitalizado, hemodinámicamente estable, sin cardiopatía isquémica activa ni sangrado agudo, con hemoglobina de 7.2 g/dL en un control de rutina. ¿Cuál es la conducta más apropiada respecto a la transfusión de glóbulos rojos según el enfoque restrictivo actual?",
    opciones: {
      A: "Transfundir de inmediato hasta alcanzar una hemoglobina mayor a 10 g/dL",
      B: "En general, puede mantenerse una estrategia restrictiva (umbral transfusional habitual alrededor de 7 g/dL en la mayoría de los pacientes estables), transfundiendo solo si hay síntomas de anemia significativa o el valor desciende por debajo del umbral, más que corrigiendo un número aislado",
      C: "No transfundir bajo ninguna circunstancia mientras la hemoglobina sea mayor a 5 g/dL",
      D: "Transfundir siempre 4 unidades de glóbulos rojos independientemente del contexto clínico",
      E: "La decisión de transfundir debe basarse únicamente en el valor de hemoglobina, sin considerar el contexto clínico del paciente",
    },
    respuestaCorrecta: "B",
    explicacion:
      "La evidencia actual respalda una estrategia transfusional restrictiva en la mayoría de los pacientes hospitalizados estables, con un umbral habitual alrededor de 7 g/dL (pudiendo ser algo más alto, cercano a 8 g/dL, en contextos específicos como cirugía cardiaca u ortopédica), transfundiendo según la combinación de valor de hemoglobina y contexto clínico (síntomas, comorbilidades) más que como una corrección automática de un número aislado.",
    justificacionDistractores: {
      A: "Transfundir de rutina hasta superar 10 g/dL corresponde a una estrategia liberal, que la evidencia actual no respalda como superior a la restrictiva en la mayoría de los pacientes estables, y expone a riesgos innecesarios asociados a la transfusión.",
      C: "Establecer un umbral tan bajo como 5 g/dL sin excepciones no refleja las guías actuales, que consideran también la presencia de síntomas y comorbilidades, no solo un número absoluto extremo.",
      D: "Transfundir un número fijo de unidades sin relación al contexto clínico específico del paciente no es una práctica basada en evidencia; la cantidad a transfundir depende de la respuesta clínica y el objetivo terapéutico individualizado.",
      E: "La decisión transfusional integra tanto el valor de hemoglobina como el contexto clínico (síntomas de anemia, comorbilidades cardiovasculares, sangrado activo), no debe basarse en un número aislado sin contexto.",
    },
    pearls: [
      "La estrategia restrictiva de transfusión ha demostrado ser al menos igual de segura (y en algunos contextos superior) que la estrategia liberal, reduciendo la exposición innecesaria a los riesgos asociados a la transfusión de hemoderivados.",
    ],
    referencias: [
      { guia: "Red Blood Cell Transfusion: 2023 AABB International Guidelines", anio: 2023, organizacion: "AABB" },
    ],
  },
  {
    id: "HEMA-0004",
    especialidad: "Hematología",
    tema: "Púrpura trombocitopénica inmune",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con trombocitopenia aislada (plaquetas 18,000/µL), sin anemia ni leucopenia, sin esplenomegalia, sin otros hallazgos sistémicos, y frotis de sangre periférica sin esquistocitos. ¿Cuál es el diagnóstico más probable y su naturaleza?",
    opciones: {
      A: "Púrpura trombocitopénica trombótica; requiere plasmaféresis urgente",
      B: "Púrpura trombocitopénica inmune (PTI); diagnóstico de exclusión tras descartar otras causas de trombocitopenia",
      C: "Coagulación intravascular diseminada; iniciar reposición agresiva de factores de coagulación",
      D: "Leucemia aguda; requiere quimioterapia inmediata sin más estudios",
      E: "Anemia hemolítica microangiopática; iniciar tratamiento con eculizumab de inmediato",
    },
    respuestaCorrecta: "B",
    explicacion:
      "La trombocitopenia aislada, sin anemia, sin esquistocitos en el frotis (que descartan microangiopatías trombóticas), sin organomegalia ni otros hallazgos sistémicos, es característica de la púrpura trombocitopénica inmune (PTI), que es un diagnóstico de exclusión tras descartar otras causas de trombocitopenia (medicamentosa, infecciosa, autoinmune sistémica, neoplásica, microangiopática).",
    justificacionDistractores: {
      A: "La púrpura trombocitopénica trombótica típicamente cursa con anemia hemolítica microangiopática (con esquistocitos presentes en el frotis) además de trombocitopenia, hallazgo ausente en este caso.",
      C: "La coagulación intravascular diseminada se asocia a alteración de múltiples parámetros de coagulación (tiempo de protrombina, fibrinógeno, dímero D) y habitualmente un contexto clínico desencadenante (sepsis, trauma grave), no una trombocitopenia aislada sin otros hallazgos.",
      D: "La leucemia aguda característicamente se presenta con alteraciones en más de una línea celular (anemia, trombocitopenia, y hallazgos en el recuento/frotis de leucocitos como blastos), no con trombocitopenia aislada sin otros hallazgos.",
      E: "La anemia hemolítica microangiopática (como en síndrome hemolítico urémico) requiere evidencia de hemólisis y esquistocitos, ausentes en este caso; el eculizumab no es tratamiento de primera línea sin ese diagnóstico confirmado.",
    },
    pearls: [
      "La PTI es un diagnóstico de exclusión: no existe una prueba confirmatoria específica, por lo que siempre debe descartarse activamente otras causas de trombocitopenia antes de establecer el diagnóstico.",
    ],
    referencias: [
      { guia: "American Society of Hematology 2019 Guidelines for Immune Thrombocytopenia", anio: 2019, organizacion: "ASH" },
    ],
  },
  {
    id: "HEMA-0005",
    especialidad: "Hematología",
    tema: "Mieloma múltiple",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente de 68 años con dolor óseo, anemia, insuficiencia renal, e hipercalcemia. El estudio muestra 15% de células plasmáticas clonales en médula ósea y un pico monoclonal significativo en electroforesis de proteínas séricas. ¿Qué acrónimo agrupa los criterios de daño de órgano que, junto con la clonalidad plasmática, definen el diagnóstico de mieloma múltiple sintomático?",
    opciones: {
      A: "CRAB (hiperCalcemia, insuficiencia Renal, Anemia, lesiones óseas —Bone—), cuya presencia junto con ≥10% de células plasmáticas clonales en médula ósea (o plasmocitoma confirmado por biopsia) establece el diagnóstico de mieloma múltiple sintomático que requiere tratamiento",
      B: "El diagnóstico de mieloma múltiple no requiere ningún criterio de daño de órgano, basta con la presencia de cualquier proteína monoclonal detectable",
      C: "Los criterios diagnósticos de mieloma múltiple son idénticos a los de la gammapatía monoclonal de significado incierto (MGUS)",
      D: "El diagnóstico requiere obligatoriamente la presencia simultánea de los cuatro criterios CRAB, sin excepción",
      E: "La hipercalcemia es el único criterio relevante para el diagnóstico de mieloma múltiple sintomático",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El acrónimo CRAB (hiperCalcemia, insuficiencia Renal, Anemia, lesiones óseas líticas —Bone—) agrupa los criterios clásicos de daño de órgano relacionado con el mieloma. Junto con la evidencia de clonalidad de células plasmáticas (≥10% en médula ósea, o plasmocitoma confirmado por biopsia), la presencia de al menos uno de estos criterios (o de los biomarcadores adicionales definidos por el International Myeloma Working Group) establece el diagnóstico de mieloma múltiple sintomático que requiere iniciar tratamiento, diferenciándolo de la gammapatía monoclonal de significado incierto o el mieloma indolente, que no requieren tratamiento inmediato.",
    justificacionDistractores: {
      B: "El diagnóstico de mieloma múltiple sintomático requiere evidencia de daño de órgano relacionado con la enfermedad (criterios CRAB o biomarcadores específicos), no basta con la sola presencia de una proteína monoclonal, que por sí sola podría corresponder a una gammapatía monoclonal de significado incierto sin necesidad de tratamiento.",
      C: "La MGUS se caracteriza precisamente por la ausencia de criterios CRAB o biomarcadores de daño de órgano; la presencia de estos criterios es lo que distingue al mieloma múltiple sintomático de la MGUS, no son entidades con los mismos criterios diagnósticos.",
      D: "No se requiere la presencia simultánea de los cuatro criterios CRAB; basta con al menos uno de ellos (junto con la clonalidad plasmática) para establecer el diagnóstico de mieloma múltiple sintomático.",
      E: "La hipercalcemia es solo uno de los cuatro criterios CRAB; cualquiera de los otros tres (insuficiencia renal, anemia, o lesiones óseas), o los biomarcadores adicionales del IMWG, también son suficientes para establecer el diagnóstico si están presentes junto con la clonalidad plasmática.",
    },
    pearls: [
      "La actualización 2024 de las guías NCCN incorporó el uso de terapia cuádruple (agregando un cuarto fármaco al esquema tradicional de tres) como tratamiento primario preferido en pacientes candidatos a trasplante autólogo de células madre, y recomienda fuertemente el PET/CT basal, dado su valor tanto diagnóstico como pronóstico.",
    ],
    referencias: [
      { guia: "NCCN Clinical Practice Guidelines in Oncology: Multiple Myeloma", anio: 2024, organizacion: "NCCN" },
    ],
  },
  {
    id: "HEMA-0006",
    especialidad: "Hematología",
    tema: "Leucemia mieloide aguda",
    nivel: "Avanzado",
    tipo: "Urgencias",
    enunciado:
      "Paciente con leucemia mieloide aguda de reciente diagnóstico presenta recuento de leucocitos de 150,000/µL, con síntomas de confusión y disnea. ¿Qué complicación debe sospecharse con máxima urgencia, y cuál es una medida a evitar en su manejo inicial?",
    opciones: {
      A: "Leucostasis (hiperleucocitosis sintomática); requiere manejo urgente (posible leucaféresis, inicio temprano de citorreducción), y debe EVITARSE la transfusión de glóbulos rojos no urgente, ya que puede aumentar la viscosidad sanguínea y empeorar la leucostasis",
      B: "Los síntomas descritos no tienen relación con el recuento de leucocitos extremadamente elevado",
      C: "Se debe transfundir glóbulos rojos de inmediato como primera medida, independientemente del nivel de hemoglobina, para mejorar la oxigenación tisular",
      D: "La leucostasis no es una complicación reconocida de la leucemia mieloide aguda con hiperleucocitosis",
      E: "El manejo de la leucostasis no requiere ninguna medida urgente y puede diferirse varios días sin consecuencias",
    },
    respuestaCorrecta: "A",
    explicacion:
      "Un recuento de leucocitos extremadamente elevado (hiperleucocitosis, generalmente >100,000/µL) con síntomas de compromiso de órganos (confusión por compromiso del sistema nervioso central, disnea por compromiso pulmonar) sugiere leucostasis, una emergencia oncológica causada por la obstrucción de la microcirculación por los blastos leucémicos. El manejo urgente puede incluir leucaféresis e inicio temprano de citorreducción (hidroxiurea o quimioterapia), y se debe evitar la transfusión de glóbulos rojos no urgente, ya que aumentar la viscosidad sanguínea puede empeorar paradójicamente la leucostasis.",
    justificacionDistractores: {
      B: "Los síntomas de confusión y disnea en el contexto de hiperleucocitosis extrema son precisamente las manifestaciones clásicas de leucostasis por obstrucción microvascular, con relación causal directa reconocida.",
      C: "Transfundir glóbulos rojos de forma no urgente en este contexto puede aumentar la viscosidad sanguínea y empeorar la leucostasis; se debe ser cauteloso con las transfusiones en este escenario específico, reservándolas para cuando sean clínicamente indispensables.",
      D: "La leucostasis es una complicación bien reconocida y potencialmente fatal de la hiperleucocitosis en leucemias agudas, particularmente la mieloide, y requiere reconocimiento y manejo urgente.",
      E: "La leucostasis es una verdadera emergencia oncológica que requiere manejo urgente inmediato, no puede diferirse varios días sin riesgo de deterioro clínico significativo o muerte.",
    },
    pearls: [
      "La leucostasis es más frecuente y de mayor riesgo en la leucemia mieloide aguda que en la linfoide, dado el mayor tamaño y la menor deformabilidad de los blastos mieloides comparados con los linfoides.",
    ],
    referencias: [
      { guia: "NCCN Clinical Practice Guidelines in Oncology: Acute Myeloid Leukemia", anio: 2024, organizacion: "NCCN" },
    ],
  },
  {
    id: "HEMA-0007",
    especialidad: "Hematología",
    tema: "Leucemia linfocítica crónica",
    nivel: "Intermedio",
    tipo: "Tratamiento",
    enunciado:
      "Paciente con leucemia linfocítica crónica de reciente diagnóstico, asintomático, con linfocitosis leve y sin citopenias, adenopatías significativas, ni organomegalia. ¿Cuál es la conducta apropiada respecto al inicio de tratamiento?",
    opciones: {
      A: "Observación activa ('watch and wait') sin tratamiento inmediato, ya que el inicio temprano de tratamiento en LLC asintomática de bajo riesgo no ha demostrado beneficio en supervivencia comparado con diferir el tratamiento hasta que aparezcan criterios de progresión o síntomas",
      B: "Iniciar quimioinmunoterapia agresiva de inmediato en todo paciente con diagnóstico de LLC, independientemente de la presencia de síntomas o citopenias",
      C: "El trasplante alogénico de células madre es el tratamiento de primera línea en todos los pacientes con LLC de reciente diagnóstico",
      D: "La ausencia de síntomas descarta por completo el diagnóstico de leucemia linfocítica crónica",
      E: "Se debe iniciar un inhibidor de BTK inmediatamente en todos los casos asintomáticos para prevenir la progresión de la enfermedad",
    },
    respuestaCorrecta: "A",
    explicacion:
      "En pacientes con leucemia linfocítica crónica asintomática y de bajo riesgo (sin citopenias significativas, adenopatías voluminosas, organomegalia sintomática, u otros criterios de progresión), la conducta estándar es la observación activa ('watch and wait'), ya que el inicio temprano de tratamiento no ha demostrado mejorar la supervivencia global comparado con diferir el tratamiento hasta que aparezcan indicaciones específicas basadas en síntomas o progresión de la enfermedad.",
    justificacionDistractores: {
      B: "Iniciar tratamiento agresivo de inmediato en todo paciente diagnosticado, independientemente de síntomas o citopenias, contradice el principio establecido de observación activa en la enfermedad asintomática de bajo riesgo.",
      C: "El trasplante alogénico no es el tratamiento de primera línea estándar para la LLC de reciente diagnóstico; se reserva para casos seleccionados de alto riesgo o enfermedad refractaria, después de haber agotado otras líneas de tratamiento.",
      D: "La leucemia linfocítica crónica puede ser completamente asintomática al momento del diagnóstico, identificada incidentalmente por linfocitosis en un hemograma de rutina; la ausencia de síntomas no descarta el diagnóstico.",
      E: "Los inhibidores de BTK y otras terapias dirigidas se reservan para cuando existe indicación de tratamiento (síntomas o progresión), no se inician de rutina en todo paciente asintomático solo para 'prevenir' la progresión, dado que el beneficio de esa estrategia no está establecido.",
    },
    pearls: [
      "El tratamiento de la LLC ha evolucionado significativamente en la última década, con un desplazamiento desde la quimioinmunoterapia tradicional hacia terapias dirigidas (inhibidores de BTK, inhibidores de BCL-2) cuando el tratamiento sí está indicado.",
    ],
    referencias: [
      { guia: "Chronic Lymphocytic Leukemia: 2025 Update on the Epidemiology, Pathogenesis, Diagnosis, and Therapy", anio: 2025, organizacion: "American Journal of Hematology" },
    ],
  },
  {
    id: "HEMA-0008",
    especialidad: "Hematología",
    tema: "Linfoma de Hodgkin",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente joven presenta adenopatía cervical indolora, fiebre, sudoración nocturna, y pérdida de peso. La biopsia ganglionar confirma linfoma de Hodgkin, con células de Reed-Sternberg identificadas. ¿Qué sistema se utiliza para la estadificación, y qué estudio de imagen es fundamental en este proceso?",
    opciones: {
      A: "Sistema de estadificación de Ann Arbor (modificado en la clasificación de Lugano), utilizando la tomografía por emisión de positrones combinada con tomografía computarizada (PET/CT) como estudio fundamental para la estadificación y evaluación de respuesta al tratamiento",
      B: "El linfoma de Hodgkin no requiere ningún sistema formal de estadificación antes de iniciar tratamiento",
      C: "La estadificación se basa exclusivamente en el recuento de leucocitos en sangre periférica, sin necesidad de estudios de imagen",
      D: "La resonancia magnética de cráneo es el estudio de elección para la estadificación inicial del linfoma de Hodgkin en todos los casos",
      E: "Los síntomas B (fiebre, sudoración nocturna, pérdida de peso) no tienen ninguna relevancia para la estadificación o el pronóstico",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El linfoma de Hodgkin se estadifica utilizando el sistema de Ann Arbor (con la modificación de la clasificación de Lugano para linfomas, que incorpora el uso rutinario de PET/CT). El PET/CT es fundamental tanto para la estadificación inicial (identificando la extensión de la enfermedad, incluyendo sitios extraganglionares) como para la evaluación de la respuesta durante y después del tratamiento, siendo una herramienta central en el manejo moderno de esta enfermedad.",
    justificacionDistractores: {
      B: "El linfoma de Hodgkin sí requiere estadificación formal antes de definir el tratamiento, ya que la extensión de la enfermedad (estadio) influye directamente en la elección e intensidad del tratamiento.",
      C: "La estadificación requiere evaluación de la extensión anatómica de la enfermedad mediante estudios de imagen (particularmente PET/CT), no se basa únicamente en el recuento de leucocitos en sangre periférica.",
      D: "La resonancia magnética de cráneo no es el estudio de elección para la estadificación inicial del linfoma de Hodgkin en la mayoría de los casos; el PET/CT de cuerpo completo es el estudio central para evaluar la extensión de la enfermedad.",
      E: "La presencia de síntomas B (fiebre, sudoración nocturna profusa, pérdida de peso significativa) es un componente relevante de la estadificación (se agrega la designación 'B' al estadio) y tiene implicaciones pronósticas y terapéuticas.",
    },
    pearls: [
      "La presencia de células de Reed-Sternberg (células grandes binucleadas, con apariencia característica en 'ojos de búho') en la biopsia es el hallazgo histopatológico distintivo que confirma el diagnóstico de linfoma de Hodgkin clásico.",
    ],
    referencias: [
      { guia: "NCCN Clinical Practice Guidelines in Oncology: Hodgkin Lymphoma", anio: 2024, organizacion: "NCCN" },
    ],
  },
  {
    id: "HEMA-0009",
    especialidad: "Hematología",
    tema: "Anemia de células falciformes",
    nivel: "Intermedio",
    tipo: "Urgencias",
    enunciado:
      "Paciente con anemia de células falciformes conocida presenta dolor óseo intenso generalizado, similar a episodios previos de crisis vasooclusiva. ¿Cuál es el pilar del manejo agudo de esta crisis?",
    opciones: {
      A: "Analgesia agresiva y oportuna (frecuentemente con opioides, dado la intensidad del dolor típico de estas crisis), hidratación intravenosa, y oxígeno suplementario si hay hipoxemia, con búsqueda activa de factores precipitantes o complicaciones asociadas (como el síndrome torácico agudo)",
      B: "Los opioides están completamente contraindicados en el manejo del dolor de la crisis vasooclusiva, independientemente de la intensidad",
      C: "La transfusión de intercambio (exanguinotransfusión) es siempre el primer paso obligatorio en toda crisis vasooclusiva no complicada",
      D: "El manejo del dolor debe retrasarse hasta confirmar mediante estudios de imagen que se trata efectivamente de una crisis vasooclusiva",
      E: "La hidroxiurea es el tratamiento del episodio agudo de crisis vasooclusiva",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El pilar del manejo agudo de la crisis vasooclusiva dolorosa en anemia de células falciformes es la analgesia agresiva y oportuna (frecuentemente requiriendo opioides dada la intensidad característica del dolor), junto con hidratación intravenosa y oxígeno suplementario si hay hipoxemia, mientras se investigan activamente posibles factores precipitantes o complicaciones asociadas, como el síndrome torácico agudo, que requiere reconocimiento temprano dado su potencial gravedad.",
    justificacionDistractores: {
      B: "Los opioides no están contraindicados en el manejo de la crisis vasooclusiva; de hecho, son frecuentemente necesarios dada la intensidad severa del dolor característico de estos episodios, y su uso oportuno y adecuado es parte del estándar de manejo.",
      C: "La transfusión de intercambio no es el primer paso obligatorio en toda crisis vasooclusiva no complicada; se reserva para situaciones específicas más graves, como el síndrome torácico agudo severo, el accidente cerebrovascular agudo, o el priapismo refractario.",
      D: "El manejo del dolor no debe retrasarse esperando confirmación por imagen en un paciente con historia conocida de anemia de células falciformes y presentación típica de crisis vasooclusiva; el tratamiento analgésico oportuno es prioritario.",
      E: "La hidroxiurea es un tratamiento preventivo a largo plazo que reduce la frecuencia de crisis vasooclusivas futuras, no es el tratamiento del episodio agudo en curso.",
    },
    pearls: [
      "El síndrome torácico agudo (nuevo infiltrado pulmonar con síntomas respiratorios en un paciente con anemia de células falciformes) es una complicación grave que puede desarrollarse durante una crisis vasooclusiva y requiere vigilancia activa, dado su potencial de progresión rápida y mayor mortalidad asociada.",
    ],
    referencias: [
      { guia: "Evidence-Based Management of Sickle Cell Disease: Expert Panel Report", anio: 2014, organizacion: "National Heart, Lung, and Blood Institute" },
    ],
  },
  {
    id: "HEMA-0010",
    especialidad: "Hematología",
    tema: "Policitemia vera",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente presenta prurito acuagénico (tras el baño), eritromelalgia, y hematocrito elevado de forma persistente. Se sospecha policitemia vera. ¿Qué mutación genética se identifica en la gran mayoría de los casos, y qué complicación debe vigilarse activamente dado el riesgo asociado a esta enfermedad?",
    opciones: {
      A: "Mutación JAK2 (V617F u otras variantes del exón 12), presente en la gran mayoría de los casos de policitemia vera; debe vigilarse activamente el riesgo trombótico (tanto arterial como venoso), que es la principal causa de morbimortalidad en esta enfermedad",
      B: "La policitemia vera no se asocia a ninguna mutación genética identificable en la práctica clínica actual",
      C: "El principal riesgo asociado a la policitemia vera es exclusivamente el sangrado, sin ningún riesgo trombótico relevante",
      D: "La mutación BCR-ABL es la alteración genética característica de la policitemia vera",
      E: "El diagnóstico de policitemia vera excluye por completo la posibilidad de progresión a mielofibrosis o leucemia aguda",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La mutación JAK2 (predominantemente V617F, con una minoría de casos con mutaciones del exón 12) se identifica en la gran mayoría de los pacientes con policitemia vera, siendo un criterio diagnóstico mayor según los criterios de la OMS. El principal riesgo asociado a esta enfermedad es el tromboembólico (tanto arterial como venoso), que constituye la principal causa de morbimortalidad, por lo que el manejo incluye estrategias para reducir este riesgo (flebotomía terapéutica, aspirina en dosis baja, y citorreducción en pacientes de alto riesgo).",
    justificacionDistractores: {
      B: "La mutación JAK2 se identifica en la gran mayoría de los casos de policitemia vera y es un componente central de los criterios diagnósticos actuales de la OMS para esta enfermedad.",
      C: "Aunque el sangrado puede ocurrir (particularmente en casos de trombocitosis extrema con disfunción plaquetaria adquirida), el riesgo trombótico es la complicación predominante y de mayor relevancia clínica en la policitemia vera, no debe minimizarse.",
      D: "La mutación BCR-ABL (cromosoma Filadelfia) es característica de la leucemia mieloide crónica, una neoplasia mieloproliferativa distinta; la policitemia vera se asocia característicamente a la mutación JAK2, no a BCR-ABL.",
      E: "La policitemia vera tiene un riesgo reconocido de progresión a mielofibrosis secundaria o, con menor frecuencia, a leucemia mieloide aguda a lo largo del tiempo; el diagnóstico no excluye esta posibilidad de evolución de la enfermedad.",
    },
    pearls: [
      "El prurito acuagénico (desencadenado característicamente por el contacto con agua, especialmente el baño) es un síntoma relativamente específico y frecuentemente reportado en la policitemia vera, útil como pista clínica en la evaluación.",
    ],
    referencias: [
      { guia: "NCCN Clinical Practice Guidelines in Oncology: Myeloproliferative Neoplasms", anio: 2024, organizacion: "NCCN" },
    ],
  },
  {
    id: "HEMA-0011",
    especialidad: "Hematología",
    tema: "Coagulación intravascular diseminada",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con sepsis severa desarrolla sangrado en múltiples sitios de punción venosa, junto con trombocitopenia progresiva, prolongación del tiempo de protrombina y tiempo de tromboplastina parcial activada, dímero D marcadamente elevado, y fibrinógeno bajo. ¿Cuál es el diagnóstico más probable y el principio fundamental de su manejo?",
    opciones: {
      A: "Coagulación intravascular diseminada (CID); el principio fundamental del manejo es tratar la causa subyacente (en este caso, la sepsis), junto con soporte transfusional dirigido (plaquetas, plasma fresco congelado, crioprecipitado según los déficits específicos) en pacientes con sangrado activo o alto riesgo de sangrado",
      B: "Trombocitopenia inducida por heparina, que se descarta automáticamente sin necesidad de evaluar la exposición previa a heparina",
      C: "El manejo de la CID no requiere abordar la causa subyacente, solo el reemplazo de factores de coagulación",
      D: "La CID se diagnostica exclusivamente por biopsia de médula ósea, sin considerar los hallazgos de laboratorio de coagulación",
      E: "La anticoagulación con heparina en dosis plena es el tratamiento de primera línea en todos los casos de CID, independientemente de si predomina el sangrado o la trombosis",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El patrón de laboratorio descrito (trombocitopenia, prolongación de PT y TTPa, dímero D elevado, fibrinógeno bajo) en el contexto de sepsis severa es característico de coagulación intravascular diseminada. El principio fundamental del manejo es tratar agresivamente la causa subyacente (en este caso, la sepsis), ya que la CID es un síndrome secundario a un proceso desencadenante; el soporte transfusional (plaquetas, plasma fresco congelado, crioprecipitado según los déficits específicos identificados) se reserva para pacientes con sangrado activo clínicamente significativo o alto riesgo de sangrado, no se administra de forma rutinaria solo por anormalidades de laboratorio sin sangrado.",
    justificacionDistractores: {
      B: "La trombocitopenia inducida por heparina requiere evaluar específicamente la exposición previa a heparina y tiene un patrón característico distinto (generalmente sin la coagulopatía de consumo con hipofibrinogenemia marcada descrita en este caso); no se descarta 'automáticamente' sin evaluación, pero el cuadro descrito es más consistente con CID en el contexto de sepsis.",
      C: "Abordar la causa subyacente es precisamente el principio fundamental y prioritario del manejo de la CID; el reemplazo aislado de factores de coagulación sin tratar la causa desencadenante no resuelve el proceso subyacente que perpetúa la coagulopatía.",
      D: "El diagnóstico de CID se basa fundamentalmente en los hallazgos de laboratorio de coagulación (trombocitopenia, alteración de tiempos de coagulación, dímero D elevado, fibrinógeno bajo) en el contexto clínico apropiado, no requiere biopsia de médula ósea para su diagnóstico.",
      E: "La anticoagulación con heparina en dosis plena no es el tratamiento de primera línea en la CID con predominio de sangrado (como en este caso); su uso se considera en presentaciones con predominio trombótico, no en todos los casos indiscriminadamente.",
    },
    pearls: [
      "La CID puede presentarse con un espectro que va desde predominio hemorrágico hasta predominio trombótico, dependiendo de la causa subyacente y la fase del proceso, lo que influye en las decisiones específicas de manejo más allá del principio general de tratar la causa.",
    ],
    referencias: [
      { guia: "Guidance for Diagnosis and Treatment of DIC from Harmonization of the Recommendations from Three Guidelines", anio: 2013, organizacion: "International Society on Thrombosis and Haemostasis" },
    ],
  },
  {
    id: "HEMA-0012",
    especialidad: "Hematología",
    tema: "Anemia megaloblástica",
    nivel: "Básico",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con anemia macrocítica, glositis, y parestesias en manos y pies. El frotis de sangre periférica muestra neutrófilos hipersegmentados. ¿Cuál es la deficiencia más probable, y qué hallazgo neurológico es importante investigar dado que puede ocurrir incluso sin anemia manifiesta?",
    opciones: {
      A: "Deficiencia de vitamina B12; debe investigarse activamente la degeneración combinada subaguda de la médula espinal (afectando los cordones posteriores y laterales), que puede presentarse incluso en ausencia de anemia franca y, si no se trata oportunamente, puede dejar secuelas neurológicas irreversibles",
      B: "Deficiencia de hierro, que característicamente causa anemia macrocítica con neutrófilos hipersegmentados",
      C: "Las manifestaciones neurológicas nunca ocurren en la deficiencia de vitamina B12 sin anemia macrocítica manifiesta y evidente",
      D: "El diagnóstico de deficiencia de vitamina B12 no requiere ninguna investigación de causas subyacentes una vez confirmado el nivel bajo",
      E: "Los neutrófilos hipersegmentados no tienen ninguna relevancia diagnóstica en la evaluación de la anemia macrocítica",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El cuadro de anemia macrocítica con neutrófilos hipersegmentados, glositis, y síntomas neurológicos (parestesias) es característico de la deficiencia de vitamina B12. Es importante investigar activamente la degeneración combinada subaguda de la médula espinal (que afecta los cordones posteriores y laterales, causando alteración de la propiocepción/vibración y signos de neurona motora superior), ya que esta complicación neurológica puede presentarse incluso antes de que se manifieste la anemia franca, y si no se trata oportunamente con reposición de B12, puede dejar secuelas neurológicas permanentes.",
    justificacionDistractores: {
      B: "La deficiencia de hierro causa característicamente anemia microcítica (no macrocítica) y no se asocia a neutrófilos hipersegmentados, que son un hallazgo específico de los estados megaloblásticos por deficiencia de B12 o folato.",
      C: "Es precisamente lo contrario: las manifestaciones neurológicas de la deficiencia de B12 (incluyendo la degeneración combinada subaguda) pueden preceder o incluso ocurrir en ausencia de anemia macrocítica manifiesta, lo que hace importante mantener un alto índice de sospecha clínica independientemente del estado hematológico.",
      D: "Una vez confirmada la deficiencia de B12, sí se recomienda investigar la causa subyacente (por ejemplo, anemia perniciosa por gastritis autoinmune, malabsorción, dieta vegana estricta sin suplementación, entre otras), ya que esto influye en el manejo a largo plazo y la necesidad de suplementación continua.",
      E: "Los neutrófilos hipersegmentados (con 5 o más lóbulos nucleares) son un hallazgo característico y de utilidad diagnóstica en el frotis de sangre periférica de los estados megaloblásticos, incluyendo la deficiencia de vitamina B12.",
    },
    pearls: [
      "A diferencia de la deficiencia de folato, la deficiencia de vitamina B12 puede causar manifestaciones neurológicas significativas (degeneración combinada subaguda); por ello, nunca debe tratarse empíricamente solo con ácido fólico sin descartar o corregir simultáneamente un posible déficit de B12, ya que el folato puede corregir la anemia mientras el daño neurológico subyacente continúa progresando sin ser detectado.",
    ],
    referencias: [
      { guia: "British Society for Haematology Guidelines for the Diagnosis and Management of Cobalamin and Folate Disorders", anio: 2014, organizacion: "British Society for Haematology" },
    ],
  },
];

MedIntBankLoader.registrarLote(PREGUNTAS_HEMATOLOGIA);
