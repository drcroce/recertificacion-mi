/**
 * data/questions/trastornos-hidroelectroliticos.js
 * Casos con mecanismo no primariamente hormonal, complementando los
 * ya cubiertos en Nefrología/Endocrinología.
 */

const PREGUNTAS_TRASTORNOS_HIDROELECTROLITICOS = [
  {
    id: "HIDRO-0001",
    especialidad: "Trastornos hidroelectrolíticos",
    tema: "Hipopotasemia",
    nivel: "Intermedio",
    tipo: "Tratamiento",
    enunciado:
      "Paciente con potasio sérico de 2.8 mEq/L, asintomático desde el punto de vista cardiaco, sin cambios en el ECG. ¿Cuál es el manejo apropiado y qué vía de reposición debe considerarse según la severidad?",
    opciones: {
      A: "No requiere reposición, ya que está asintomático",
      B: "Reposición de potasio, preferentemente por vía oral si es tolerada y la severidad lo permite, reservando la vía intravenosa para hipopotasemia más severa, sintomática, o cuando la vía oral no es posible; también debe evaluarse y corregirse el magnesio sérico si está bajo",
      C: "Reposición exclusivamente intravenosa en bolo rápido sin diluir",
      D: "Iniciar un diurético ahorrador de potasio como única medida, sin reposición directa",
      E: "La hipopotasemia leve-moderada no requiere ningún tipo de monitorización posterior",
    },
    respuestaCorrecta: "B",
    explicacion:
      "La hipopotasemia moderada (2.8 mEq/L) sin cambios electrocardiográficos puede manejarse con reposición oral si es tolerada, reservando la vía intravenosa para casos más severos, sintomáticos, o cuando la vía oral no sea viable. Es importante evaluar y corregir el magnesio sérico concomitantemente, ya que la hipomagnesemia dificulta la corrección efectiva de la hipopotasemia al promover pérdida renal continua de potasio.",
    justificacionDistractores: {
      A: "Un potasio de 2.8 mEq/L está significativamente por debajo del rango normal y requiere reposición activa, incluso en ausencia de síntomas cardiacos evidentes, para prevenir complicaciones (arritmias, debilidad muscular) y progresión.",
      C: "El potasio intravenoso en bolo rápido sin diluir es peligroso y puede causar arritmias cardiacas graves; la reposición intravenosa de potasio siempre debe realizarse diluida y a una velocidad de infusión controlada, con monitorización electrocardiográfica si la velocidad es alta.",
      D: "Un diurético ahorrador de potasio puede ser parte de una estrategia a largo plazo en ciertos contextos (por ejemplo, pérdidas renales continuas), pero no reemplaza la reposición directa de potasio en un episodio de hipopotasemia establecida.",
      E: "La hipopotasemia, incluso leve-moderada, requiere monitorización posterior del potasio sérico para confirmar la respuesta adecuada a la reposición y ajustar el tratamiento según sea necesario.",
    },
    pearls: [
      "La hipomagnesemia concomitante es una causa frecuente de hipopotasemia refractaria a la reposición: si el potasio no se corrige pese a la reposición adecuada, siempre debe evaluarse y corregirse el magnesio sérico.",
    ],
    referencias: [
      { guia: "New Guidelines for Potassium Replacement in Clinical Practice: A Contemporary Review by the National Council on Potassium in Clinical Practice", anio: 2000, organizacion: "Archives of Internal Medicine" },
    ],
  },
  {
    id: "HIDRO-0002",
    especialidad: "Trastornos hidroelectrolíticos",
    tema: "Hipercalcemia",
    nivel: "Avanzado",
    tipo: "Urgencias",
    enunciado:
      "Paciente con cáncer de pulmón conocido presenta calcio sérico corregido de 14.2 mg/dL, confusión, poliuria y deshidratación. ¿Cuál es el pilar inicial del tratamiento de esta hipercalcemia severa sintomática?",
    opciones: {
      A: "Hidratación intravenosa agresiva con solución salina isotónica como primera medida, seguida de consideración de otras terapias (como bifosfonatos o denosumab) para el control más sostenido del calcio",
      B: "Restricción hídrica estricta como primera medida",
      C: "Administración de calcio adicional para estabilizar la membrana celular",
      D: "Diuréticos tiazídicos como primera línea de tratamiento",
      E: "No requiere tratamiento urgente pese a la sintomatología descrita",
    },
    respuestaCorrecta: "A",
    explicacion:
      "En hipercalcemia severa sintomática (como esta, asociada a malignidad, un mecanismo frecuente de hipercalcemia grave), el pilar inicial del tratamiento es la hidratación intravenosa agresiva con solución salina isotónica, que corrige la deshidratación (frecuentemente presente por la poliuria inducida por la hipercalcemia) y favorece la excreción renal de calcio. Posteriormente se consideran terapias adicionales como bifosfonatos intravenosos o denosumab para un control más sostenido, especialmente en hipercalcemia asociada a malignidad.",
    justificacionDistractores: {
      B: "La restricción hídrica es lo opuesto a la conducta correcta; estos pacientes típicamente están deshidratados (por la poliuria inducida por la hipercalcemia) y requieren hidratación agresiva, no restricción.",
      C: "Administrar calcio adicional empeoraría directamente una hipercalcemia ya peligrosa; esta opción es contraproducente y no tiene ningún rol en el tratamiento de este cuadro.",
      D: "Los diuréticos tiazídicos reducen la excreción renal de calcio y pueden empeorar la hipercalcemia; están contraindicados en este contexto. Los diuréticos de asa, en cambio, pueden considerarse en casos seleccionados tras lograr euvolemia adecuada, no como primera línea antes de la hidratación.",
      E: "Un calcio de 14.2 mg/dL con síntomas neurológicos (confusión) representa una emergencia metabólica que requiere tratamiento urgente para prevenir complicaciones graves, incluyendo arritmias cardiacas y coma.",
    },
    pearls: [
      "La hipercalcemia asociada a malignidad es la causa más común de hipercalcemia severa en pacientes hospitalizados, y puede deberse a metástasis óseas líticas o a la secreción de péptido relacionado con la hormona paratiroidea (PTHrP) por el tumor.",
    ],
    referencias: [
      { guia: "Treatment of Hypercalcemia of Malignancy in Adults: An Endocrine Society Clinical Practice Guideline", anio: 2022, organizacion: "Endocrine Society" },
    ],
  },
  {
    id: "HIDRO-0003",
    especialidad: "Trastornos hidroelectrolíticos",
    tema: "Hipomagnesemia",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con hipopotasemia refractaria a la reposición adecuada de potasio presenta también debilidad muscular y temblor. ¿Qué alteración electrolítica adicional debe sospecharse y corregirse para lograr la resolución de la hipopotasemia?",
    opciones: {
      A: "Hipomagnesemia; debe sospecharse y corregirse activamente, ya que el magnesio es necesario para el funcionamiento apropiado de la bomba Na+/K+-ATPasa y para prevenir la pérdida renal continua de potasio, por lo que la hipopotasemia puede ser refractaria a la reposición si coexiste hipomagnesemia no corregida",
      B: "La hipomagnesemia no tiene ninguna relación con la hipopotasemia ni con su respuesta al tratamiento",
      C: "El magnesio sérico no tiene ningún rol fisiológico relevante en la regulación del potasio",
      D: "La hipopotasemia refractaria siempre indica un error en la técnica de administración del potasio, sin relación con otros electrolitos",
      E: "La debilidad muscular y el temblor no tienen ninguna asociación reconocida con alteraciones del magnesio sérico",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La hipomagnesemia debe sospecharse activamente en un paciente con hipopotasemia refractaria a la reposición adecuada de potasio, ya que el magnesio es necesario para el funcionamiento apropiado de la bomba Na+/K+-ATPasa y para prevenir la pérdida renal continua de potasio a través de los canales renales; sin la corrección simultánea de la hipomagnesemia, la hipopotasemia puede persistir pese a una reposición de potasio aparentemente adecuada, siendo esta una causa reconocida y clínicamente importante de hipopotasemia refractaria.",
    justificacionDistractores: {
      B: "La hipomagnesemia tiene una relación bien establecida y clínicamente relevante con la hipopotasemia, siendo una causa reconocida de hipopotasemia refractaria al tratamiento cuando no se identifica y corrige simultáneamente.",
      C: "El magnesio tiene un rol fisiológico importante en la regulación del potasio, particularmente en el funcionamiento de la bomba Na+/K+-ATPasa y en la prevención de la pérdida renal excesiva de potasio.",
      D: "Aunque los errores de administración pueden ocurrir, la hipopotasemia refractaria pese a una reposición técnicamente adecuada debe hacer considerar activamente causas fisiológicas como la hipomagnesemia concomitante, no asumir automáticamente un error técnico.",
      E: "La debilidad muscular y el temblor son manifestaciones clínicas reconocidas de la hipomagnesemia, siendo síntomas relevantes a considerar en la evaluación de un paciente con estos hallazgos junto con hipopotasemia refractaria.",
    },
    pearls: [
      "Ante cualquier hipopotasemia que no responda a la reposición adecuada, siempre debe medirse y corregirse el nivel de magnesio sérico antes de continuar escalando la reposición de potasio sin resultado.",
    ],
    referencias: [
      { guia: "Clinical Practice Guidelines for Hypomagnesemia", anio: 2017, organizacion: "Kidney International Supplements" },
    ],
  },
  {
    id: "HIDRO-0004",
    especialidad: "Trastornos hidroelectrolíticos",
    tema: "Síndrome de realimentación",
    nivel: "Avanzado",
    tipo: "Prevención",
    enunciado:
      "Paciente con desnutrición severa crónica (por ejemplo, tras ayuno prolongado o trastorno de la conducta alimentaria) va a iniciar soporte nutricional. ¿Qué complicación metabólica debe anticiparse y prevenirse activamente, y cuál es el principio fundamental del manejo nutricional inicial?",
    opciones: {
      A: "Síndrome de realimentación (caracterizado por hipofosfatemia severa, junto con hipopotasemia e hipomagnesemia, al reiniciar la alimentación); el principio fundamental es iniciar el soporte nutricional de forma gradual y cautelosa (con calorías iniciales limitadas), en lugar de reiniciar la alimentación completa de forma agresiva e inmediata, junto con monitorización y reposición electrolítica anticipada",
      B: "No existe ningún riesgo metabólico asociado al reinicio de la alimentación en pacientes con desnutrición severa",
      C: "El manejo apropiado es iniciar inmediatamente soporte nutricional completo y agresivo con el máximo aporte calórico posible desde el primer día",
      D: "La hipofosfatemia no tiene ninguna relevancia clínica en el contexto de la realimentación tras desnutrición severa",
      E: "El síndrome de realimentación solo puede ocurrir en pacientes pediátricos, no en adultos",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El síndrome de realimentación es una complicación metabólica potencialmente grave que puede ocurrir al reiniciar el soporte nutricional en pacientes con desnutrición severa crónica, caracterizada principalmente por hipofosfatemia severa (debido al desplazamiento intracelular del fósforo estimulado por la secreción de insulina en respuesta a la reintroducción de carbohidratos), junto con hipopotasemia e hipomagnesemia. El principio fundamental del manejo es iniciar el soporte nutricional de forma gradual y cautelosa, con un aporte calórico inicial limitado que se incrementa progresivamente, en lugar de reiniciar la alimentación completa de forma agresiva e inmediata, junto con monitorización estrecha y reposición electrolítica anticipada o reactiva según los niveles observados.",
    justificacionDistractores: {
      B: "Sí existe un riesgo metabólico bien reconocido y potencialmente grave (el síndrome de realimentación) asociado al reinicio de la alimentación en pacientes con desnutrición severa, siendo esta precisamente la razón por la que se requiere un enfoque cauteloso.",
      C: "Iniciar soporte nutricional completo y agresivo de forma inmediata es precisamente la conducta que debe evitarse en pacientes de alto riesgo, ya que puede precipitar el síndrome de realimentación con sus complicaciones metabólicas potencialmente graves.",
      D: "La hipofosfatemia es precisamente el componente central y más característico del síndrome de realimentación, con relevancia clínica significativa dado su potencial de causar complicaciones cardiacas, respiratorias, y neuromusculares si no se identifica y corrige oportunamente.",
      E: "El síndrome de realimentación puede ocurrir tanto en pacientes pediátricos como en adultos con desnutrición severa subyacente (por diversas causas, incluyendo trastornos de la conducta alimentaria, ayuno prolongado, alcoholismo crónico, entre otras), no es exclusivo de la población pediátrica.",
    },
    pearls: [
      "La monitorización estrecha de electrolitos (fósforo, potasio, magnesio) durante los primeros días de reinicio de la nutrición es esencial en pacientes de alto riesgo, permitiendo la identificación y corrección temprana de las alteraciones antes de que generen complicaciones clínicas significativas.",
    ],
    referencias: [
      { guia: "ASPEN Consensus Recommendations for Refeeding Syndrome", anio: 2020, organizacion: "American Society for Parenteral and Enteral Nutrition" },
    ],
  },
  {
    id: "HIDRO-0005",
    especialidad: "Trastornos hidroelectrolíticos",
    tema: "Hipocalcemia",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente presenta parestesias periorales, espasmo carpopedal, y signo de Chvostek positivo (contracción facial al percutir el nervio facial). El calcio sérico corregido está bajo. ¿Cuál es la causa más común de hipocalcemia adquirida a considerar en un paciente con antecedente de cirugía de cuello, y cuál es el manejo del episodio agudo sintomático?",
    opciones: {
      A: "Hipoparatiroidismo (frecuentemente postquirúrgico, tras cirugía de tiroides o paratiroides, por lesión o remoción inadvertida de las glándulas paratiroides); el manejo agudo de la hipocalcemia sintomática incluye la administración de gluconato de calcio intravenoso",
      B: "El antecedente de cirugía de cuello no tiene ninguna relación con el desarrollo de hipocalcemia en el postoperatorio",
      C: "El signo de Chvostek no tiene ninguna utilidad clínica en la evaluación de la hipocalcemia",
      D: "La hipocalcemia sintomática aguda no requiere ningún tratamiento urgente, pudiendo manejarse de forma completamente ambulatoria y diferida",
      E: "El calcio oral es siempre suficiente y preferido sobre el calcio intravenoso en el manejo de la hipocalcemia sintomática aguda con tetania",
    },
    respuestaCorrecta: "A",
    explicacion:
      "En un paciente con antecedente de cirugía de cuello (particularmente tiroidectomía o cirugía paratiroidea) que desarrolla hipocalcemia con manifestaciones de irritabilidad neuromuscular (parestesias periorales, espasmo carpopedal, signo de Chvostek positivo), el hipoparatiroidismo postquirúrgico (por lesión, remoción inadvertida, o compromiso vascular de las glándulas paratiroides durante la cirugía) es una causa común a considerar. El manejo del episodio agudo sintomático de hipocalcemia incluye la administración de gluconato de calcio intravenoso para revertir rápidamente los síntomas neuromusculares y prevenir complicaciones más graves como el laringoespasmo o las convulsiones.",
    justificacionDistractores: {
      B: "El antecedente de cirugía de cuello, particularmente tiroidectomía o cirugía paratiroidea, tiene una relación bien reconocida con el desarrollo de hipocalcemia postoperatoria por compromiso de las glándulas paratiroides durante el procedimiento quirúrgico.",
      C: "El signo de Chvostek es un hallazgo clínico clásico y de utilidad diagnóstica en la evaluación de la hipocalcemia, reflejando la irritabilidad neuromuscular aumentada característica de esta alteración electrolítica.",
      D: "La hipocalcemia sintomática aguda con signos de irritabilidad neuromuscular significativa (tetania) es una condición que requiere tratamiento urgente, dado el riesgo de progresión a complicaciones más graves como el laringoespasmo o las convulsiones si no se corrige oportunamente.",
      E: "En el contexto de hipocalcemia sintomática aguda con tetania, el calcio intravenoso (no el oral) es la vía preferida para lograr una corrección más rápida y controlada de los niveles séricos y revertir los síntomas agudos; el calcio oral se utiliza más en el manejo de mantenimiento a más largo plazo.",
    },
    pearls: [
      "El signo de Trousseau (espasmo carpiano inducido al inflar un manguito de presión arterial por encima de la presión sistólica durante varios minutos) es otro hallazgo clásico de irritabilidad neuromuscular en la hipocalcemia, considerado más específico que el signo de Chvostek.",
    ],
    referencias: [
      { guia: "Postsurgical Hypoparathyroidism: An Endocrine Society Scientific Statement", anio: 2022, organizacion: "Endocrine Society" },
    ],
  },
  {
    id: "HIDRO-0006",
    especialidad: "Trastornos hidroelectrolíticos",
    tema: "Diabetes insípida",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente presenta poliuria marcada (grandes volúmenes de orina diluida) y polidipsia intensa, con sodio sérico en el límite superior normal-alto. Se sospecha diabetes insípida. ¿Cómo se diferencia clínicamente la diabetes insípida central de la nefrogénica, y por qué es relevante esta distinción?",
    opciones: {
      A: "La diabetes insípida central (por déficit de producción/secreción de hormona antidiurética) responde a la administración de desmopresina (análogo de ADH) con concentración de la orina, mientras que la diabetes insípida nefrogénica (por resistencia renal a la ADH) no muestra esa respuesta; esta distinción es relevante porque determina el tratamiento específico apropiado",
      B: "No existe ninguna forma de diferenciar clínicamente entre diabetes insípida central y nefrogénica",
      C: "Ambos tipos de diabetes insípida responden de manera idéntica a la administración de desmopresina, sin ninguna diferencia en la respuesta",
      D: "La distinción entre diabetes insípida central y nefrogénica no tiene ninguna relevancia para las decisiones de tratamiento",
      E: "La diabetes insípida nefrogénica siempre responde mejor a la desmopresina que la diabetes insípida central",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La diferenciación entre diabetes insípida central y nefrogénica se basa fundamentalmente en la respuesta a la administración de desmopresina (un análogo sintético de la hormona antidiurética): en la diabetes insípida central (causada por déficit de producción o secreción de ADH endógena, por ejemplo, por patología hipotálamo-hipofisaria), la administración de desmopresina exógena logra concentrar apropiadamente la orina, mientras que en la diabetes insípida nefrogénica (causada por resistencia renal a la acción de la ADH, por ejemplo, por ciertos fármacos como el litio, o alteraciones genéticas), los riñones no responden adecuadamente incluso con la hormona exógena administrada. Esta distinción es clínicamente relevante porque determina el tratamiento específico apropiado: la desmopresina es efectiva en la forma central pero no en la nefrogénica, que requiere un enfoque terapéutico diferente.",
    justificacionDistractores: {
      B: "Sí existe una forma bien establecida de diferenciar clínicamente entre ambos tipos, principalmente mediante la prueba de respuesta a la desmopresina, que evalúa si el riñón responde apropiadamente a la hormona antidiurética exógena administrada.",
      C: "La respuesta a la desmopresina es precisamente el elemento diferenciador clave entre ambos tipos: la forma central responde con concentración de la orina, mientras que la forma nefrogénica no muestra esa respuesta esperada, dada la resistencia renal subyacente.",
      D: "La distinción entre ambos tipos tiene relevancia terapéutica directa y significativa, ya que el tratamiento efectivo (desmopresina) para la forma central no seria efectivo para la forma nefrogénica, que requiere abordajes terapéuticos diferentes (como la identificación y suspensión de la causa, dietas específicas, o ciertos diuréticos paradójicamente útiles en este contexto).",
      E: "Es precisamente lo contrario: la diabetes insípida CENTRAL (no la nefrogénica) es la que responde apropiadamente a la desmopresina, ya que en esta forma el riñón conserva su capacidad de respuesta normal a la hormona antidiurética, careciendo el paciente solo de la producción/secreción endógena de la misma.",
    },
    pearls: [
      "El litio es una causa farmacológica reconocida y relativamente común de diabetes insípida nefrogénica, siendo relevante investigar el uso de este fármaco (frecuentemente utilizado para trastorno bipolar) en pacientes que desarrollan este cuadro clínico.",
    ],
    referencias: [
      { guia: "Diagnosis and Management of Central Diabetes Insipidus in Adults", anio: 2019, organizacion: "European Society of Endocrinology" },
    ],
  },
];

MedIntBankLoader.registrarLote(PREGUNTAS_TRASTORNOS_HIDROELECTROLITICOS);
