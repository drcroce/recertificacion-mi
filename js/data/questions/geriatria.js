/**
 * data/questions/geriatria.js
 * Referencias: AGS Beers Criteria 2023, guías de prevención de
 * caídas y delirium en adultos mayores.
  * Revisión de contenido: diciembre de 2026.
 */

const PREGUNTAS_GERIATRIA = [
  {
    id: "GERIA-0001",
    especialidad: "Geriatría",
    tema: "Polifarmacia",
    nivel: "Intermedio",
    tipo: "Farmacología",
    enunciado: "Paciente de 82 años en tratamiento con una benzodiacepina para insomnio crónico. Según los criterios de Beers actualizados, ¿cuál es la recomendación respecto al uso de benzodiacepinas en adultos mayores?",
    opciones: {
      A: "Se recomiendan como primera línea para el insomnio en todos los adultos mayores, sin restricciones",
      B: "Evitarlas, por riesgo de caídas, fracturas y deterioro cognitivo",
      C: "Son seguras siempre que se usen a dosis de adulto joven sin ajuste",
      D: "No tienen ningún riesgo diferencial en adultos mayores comparado con adultos jóvenes",
      E: "Evitarlas solo si hay antecedente de caídas o demencia",
    },
    respuestaCorrecta: "B",
    explicacion: "Los criterios de Beers identifican a las benzodiacepinas como medicamentos potencialmente inapropiados en adultos mayores en general, debido al riesgo aumentado de deterioro cognitivo, delirium, caídas, fracturas y accidentes de tránsito en este grupo etario, recomendando evitarlas y priorizar alternativas no farmacológicas (higiene del sueño, terapia cognitivo-conductual para insomnio) o, si es necesario tratamiento farmacológico, opciones con mejor perfil de seguridad.",
    justificacionDistractores: {
      A: "Las benzodiacepinas no son la primera línea recomendada para el insomnio en adultos mayores precisamente por su perfil de riesgo desfavorable en este grupo etario.",
      C: "El uso de dosis de adulto joven sin ajuste en adultos mayores ignora los cambios farmacocinéticos y farmacodinámicos propios del envejecimiento (menor depuración, mayor sensibilidad del sistema nervioso central), que aumentan el riesgo de efectos adversos incluso a dosis 'estándar'.",
      D: "Los adultos mayores tienen un riesgo diferencial significativamente mayor de efectos adversos con benzodiacepinas (caídas, deterioro cognitivo, delirium) comparado con adultos jóvenes, debido a cambios fisiológicos relacionados con la edad.",
      E: "El criterio de Beers aplica a todos los adultos mayores. Las caídas o la demencia agravan el riesgo, pero no son condición para evitarlas.",
    },
    pearls: [
      "Los criterios de Beers son una herramienta ampliamente utilizada para identificar medicamentos potencialmente inapropiados en adultos mayores, sirviendo como apoyo (no como regla absoluta) para la toma de decisiones clínicas individualizadas.",
      "No se suspende de golpe tras uso prolongado: se reduce poco a poco y se ofrece terapia cognitivo-conductual para el insomnio.",
    ],
    referencias: [
      {
        guia: "American Geriatrics Society 2023 Updated AGS Beers Criteria for Potentially Inappropriate Medication Use in Older Adults",
        anio: 2023,
        organizacion: "AGS",
      },
      {
        guia: "Alternative Treatments to Selected Medications in the 2023 AGS Beers Criteria",
        organizacion: "AGS",
        anio: 2025,
        comentario: "Lista complementaria, no una edición nueva. DOI 10.1111/jgs.19500",
      },
    ],
  },
  {
    id: "GERIA-0002",
    especialidad: "Geriatría",
    tema: "Caídas en el adulto mayor",
    nivel: "Básico",
    tipo: "Prevención",
    enunciado: "Paciente de 78 años con dos caídas en el último año, sin lesión grave. ¿Cuál es la conducta más apropiada según el enfoque de evaluación de riesgo de caídas en adultos mayores?",
    opciones: {
      A: "No requiere ninguna evaluación adicional, ya que las caídas ocasionales son normales en el envejecimiento",
      B: "Evaluación multifactorial: fármacos, marcha y equilibrio, visión, ortostatismo y entorno",
      C: "Indicar reposo en cama para prevenir nuevas caídas",
      D: "Iniciar un sedante para mejorar el sueño como estrategia principal de prevención de caídas",
      E: "La evaluación de riesgo de caídas solo se justifica después de una fractura, no antes",
    },
    respuestaCorrecta: "B",
    explicacion: "El antecedente de dos o más caídas en el último año es un criterio establecido para realizar una evaluación multifactorial del riesgo de caídas, que incluye revisión de medicamentos (identificando fármacos que aumentan el riesgo, como los señalados en los criterios de Beers), evaluación de la marcha y el equilibrio, agudeza visual, y factores ambientales del hogar, con el objetivo de implementar intervenciones dirigidas para prevenir futuras caídas.",
    justificacionDistractores: {
      A: "Las caídas recurrentes no deben normalizarse como parte esperada del envejecimiento; representan una señal de alarma que amerita evaluación activa, ya que con frecuencia son prevenibles.",
      C: "El reposo en cama prolongado es contraproducente: genera desacondicionamiento físico, debilidad muscular y en realidad aumenta el riesgo de caídas futuras y otras complicaciones (como pérdida de masa ósea y muscular).",
      D: "Los sedantes, incluyendo aquellos para el sueño, están entre los medicamentos que aumentan el riesgo de caídas en adultos mayores; iniciar uno como estrategia de prevención de caídas es contradictorio con el objetivo buscado.",
      E: "Esperar a que ocurra una fractura antes de evaluar el riesgo de caídas pierde la oportunidad de prevención primaria; el antecedente de caídas recurrentes ya es indicación suficiente para la evaluación, antes de que ocurra una lesión grave.",
    },
    pearls: [
      "La revisión de medicamentos es uno de los componentes más importantes y modificables de la evaluación de riesgo de caídas — muchos adultos mayores toman múltiples fármacos que aumentan este riesgo (sedantes, antihipertensivos, anticolinérgicos) sin que se haya reevaluado su necesidad continua.",
      "El ejercicio (fuerza y equilibrio) es la intervención con mejor respaldo: la USPSTF 2024 lo recomienda a todo mayor de 65 años con riesgo de caídas (grado B) y deja la evaluación multifactorial a criterio individual (grado C). Dos caídas en un año, como aquí, inclinan a hacerla.",
    ],
    referencias: [
      {
        guia: "World Guidelines for Falls Prevention and Management for Older Adults: A Global Initiative",
        anio: 2022,
        organizacion: "Age and Ageing / World Falls Guidelines Task Force",
      },
      {
        guia: "Interventions to Prevent Falls in Community-Dwelling Older Adults",
        organizacion: "USPSTF",
        anio: 2024,
        comentario: "DOI 10.1001/jama.2024.8481",
      },
    ],
  },
  {
    id: "GERIA-0003",
    especialidad: "Geriatría",
    tema: "Delirium versus demencia",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado: "Paciente de 84 años, con antecedente de deterioro cognitivo leve conocido y estable, es hospitalizado por una infección urinaria y desarrolla en 24 horas fluctuación marcada del nivel de atención y alteración del ciclo sueño-vigilia, que no tenía previamente. ¿Cuál es el diagnóstico más probable a diferenciar de su condición basal, y por qué es clínicamente relevante distinguirlos?",
    opciones: {
      A: "Progresión natural de la demencia subyacente; no requiere ninguna investigación adicional",
      B: "Delirium sobreañadido; es agudo, fluctuante y suele tener una causa tratable",
      C: "Depresión de inicio reciente, sin relación con el proceso infeccioso actual",
      D: "Esquizofrenia de inicio tardío",
      E: "No es posible diferenciar delirium de demencia en un paciente con deterioro cognitivo preexistente",
    },
    respuestaCorrecta: "B",
    explicacion: "La aparición aguda (en 24 horas) de fluctuación del nivel de atención y alteración del ciclo sueño-vigilia, en el contexto de un proceso agudo (infección urinaria) y sobre una base de deterioro cognitivo previamente estable, es característica de delirium sobreañadido, no de progresión de la demencia de base (que sería un declive gradual, no agudo y fluctuante). Distinguirlo es clínicamente crucial porque el delirium frecuentemente tiene una causa reversible tratable, y su falta de reconocimiento y tratamiento oportuno se asocia a mayor mortalidad, estancia hospitalaria prolongada y peor pronóstico funcional y cognitivo a largo plazo.",
    justificacionDistractores: {
      A: "La demencia progresa de forma gradual a lo largo de meses o años, no con un cambio agudo en 24 horas; el patrón temporal descrito es característico de delirium, no de progresión natural de la demencia.",
      C: "La depresión no explica típicamente la fluctuación aguda del nivel de atención descrita; además, el contexto de un proceso infeccioso agudo concurrente apunta fuertemente hacia delirium como causa más probable.",
      D: "La esquizofrenia de inicio tardío es una entidad rara y no explicaría el patrón de inicio agudo asociado temporalmente a un proceso infeccioso agudo, que es mucho más consistente con delirium.",
      E: "Sí es posible y clínicamente importante diferenciar delirium de demencia incluso en pacientes con deterioro cognitivo preexistente, basándose en el patrón temporal (agudo y fluctuante vs. gradual) y la presencia de un factor precipitante identificable.",
    },
    pearls: [
      "Clave para diferenciar: el delirium tiene inicio AGUDO y curso FLUCTUANTE con alteración de la atención como característica central; la demencia tiene inicio gradual y curso relativamente estable día a día (salvo que se sobreañada un delirium, como en este caso).",
      "El 4AT detecta delirium en menos de 2 minutos, sin entrenamiento. Bacteriuria sin síntomas urinarios ni fiebre no demuestra que la infección sea la causa: siga buscando fármacos, retención urinaria, dolor y estreñimiento.",
    ],
    referencias: [
      {
        guia: "Clarifying Confusion: The Confusion Assessment Method — A New Method for Detection of Delirium",
        anio: 1990,
        organizacion: "Annals of Internal Medicine / Inouye et al.",
      },
      {
        guia: "Practice Guideline for the Prevention and Treatment of Delirium",
        organizacion: "American Psychiatric Association",
        anio: 2025,
        comentario: "DOI 10.1176/appi.ajp.25182013",
      },
    ],
  },
  {
    id: "GERIA-0004",
    especialidad: "Geriatría",
    tema: "Fragilidad",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado: "Paciente de 82 años presenta pérdida de peso involuntaria, agotamiento autoreferido, debilidad medida por fuerza de prensión disminuida, velocidad de marcha lenta, y baja actividad física. ¿Cuál es el síndrome geriátrico más probable, y por qué su identificación es clínicamente relevante más allá del diagnóstico en sí?",
    opciones: {
      A: "Fragilidad; predice caídas, hospitalización y muerte, y puede mejorar con ejercicio y nutrición",
      B: "Sarcopenia; se confirma con la pérdida de peso",
      C: "Envejecimiento normal; no requiere intervención",
      D: "Discapacidad establecida; solo cabe adaptar el entorno",
      E: "Caquexia; soporte nutricional parenteral",
    },
    respuestaCorrecta: "A",
    explicacion: "El cuadro descrito (pérdida de peso involuntaria, agotamiento, debilidad por fuerza de prensión, lentitud de marcha, baja actividad física) corresponde a varios de los cinco criterios del fenotipo de fragilidad de Fried, ampliamente utilizado para identificar este síndrome geriátrico. Su identificación es clínicamente relevante porque la fragilidad predice de forma independiente un mayor riesgo de caídas, hospitalización, discapacidad, y mortalidad, y permite dirigir intervenciones específicas (ejercicio de resistencia, optimización nutricional, revisión de polifarmacia) que pueden mejorar o incluso revertir el estado de fragilidad en etapas tempranas.",
    justificacionDistractores: {
      B: "La sarcopenia se define por fuerza y masa muscular bajas. Aquí se cumplen los cinco criterios de Fried.",
      C: "La combinación de los cinco criterios no es normal y tiene valor pronóstico.",
      D: "La fragilidad precede a la discapacidad y es en parte reversible.",
      E: "La caquexia implica una enfermedad inflamatoria o neoplásica de base.",
    },
    pearls: [
      "A diferencia de la discapacidad establecida, la fragilidad puede ser un estado potencialmente reversible o modificable en etapas tempranas mediante intervenciones dirigidas, lo que subraya la importancia de su identificación oportuna.",
      "Fried: 3 o más criterios indican fragilidad y 1-2, prefragilidad. En consulta sirve la escala clínica de fragilidad (CFS).",
    ],
    referencias: [
      {
        guia: "Frailty in Older Adults: Evidence for a Phenotype",
        anio: 2001,
        organizacion: "Journals of Gerontology",
      },
    ],
  },
  {
    id: "GERIA-0005",
    especialidad: "Geriatría",
    tema: "Incontinencia urinaria",
    nivel: "Básico",
    tipo: "Diagnóstico",
    enunciado: "Paciente adulta mayor presenta pérdida involuntaria de orina al toser, estornudar, o realizar esfuerzo físico, sin urgencia miccional prominente asociada. ¿Cuál es el tipo de incontinencia urinaria más probable, y cuál es el enfoque inicial de manejo no farmacológico?",
    opciones: {
      A: "De esfuerzo; ejercicios supervisados del piso pélvico",
      B: "De urgencia; entrenamiento vesical",
      C: "Por rebosamiento; sondaje intermitente",
      D: "Funcional; micción programada",
      E: "De esfuerzo; oxibutinina",
    },
    respuestaCorrecta: "A",
    explicacion: "El patrón de pérdida involuntaria de orina asociada específicamente a esfuerzo físico (tos, estornudo, ejercicio), sin urgencia miccional prominente, es característico de la incontinencia urinaria de esfuerzo, causada por debilidad del piso pélvico o insuficiencia del esfínter uretral. El manejo inicial no farmacológico de primera línea son los ejercicios de fortalecimiento del piso pélvico (ejercicios de Kegel), que han demostrado mejorar significativamente los síntomas en muchas pacientes cuando se realizan de forma correcta y consistente.",
    justificacionDistractores: {
      B: "La de urgencia se acompaña de un deseo súbito e intenso de orinar.",
      C: "Se caracteriza por goteo continuo y residuo posmiccional alto.",
      D: "Se debe a problemas de movilidad o cognición, con vejiga normal.",
      E: "Los anticolinérgicos tratan la vejiga hiperactiva, no la de esfuerzo, y en mayores aumentan el riesgo de confusión.",
    },
    pearls: [
      "Es importante diferenciar clínicamente entre incontinencia de esfuerzo, de urgencia, y mixta (combinación de ambas), ya que el enfoque terapéutico inicial difiere según el tipo predominante identificado en la evaluación.",
    ],
    referencias: [
      {
        guia: "Nonsurgical Management of Urinary Incontinence in Women: A Clinical Practice Guideline",
        organizacion: "American College of Physicians",
        anio: 2014,
      },
    ],
  },
  {
    id: "GERIA-0006",
    especialidad: "Geriatría",
    tema: "Úlceras por presión",
    nivel: "Básico",
    tipo: "Prevención",
    enunciado: "Paciente de edad avanzada, con movilidad reducida y hospitalización prolongada, tiene alto riesgo de desarrollar úlceras por presión. ¿Cuáles son las medidas preventivas fundamentales para reducir este riesgo?",
    opciones: {
      A: "Cambios de posición individualizados, superficie de alivio de presión, cuidado de la piel y nutrición",
      B: "Masaje sobre las prominencias óseas cada 4 horas",
      C: "Cojines en forma de rosca bajo el sacro",
      D: "Cabecera a 60° para facilitar la respiración",
      E: "Sonda vesical para mantener seca la piel",
    },
    respuestaCorrecta: "A",
    explicacion: "Las medidas preventivas fundamentales contra las úlceras por presión incluyen el reposicionamiento regular y frecuente del paciente (para redistribuir la presión sobre las prominencias óseas y evitar la isquemia tisular prolongada), la evaluación sistemática del riesgo mediante herramientas validadas (como la escala de Braden), el cuidado apropiado de la piel (manteniéndola limpia y adecuadamente hidratada), y la optimización del estado nutricional (dado que la desnutrición es un factor de riesgo reconocido para el desarrollo y la mala cicatrización de estas lesiones).",
    justificacionDistractores: {
      B: "El masaje daña los tejidos y está contraindicado.",
      C: "Concentran la presión en el borde y empeoran la isquemia.",
      D: "Aumenta el cizallamiento. Se mantiene a 30° o menos si es posible.",
      E: "No previene úlceras y añade riesgo de infección.",
    },
    pearls: [
      "Las prominencias óseas de mayor riesgo para el desarrollo de úlceras por presión incluyen el sacro, los talones, las caderas (trocánteres), y los codos, áreas que requieren particular atención en la evaluación cutánea regular de pacientes de alto riesgo.",
    ],
    referencias: [
      {
        guia: "Prevention and Treatment of Pressure Ulcers/Injuries: Clinical Practice Guideline. The International Guideline, Fourth Edition",
        organizacion: "NPIAP/EPUAP/PPPIA",
        anio: 2026,
        comentario: "Guía viva, publicada por capítulos desde 2025. Sustituye a la de 2019. internationalguideline.com",
      },
    ],
  },
  {
    id: "GERIA-0007",
    especialidad: "Geriatría",
    tema: "Sarcopenia",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado: "Paciente de edad avanzada presenta pérdida progresiva de masa y fuerza muscular, con impacto funcional en las actividades de la vida diaria. ¿Cuál es el término que describe esta condición, y qué componente (fuerza vs. masa muscular) se prioriza actualmente como criterio inicial de sospecha según el consenso actualizado?",
    opciones: {
      A: "Sarcopenia; la fuerza muscular",
      B: "Sarcopenia; la masa muscular",
      C: "Dinapenia; la velocidad de marcha",
      D: "Caquexia; el índice de masa corporal",
      E: "Fragilidad; la autopercepción de agotamiento",
    },
    respuestaCorrecta: "A",
    explicacion: "La sarcopenia es el término que describe la pérdida progresiva de masa y fuerza muscular relacionada con el envejecimiento, con impacto funcional relevante. El consenso europeo actualizado (EWGSOP2) prioriza la evaluación de la fuerza muscular (por ejemplo, mediante dinamometría de fuerza de prensión) como el parámetro inicial de sospecha y evaluación, dado que se correlaciona mejor con los desenlaces funcionales adversos que la masa muscular medida de forma aislada, reservando la confirmación mediante técnicas de medición de masa muscular (como DEXA o bioimpedancia) para establecer el diagnóstico definitivo una vez que la sospecha inicial basada en fuerza es positiva.",
    justificacionDistractores: {
      B: "Era el eje de la definición previa. EWGSOP2 la usa para confirmar, no para sospechar.",
      C: "La velocidad de marcha mide la gravedad.",
      D: "Requiere una enfermedad subyacente y pérdida de peso.",
      E: "Es un criterio de Fried, un síndrome distinto aunque relacionado.",
    },
    pearls: [
      "El cambio de enfoque hacia priorizar la fuerza muscular (en lugar de solo la masa muscular) como criterio inicial refleja evidencia de que la 'calidad' funcional del músculo tiene mayor relevancia clínica y pronóstica que la cantidad de masa muscular aislada.",
      "Cortes EWGSOP2: prensión <27 kg en hombres y <16 kg en mujeres, o más de 15 segundos para levantarse 5 veces de la silla. SARC-F sirve de cribado.",
      "El consenso mundial GLIS (2024) incluye en la definición la masa, la fuerza y la fuerza específica del músculo. El bajo rendimiento físico pasa a ser una consecuencia, no un componente. Aún no fija puntos de corte.",
    ],
    referencias: [
      {
        guia: "Sarcopenia: Revised European Consensus on Definition and Diagnosis (EWGSOP2)",
        anio: 2019,
        organizacion: "European Working Group on Sarcopenia in Older People",
      },
      {
        guia: "The Conceptual Definition of Sarcopenia: Delphi Consensus from the Global Leadership Initiative in Sarcopenia (GLIS)",
        organizacion: "GLIS",
        anio: 2024,
        comentario: "DOI 10.1093/ageing/afae052",
      },
    ],
  },
  {
    id: "GERIA-0008",
    especialidad: "Geriatría",
    tema: "Planificación anticipada de cuidados",
    nivel: "Básico",
    tipo: "Diagnóstico",
    enunciado: "Paciente de edad avanzada con múltiples comorbilidades, aún con capacidad de decisión conservada, acude a consulta de rutina. ¿Cuál es el momento apropiado para iniciar una conversación sobre planificación anticipada de cuidados (incluyendo directivas avanzadas y designación de un representante para toma de decisiones), y por qué es preferible ese momento?",
    opciones: {
      A: "Ahora, mientras conserva la capacidad y no hay una crisis",
      B: "La planificación anticipada de cuidados solo debe discutirse cuando el paciente ya está en estado terminal o en una crisis médica aguda inminente",
      C: "Esta conversación no tiene ninguna utilidad si el paciente actualmente tiene capacidad de decisión conservada",
      D: "La designación de un representante para la toma de decisiones no es un componente relevante de la planificación anticipada de cuidados",
      E: "Solo los pacientes con diagnóstico de cáncer terminal deben considerar la planificación anticipada de cuidados",
    },
    respuestaCorrecta: "A",
    explicacion: "Es preferible iniciar la conversación sobre planificación anticipada de cuidados tempranamente, mientras el paciente aún tiene capacidad de decisión plena y no se encuentra en medio de una crisis médica aguda, ya que esto permite una discusión más reflexiva, menos apremiante emocionalmente, y con mayor oportunidad de explorar en profundidad los valores y preferencias del paciente respecto a su atención médica futura, incluyendo la designación de un representante que pueda tomar decisiones en su nombre si en algún momento pierde esa capacidad.",
    justificacionDistractores: {
      B: "Esperar hasta una crisis médica aguda o el estado terminal para iniciar esta conversación pierde la oportunidad de una discusión reflexiva y tranquila, y puede resultar en decisiones tomadas bajo presión emocional intensa sin el tiempo adecuado para la deliberación.",
      C: "La conversación sobre planificación anticipada de cuidados es precisamente más útil y valiosa cuando el paciente tiene capacidad de decisión conservada, ya que permite que sea el propio paciente quien exprese sus valores y preferencias, en lugar de depender de decisiones de terceros en un momento posterior de incapacidad.",
      D: "La designación de un representante para la toma de decisiones (poder notarial para atención médica) es precisamente un componente central y relevante de la planificación anticipada de cuidados, asegurando que haya alguien designado para tomar decisiones alineadas con los valores del paciente si este pierde la capacidad de decidir.",
      E: "La planificación anticipada de cuidados es relevante y recomendable para cualquier adulto, particularmente aquellos de edad avanzada o con comorbilidades significativas, no se limita exclusivamente a pacientes con diagnóstico de cáncer terminal.",
    },
    pearls: [
      "La planificación anticipada de cuidados no es un evento único, sino un proceso continuo que puede y debe revisarse periódicamente a medida que cambian las circunstancias de salud, los valores, o las preferencias del paciente a lo largo del tiempo.",
      "En Ecuador, desde 2025 la Ley Orgánica de Cuidados Paliativos ampara las decisiones anticipadas para el final de la vida. Déjelas escritas en la historia clínica.",
    ],
    referencias: [
      {
        guia: "Advance Care Planning: A Consensus Definition from a Multidisciplinary Delphi Panel",
        anio: 2017,
        organizacion: "Journal of Pain and Symptom Management",
      },
      {
        guia: "Ley Orgánica de Cuidados Paliativos",
        organizacion: "Asamblea Nacional del Ecuador",
        anio: 2025,
        comentario: "Registro Oficial, Tercer Suplemento N.º 8, 28 de marzo de 2025. Artículo 3, numeral 3.",
      },
    ],
  },
];

MedIntBankLoader.registrarLote(PREGUNTAS_GERIATRIA);
