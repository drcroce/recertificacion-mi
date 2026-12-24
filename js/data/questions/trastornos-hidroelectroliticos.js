/**
 * data/questions/trastornos-hidroelectroliticos.js
 * Casos con mecanismo no primariamente hormonal, complementando los
 * ya cubiertos en Nefrología/Endocrinología.
  * Revisión de contenido: diciembre de 2026.
 */

const PREGUNTAS_TRASTORNOS_HIDROELECTROLITICOS = [
  {
    id: "HIDRO-0001",
    especialidad: "Trastornos hidroelectrolíticos",
    tema: "Hipopotasemia",
    nivel: "Intermedio",
    tipo: "Tratamiento",
    enunciado: "Paciente con potasio sérico de 2.8 mEq/L, asintomático desde el punto de vista cardiaco, sin cambios en el ECG. ¿Cuál es el manejo apropiado y qué vía de reposición debe considerarse según la severidad?",
    opciones: {
      A: "Cloruro de potasio 40 mEq IV en 1 hora por vía periférica",
      B: "Potasio oral, con medición y corrección del magnesio",
      C: "Espironolactona sin suplemento de potasio",
      D: "Potasio diluido en dextrosa al 5%",
      E: "Dieta rica en potasio y control en un mes",
    },
    respuestaCorrecta: "B",
    explicacion: "La hipopotasemia moderada (2.8 mEq/L) sin cambios electrocardiográficos puede manejarse con reposición oral si es tolerada, reservando la vía intravenosa para casos más severos, sintomáticos, o cuando la vía oral no sea viable. Es importante evaluar y corregir el magnesio sérico concomitantemente, ya que la hipomagnesemia dificulta la corrección efectiva de la hipopotasemia al promover pérdida renal continua de potasio.",
    justificacionDistractores: {
      A: "Supera la velocidad segura por vía periférica, que es de 10 mEq/h.",
      C: "Ayuda a mantener el potasio, pero no corrige con rapidez un valor de 2.8.",
      D: "La dextrosa estimula la insulina e introduce potasio en la célula: puede bajarlo más.",
      E: "Es insuficiente con 2.8 mEq/L.",
    },
    pearls: [
      "La hipomagnesemia concomitante es una causa frecuente de hipopotasemia refractaria a la reposición: si el potasio no se corrige pese a la reposición adecuada, siempre debe evaluarse y corregirse el magnesio sérico.",
      "Por cada 0.3 mEq/L de descenso faltan unos 100 mEq de potasio corporal. Vía IV si es menor de 2.5, hay cambios en el ECG, arritmia, debilidad marcada o no tolera la vía oral; con monitor si se pasa de 10 mEq/h.",
    ],
    referencias: [
      {
        guia: "New Guidelines for Potassium Replacement in Clinical Practice: A Contemporary Review by the National Council on Potassium in Clinical Practice",
        anio: 2000,
        organizacion: "Archives of Internal Medicine",
      },
      {
        guia: "Potassium Disorders: Hypokalemia and Hyperkalemia",
        organizacion: "Am Fam Physician",
        anio: 2015,
        comentario: "Déficit de 100 mEq por cada 0.3 mEq/L e indicaciones de la vía intravenosa.",
      },
    ],
  },
  {
    id: "HIDRO-0002",
    especialidad: "Trastornos hidroelectrolíticos",
    tema: "Hipercalcemia",
    nivel: "Avanzado",
    tipo: "Urgencias",
    enunciado: "Paciente con cáncer de pulmón conocido presenta calcio sérico corregido de 14.2 mg/dL, confusión, poliuria y deshidratación. ¿Cuál es el pilar inicial del tratamiento de esta hipercalcemia severa sintomática?",
    opciones: {
      A: "Solución salina isotónica IV, seguida de bifosfonato o denosumab",
      B: "Restricción hídrica estricta como primera medida",
      C: "Administración de calcio adicional para estabilizar la membrana celular",
      D: "Diuréticos tiazídicos como primera línea de tratamiento",
      E: "No requiere tratamiento urgente pese a la sintomatología descrita",
    },
    respuestaCorrecta: "A",
    explicacion: "En hipercalcemia severa sintomática (como esta, asociada a malignidad, un mecanismo frecuente de hipercalcemia grave), el pilar inicial del tratamiento es la hidratación intravenosa agresiva con solución salina isotónica, que corrige la deshidratación (frecuentemente presente por la poliuria inducida por la hipercalcemia) y favorece la excreción renal de calcio. Posteriormente se consideran terapias adicionales como bifosfonatos intravenosos o denosumab para un control más sostenido, especialmente en hipercalcemia asociada a malignidad.",
    justificacionDistractores: {
      B: "La restricción hídrica es lo opuesto a la conducta correcta; estos pacientes típicamente están deshidratados (por la poliuria inducida por la hipercalcemia) y requieren hidratación agresiva, no restricción.",
      C: "Administrar calcio adicional empeoraría directamente una hipercalcemia ya peligrosa; esta opción es contraproducente y no tiene ningún rol en el tratamiento de este cuadro.",
      D: "Los diuréticos tiazídicos reducen la excreción renal de calcio y pueden empeorar la hipercalcemia; están contraindicados en este contexto. Los diuréticos de asa, en cambio, pueden considerarse en casos seleccionados tras lograr euvolemia adecuada, no como primera línea antes de la hidratación.",
      E: "Un calcio de 14.2 mg/dL con síntomas neurológicos (confusión) representa una emergencia metabólica que requiere tratamiento urgente para prevenir complicaciones graves, incluyendo arritmias cardiacas y coma.",
    },
    pearls: [
      "La hipercalcemia asociada a malignidad es la causa más común de hipercalcemia severa en pacientes hospitalizados, y puede deberse a metástasis óseas líticas o a la secreción de péptido relacionado con la hormona paratiroidea (PTHrP) por el tumor.",
      "Con más de 14 mg/dL y síntomas, añada calcitonina 4 UI/kg cada 12 horas durante 48-72 horas: actúa en horas mientras empieza a hacer efecto el bifosfonato (2-4 días). La furosemida solo se usa si hay sobrecarga de volumen.",
      "La Endocrine Society sugiere denosumab antes que el bifosfonato IV, con certeza muy baja. La calcitonina se limita a 48-72 horas porque pierde efecto. Si la causa es el calcitriol (linfomas), empiece con corticoides.",
    ],
    referencias: [
      {
        guia: "Treatment of Hypercalcemia of Malignancy in Adults: An Endocrine Society Clinical Practice Guideline",
        organizacion: "Endocrine Society",
        anio: 2023,
      },
    ],
  },
  {
    id: "HIDRO-0003",
    especialidad: "Trastornos hidroelectrolíticos",
    tema: "Hipomagnesemia",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado: "Paciente con hipopotasemia refractaria a la reposición adecuada de potasio presenta también debilidad muscular y temblor. ¿Qué alteración electrolítica adicional debe sospecharse y corregirse para lograr la resolución de la hipopotasemia?",
    opciones: {
      A: "Hipomagnesemia",
      B: "Hipofosfatemia",
      C: "Hipocalcemia",
      D: "Hiponatremia",
      E: "Hiperuricemia",
    },
    respuestaCorrecta: "A",
    explicacion: "La hipomagnesemia debe sospecharse activamente en un paciente con hipopotasemia refractaria a la reposición adecuada de potasio, ya que el magnesio es necesario para el funcionamiento apropiado de la bomba Na+/K+-ATPasa y para prevenir la pérdida renal continua de potasio a través de los canales renales; sin la corrección simultánea de la hipomagnesemia, la hipopotasemia puede persistir pese a una reposición de potasio aparentemente adecuada, siendo esta una causa reconocida y clínicamente importante de hipopotasemia refractaria.",
    justificacionDistractores: {
      B: "Causa debilidad, pero no hipopotasemia resistente.",
      C: "Puede acompañar a la hipomagnesemia, pero no mantiene la pérdida renal de potasio.",
      D: "No impide corregir el potasio.",
      E: "No influye en la excreción de potasio.",
    },
    pearls: [
      "Ante cualquier hipopotasemia que no responda a la reposición adecuada, siempre debe medirse y corregirse el nivel de magnesio sérico antes de continuar escalando la reposición de potasio sin resultado.",
      "El magnesio intracelular bloquea el canal ROMK. Si falta, el potasio se pierde por el túbulo distal. Causas frecuentes: diuréticos, alcohol, diarrea e inhibidores de bomba de protones.",
    ],
    referencias: [
      {
        guia: "Mechanism of Hypokalemia in Magnesium Deficiency",
        organizacion: "J Am Soc Nephrol",
        anio: 2007,
        comentario: "Huang y Kuo. Explica el papel del canal ROMK.",
      },
    ],
  },
  {
    id: "HIDRO-0004",
    especialidad: "Trastornos hidroelectrolíticos",
    tema: "Síndrome de realimentación",
    nivel: "Avanzado",
    tipo: "Prevención",
    enunciado: "Paciente con desnutrición severa crónica (por ejemplo, tras ayuno prolongado o trastorno de la conducta alimentaria) va a iniciar soporte nutricional. ¿Qué complicación metabólica debe anticiparse y prevenirse activamente, y cuál es el principio fundamental del manejo nutricional inicial?",
    opciones: {
      A: "Síndrome de realimentación; empezar con pocas calorías, tiamina y control de fósforo, potasio y magnesio",
      B: "No existe ningún riesgo metabólico asociado al reinicio de la alimentación en pacientes con desnutrición severa",
      C: "El manejo apropiado es iniciar inmediatamente soporte nutricional completo y agresivo con el máximo aporte calórico posible desde el primer día",
      D: "La hipofosfatemia no tiene ninguna relevancia clínica en el contexto de la realimentación tras desnutrición severa",
      E: "El síndrome de realimentación solo puede ocurrir en pacientes pediátricos, no en adultos",
    },
    respuestaCorrecta: "A",
    explicacion: "El síndrome de realimentación es una complicación metabólica potencialmente grave que puede ocurrir al reiniciar el soporte nutricional en pacientes con desnutrición severa crónica, caracterizada principalmente por hipofosfatemia severa (debido al desplazamiento intracelular del fósforo estimulado por la secreción de insulina en respuesta a la reintroducción de carbohidratos), junto con hipopotasemia e hipomagnesemia. El principio fundamental del manejo es iniciar el soporte nutricional de forma gradual y cautelosa, con un aporte calórico inicial limitado que se incrementa progresivamente, en lugar de reiniciar la alimentación completa de forma agresiva e inmediata, junto con monitorización estrecha y reposición electrolítica anticipada o reactiva según los niveles observados.",
    justificacionDistractores: {
      B: "Sí existe un riesgo metabólico bien reconocido y potencialmente grave (el síndrome de realimentación) asociado al reinicio de la alimentación en pacientes con desnutrición severa, siendo esta precisamente la razón por la que se requiere un enfoque cauteloso.",
      C: "Iniciar soporte nutricional completo y agresivo de forma inmediata es precisamente la conducta que debe evitarse en pacientes de alto riesgo, ya que puede precipitar el síndrome de realimentación con sus complicaciones metabólicas potencialmente graves.",
      D: "La hipofosfatemia es precisamente el componente central y más característico del síndrome de realimentación, con relevancia clínica significativa dado su potencial de causar complicaciones cardiacas, respiratorias, y neuromusculares si no se identifica y corrige oportunamente.",
      E: "El síndrome de realimentación puede ocurrir tanto en pacientes pediátricos como en adultos con desnutrición severa subyacente (por diversas causas, incluyendo trastornos de la conducta alimentaria, ayuno prolongado, alcoholismo crónico, entre otras), no es exclusivo de la población pediátrica.",
    },
    pearls: [
      "La monitorización estrecha de electrolitos (fósforo, potasio, magnesio) durante los primeros días de reinicio de la nutrición es esencial en pacientes de alto riesgo, permitiendo la identificación y corrección temprana de las alteraciones antes de que generen complicaciones clínicas significativas.",
      "ASPEN 2020: comenzar con 10-20 kcal/kg en las primeras 24 horas y subir un tercio de la meta cada 1-2 días. Tiamina 100 mg antes de dar glucosa y durante 5-7 días.",
      "ASPEN gradúa la caída de fósforo, potasio o magnesio en los primeros 5 días: leve 10-20%, moderada 20-30%, grave más de 30% o con disfunción de órganos.",
    ],
    referencias: [
      {
        guia: "ASPEN Consensus Recommendations for Refeeding Syndrome",
        anio: 2020,
        organizacion: "American Society for Parenteral and Enteral Nutrition",
      },
    ],
  },
  {
    id: "HIDRO-0005",
    especialidad: "Trastornos hidroelectrolíticos",
    tema: "Hipocalcemia",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado: "Paciente presenta parestesias periorales, espasmo carpopedal, y signo de Chvostek positivo (contracción facial al percutir el nervio facial). El calcio sérico corregido está bajo. ¿Cuál es la causa más común de hipocalcemia adquirida a considerar en un paciente con antecedente de cirugía de cuello, y cuál es el manejo del episodio agudo sintomático?",
    opciones: {
      A: "Hipoparatiroidismo posquirúrgico; gluconato de calcio IV",
      B: "Hipoparatiroidismo posquirúrgico; carbonato de calcio oral",
      C: "Déficit de vitamina D; colecalciferol en dosis altas",
      D: "Seudohipoparatiroidismo; teriparatida",
      E: "Hipoparatiroidismo posquirúrgico; cloruro de calcio en bolo rápido periférico",
    },
    respuestaCorrecta: "A",
    explicacion: "En un paciente con antecedente de cirugía de cuello (particularmente tiroidectomía o cirugía paratiroidea) que desarrolla hipocalcemia con manifestaciones de irritabilidad neuromuscular (parestesias periorales, espasmo carpopedal, signo de Chvostek positivo), el hipoparatiroidismo postquirúrgico (por lesión, remoción inadvertida, o compromiso vascular de las glándulas paratiroides durante la cirugía) es una causa común a considerar. El manejo del episodio agudo sintomático de hipocalcemia incluye la administración de gluconato de calcio intravenoso para revertir rápidamente los síntomas neuromusculares y prevenir complicaciones más graves como el laringoespasmo o las convulsiones.",
    justificacionDistractores: {
      B: "Es insuficiente con tetania. Sirve para el mantenimiento, junto con calcitriol.",
      C: "Es una causa frecuente en general, pero la cirugía de cuello orienta a las paratiroides, y la vitamina D actúa lentamente.",
      D: "Es una resistencia congénita a la PTH.",
      E: "Causa necrosis si se extravasa, y el bolo rápido provoca arritmias.",
    },
    pearls: [
      "El signo de Trousseau (espasmo carpiano inducido al inflar un manguito de presión arterial por encima de la presión sistólica durante varios minutos) es otro hallazgo clásico de irritabilidad neuromuscular en la hipocalcemia, considerado más específico que el signo de Chvostek.",
      "Gluconato de calcio al 10%, 10-20 mL en 10-20 minutos con monitor, y luego infusión. Corrija también el magnesio. Una PTH baja en las primeras 24 horas tras la cirugía orienta al riesgo de hipocalcemia. El corte varía según el laboratorio y la guía.",
    ],
    referencias: [
      {
        guia: "Evaluation and Management of Hypoparathyroidism: Summary Statement and Guidelines from the Second International Workshop",
        organizacion: "J Bone Miner Res",
        anio: 2022,
      },
    ],
  },
  {
    id: "HIDRO-0006",
    especialidad: "Trastornos hidroelectrolíticos",
    tema: "Deficiencia y resistencia a la arginina vasopresina (diabetes insípida)",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado: "Paciente con poliuria intensa de orina diluida, polidipsia y sodio de 146 mEq/L. ¿Cómo se distingue la diabetes insípida central (deficiencia de vasopresina) de la nefrogénica (resistencia a la vasopresina)?",
    opciones: {
      A: "La central concentra la orina con desmopresina; la nefrogénica no",
      B: "La nefrogénica concentra la orina con desmopresina; la central no",
      C: "La central cursa con copeptina alta; la nefrogénica con copeptina baja",
      D: "La central mejora con tiazida y restricción de sodio; la nefrogénica empeora",
      E: "No se distinguen sin resonancia de hipófisis",
    },
    respuestaCorrecta: "A",
    explicacion: "La diferenciación entre diabetes insípida central y nefrogénica se basa fundamentalmente en la respuesta a la administración de desmopresina (un análogo sintético de la hormona antidiurética): en la diabetes insípida central (causada por déficit de producción o secreción de ADH endógena, por ejemplo, por patología hipotálamo-hipofisaria), la administración de desmopresina exógena logra concentrar apropiadamente la orina, mientras que en la diabetes insípida nefrogénica (causada por resistencia renal a la acción de la ADH, por ejemplo, por ciertos fármacos como el litio, o alteraciones genéticas), los riñones no responden adecuadamente incluso con la hormona exógena administrada. Esta distinción es clínicamente relevante porque determina el tratamiento específico apropiado: la desmopresina es efectiva en la forma central pero no en la nefrogénica, que requiere un enfoque terapéutico diferente.",
    justificacionDistractores: {
      B: "Está invertido. En la nefrogénica el riñón no responde a la hormona.",
      C: "Es al revés: la copeptina basal mayor de 21.4 pmol/L indica resistencia a la vasopresina.",
      D: "Esa combinación es el tratamiento de la forma nefrogénica.",
      E: "La resonancia busca la causa de la forma central. La distinción es funcional.",
    },
    pearls: [
      "El litio es una causa farmacológica reconocida y relativamente común de diabetes insípida nefrogénica, siendo relevante investigar el uso de este fármaco (frecuentemente utilizado para trastorno bipolar) en pacientes que desarrollan este cuadro clínico.",
      "Desde 2022 los nombres recomendados son deficiencia de arginina vasopresina (AVP-D) y resistencia a la arginina vasopresina (AVP-R), para evitar confundirla con la diabetes mellitus.",
      "Un sodio de 146 mEq/L o más con orina diluida descarta la polidipsia primaria. En esta última el sodio tiende a estar bajo.",
    ],
    referencias: [
      {
        guia: "Diagnosis and management of central diabetes insipidus in adults",
        organizacion: "Clinical Endocrinology",
        anio: 2019,
        comentario: "Garrahy y colaboradores. DOI 10.1111/cen.13866",
      },
    ],
  },
];

MedIntBankLoader.registrarLote(PREGUNTAS_TRASTORNOS_HIDROELECTROLITICOS);
