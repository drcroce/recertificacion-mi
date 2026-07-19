/**
 * data/questions/geriatria.js
 * Referencias: AGS Beers Criteria 2023, guías de prevención de
 * caídas y delirium en adultos mayores.
 */

const PREGUNTAS_GERIATRIA = [
  {
    id: "GERIA-0001",
    especialidad: "Geriatría",
    tema: "Polifarmacia",
    nivel: "Intermedio",
    tipo: "Farmacología",
    enunciado:
      "Paciente de 82 años en tratamiento con una benzodiacepina para insomnio crónico. Según los criterios de Beers actualizados, ¿cuál es la recomendación respecto al uso de benzodiacepinas en adultos mayores?",
    opciones: {
      A: "Se recomiendan como primera línea para el insomnio en todos los adultos mayores, sin restricciones",
      B: "Deben evitarse en adultos mayores en general, por el riesgo aumentado de deterioro cognitivo, caídas, fracturas y accidentes, prefiriendo alternativas no farmacológicas o fármacos con mejor perfil de seguridad en este grupo etario",
      C: "Son seguras siempre que se usen a dosis de adulto joven sin ajuste",
      D: "No tienen ningún riesgo diferencial en adultos mayores comparado con adultos jóvenes",
      E: "Solo deben evitarse si el paciente tiene antecedente de caídas, pero son seguras en el resto de los adultos mayores",
    },
    respuestaCorrecta: "B",
    explicacion:
      "Los criterios de Beers identifican a las benzodiacepinas como medicamentos potencialmente inapropiados en adultos mayores en general, debido al riesgo aumentado de deterioro cognitivo, delirium, caídas, fracturas y accidentes de tránsito en este grupo etario, recomendando evitarlas y priorizar alternativas no farmacológicas (higiene del sueño, terapia cognitivo-conductual para insomnio) o, si es necesario tratamiento farmacológico, opciones con mejor perfil de seguridad.",
    justificacionDistractores: {
      A: "Las benzodiacepinas no son la primera línea recomendada para el insomnio en adultos mayores precisamente por su perfil de riesgo desfavorable en este grupo etario.",
      C: "El uso de dosis de adulto joven sin ajuste en adultos mayores ignora los cambios farmacocinéticos y farmacodinámicos propios del envejecimiento (menor depuración, mayor sensibilidad del sistema nervioso central), que aumentan el riesgo de efectos adversos incluso a dosis 'estándar'.",
      D: "Los adultos mayores tienen un riesgo diferencial significativamente mayor de efectos adversos con benzodiacepinas (caídas, deterioro cognitivo, delirium) comparado con adultos jóvenes, debido a cambios fisiológicos relacionados con la edad.",
      E: "La recomendación de evitar benzodiacepinas en adultos mayores no se limita solo a quienes ya tienen antecedente de caídas; aplica de forma más general dado el perfil de riesgo en todo este grupo etario, aunque el riesgo específico de caídas es una de las razones principales.",
    },
    pearls: [
      "Los criterios de Beers son una herramienta ampliamente utilizada para identificar medicamentos potencialmente inapropiados en adultos mayores, sirviendo como apoyo (no como regla absoluta) para la toma de decisiones clínicas individualizadas.",
    ],
    referencias: [
      { guia: "American Geriatrics Society 2023 Updated AGS Beers Criteria for Potentially Inappropriate Medication Use in Older Adults", anio: 2023, organizacion: "AGS" },
    ],
  },
  {
    id: "GERIA-0002",
    especialidad: "Geriatría",
    tema: "Caídas en el adulto mayor",
    nivel: "Básico",
    tipo: "Prevención",
    enunciado:
      "Paciente de 78 años con dos caídas en el último año, sin lesión grave. ¿Cuál es la conducta más apropiada según el enfoque de evaluación de riesgo de caídas en adultos mayores?",
    opciones: {
      A: "No requiere ninguna evaluación adicional, ya que las caídas ocasionales son normales en el envejecimiento",
      B: "Realizar una evaluación multifactorial del riesgo de caídas (revisión de medicamentos, evaluación de la marcha y el equilibrio, agudeza visual, factores ambientales del hogar) dado el antecedente de caídas recurrentes",
      C: "Indicar reposo en cama para prevenir nuevas caídas",
      D: "Iniciar un sedante para mejorar el sueño como estrategia principal de prevención de caídas",
      E: "La evaluación de riesgo de caídas solo se justifica después de una fractura, no antes",
    },
    respuestaCorrecta: "B",
    explicacion:
      "El antecedente de dos o más caídas en el último año es un criterio establecido para realizar una evaluación multifactorial del riesgo de caídas, que incluye revisión de medicamentos (identificando fármacos que aumentan el riesgo, como los señalados en los criterios de Beers), evaluación de la marcha y el equilibrio, agudeza visual, y factores ambientales del hogar, con el objetivo de implementar intervenciones dirigidas para prevenir futuras caídas.",
    justificacionDistractores: {
      A: "Las caídas recurrentes no deben normalizarse como parte esperada del envejecimiento; representan una señal de alarma que amerita evaluación activa, ya que con frecuencia son prevenibles.",
      C: "El reposo en cama prolongado es contraproducente: genera desacondicionamiento físico, debilidad muscular y en realidad aumenta el riesgo de caídas futuras y otras complicaciones (como pérdida de masa ósea y muscular).",
      D: "Los sedantes, incluyendo aquellos para el sueño, están entre los medicamentos que aumentan el riesgo de caídas en adultos mayores; iniciar uno como estrategia de prevención de caídas es contradictorio con el objetivo buscado.",
      E: "Esperar a que ocurra una fractura antes de evaluar el riesgo de caídas pierde la oportunidad de prevención primaria; el antecedente de caídas recurrentes ya es indicación suficiente para la evaluación, antes de que ocurra una lesión grave.",
    },
    pearls: [
      "La revisión de medicamentos es uno de los componentes más importantes y modificables de la evaluación de riesgo de caídas — muchos adultos mayores toman múltiples fármacos que aumentan este riesgo (sedantes, antihipertensivos, anticolinérgicos) sin que se haya reevaluado su necesidad continua.",
    ],
    referencias: [
      { guia: "World Guidelines for Falls Prevention and Management for Older Adults: A Global Initiative", anio: 2022, organizacion: "Age and Ageing / World Falls Guidelines Task Force" },
    ],
  },
  {
    id: "GERIA-0003",
    especialidad: "Geriatría",
    tema: "Delirium versus demencia",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente de 84 años, con antecedente de deterioro cognitivo leve conocido y estable, es hospitalizado por una infección urinaria y desarrolla en 24 horas fluctuación marcada del nivel de atención y alteración del ciclo sueño-vigilia, que no tenía previamente. ¿Cuál es el diagnóstico más probable a diferenciar de su condición basal, y por qué es clínicamente relevante distinguirlos?",
    opciones: {
      A: "Progresión natural de la demencia subyacente; no requiere ninguna investigación adicional",
      B: "Delirium sobreañadido a su deterioro cognitivo basal; es clave distinguirlo porque el delirium tiene inicio agudo y fluctuante, frecuentemente tiene una causa reversible identificable y tratable (en este caso, la infección urinaria), y su reconocimiento tardío se asocia a peores desenlaces",
      C: "Depresión de inicio reciente, sin relación con el proceso infeccioso actual",
      D: "Esquizofrenia de inicio tardío",
      E: "No es posible diferenciar delirium de demencia en un paciente con deterioro cognitivo preexistente",
    },
    respuestaCorrecta: "B",
    explicacion:
      "La aparición aguda (en 24 horas) de fluctuación del nivel de atención y alteración del ciclo sueño-vigilia, en el contexto de un proceso agudo (infección urinaria) y sobre una base de deterioro cognitivo previamente estable, es característica de delirium sobreañadido, no de progresión de la demencia de base (que sería un declive gradual, no agudo y fluctuante). Distinguirlo es clínicamente crucial porque el delirium frecuentemente tiene una causa reversible tratable, y su falta de reconocimiento y tratamiento oportuno se asocia a mayor mortalidad, estancia hospitalaria prolongada y peor pronóstico funcional y cognitivo a largo plazo.",
    justificacionDistractores: {
      A: "La demencia progresa de forma gradual a lo largo de meses o años, no con un cambio agudo en 24 horas; el patrón temporal descrito es característico de delirium, no de progresión natural de la demencia.",
      C: "La depresión no explica típicamente la fluctuación aguda del nivel de atención descrita; además, el contexto de un proceso infeccioso agudo concurrente apunta fuertemente hacia delirium como causa más probable.",
      D: "La esquizofrenia de inicio tardío es una entidad rara y no explicaría el patrón de inicio agudo asociado temporalmente a un proceso infeccioso agudo, que es mucho más consistente con delirium.",
      E: "Sí es posible y clínicamente importante diferenciar delirium de demencia incluso en pacientes con deterioro cognitivo preexistente, basándose en el patrón temporal (agudo y fluctuante vs. gradual) y la presencia de un factor precipitante identificable.",
    },
    pearls: [
      "Clave para diferenciar: el delirium tiene inicio AGUDO y curso FLUCTUANTE con alteración de la atención como característica central; la demencia tiene inicio gradual y curso relativamente estable día a día (salvo que se sobreañada un delirium, como en este caso).",
    ],
    referencias: [
      { guia: "Clarifying Confusion: The Confusion Assessment Method — A New Method for Detection of Delirium", anio: 1990, organizacion: "Annals of Internal Medicine / Inouye et al." },
    ],
  },
  {
    id: "GERIA-0004",
    especialidad: "Geriatría",
    tema: "Fragilidad",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente de 82 años presenta pérdida de peso involuntaria, agotamiento autoreferido, debilidad medida por fuerza de prensión disminuida, velocidad de marcha lenta, y baja actividad física. ¿Cuál es el síndrome geriátrico más probable, y por qué su identificación es clínicamente relevante más allá del diagnóstico en sí?",
    opciones: {
      A: "Síndrome de fragilidad (cumpliendo el fenotipo de Fried al presentar múltiples de los cinco criterios); su identificación es relevante porque predice mayor riesgo de caídas, hospitalización, discapacidad, y mortalidad, orientando hacia intervenciones dirigidas como ejercicio y optimización nutricional",
      B: "El envejecimiento normal, sin ningún síndrome geriátrico específico ni implicación pronóstica",
      C: "La fragilidad no tiene ninguna relación con desenlaces clínicos adversos ni con el riesgo quirúrgico",
      D: "El diagnóstico de fragilidad requiere obligatoriamente estudios de imagen avanzados, no puede establecerse mediante evaluación clínica",
      E: "La fragilidad es sinónimo exacto de discapacidad física ya establecida, sin ser un estado potencialmente distinto y precursor",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El cuadro descrito (pérdida de peso involuntaria, agotamiento, debilidad por fuerza de prensión, lentitud de marcha, baja actividad física) corresponde a varios de los cinco criterios del fenotipo de fragilidad de Fried, ampliamente utilizado para identificar este síndrome geriátrico. Su identificación es clínicamente relevante porque la fragilidad predice de forma independiente un mayor riesgo de caídas, hospitalización, discapacidad, y mortalidad, y permite dirigir intervenciones específicas (ejercicio de resistencia, optimización nutricional, revisión de polifarmacia) que pueden mejorar o incluso revertir el estado de fragilidad en etapas tempranas.",
    justificacionDistractores: {
      B: "La fragilidad es un síndrome geriátrico distinto del envejecimiento normal, con implicaciones pronósticas específicas y bien documentadas, no debe considerarse simplemente parte esperada del proceso de envejecimiento sin relevancia clínica.",
      C: "La fragilidad tiene una relación bien establecida con desenlaces adversos, incluyendo mayor riesgo de complicaciones postoperatorias en pacientes quirúrgicos, siendo utilizada cada vez más en la evaluación preoperatoria de adultos mayores.",
      D: "El diagnóstico de fragilidad se basa en la evaluación clínica (criterios como los de Fried, u otras herramientas validadas), no requiere estudios de imagen avanzados para su identificación.",
      E: "La fragilidad representa un estado de vulnerabilidad aumentada que puede preceder a la discapacidad establecida; son conceptos relacionados pero distintos, y la fragilidad puede identificarse antes de que se desarrolle discapacidad franca, permitiendo intervención temprana.",
    },
    pearls: [
      "A diferencia de la discapacidad establecida, la fragilidad puede ser un estado potencialmente reversible o modificable en etapas tempranas mediante intervenciones dirigidas, lo que subraya la importancia de su identificación oportuna.",
    ],
    referencias: [
      { guia: "Frailty in Older Adults: Evidence for a Phenotype", anio: 2001, organizacion: "Journals of Gerontology" },
    ],
  },
  {
    id: "GERIA-0005",
    especialidad: "Geriatría",
    tema: "Incontinencia urinaria",
    nivel: "Básico",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente adulta mayor presenta pérdida involuntaria de orina al toser, estornudar, o realizar esfuerzo físico, sin urgencia miccional prominente asociada. ¿Cuál es el tipo de incontinencia urinaria más probable, y cuál es el enfoque inicial de manejo no farmacológico?",
    opciones: {
      A: "Incontinencia urinaria de esfuerzo (por debilidad del piso pélvico o del esfínter uretral); el manejo inicial no farmacológico incluye ejercicios de fortalecimiento del piso pélvico (ejercicios de Kegel), que han demostrado mejorar los síntomas en un porcentaje significativo de pacientes",
      B: "Incontinencia de urgencia, que se caracteriza principalmente por pérdida de orina asociada a esfuerzo físico sin sensación de urgencia previa",
      C: "La incontinencia urinaria en adultos mayores no tiene ningún manejo efectivo disponible, siendo considerada una consecuencia inevitable del envejecimiento",
      D: "El manejo inicial de toda incontinencia urinaria, independientemente del tipo, debe ser quirúrgico sin intentar medidas conservadoras previas",
      E: "Los ejercicios de piso pélvico no tienen ninguna evidencia de beneficio en el manejo de la incontinencia urinaria",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El patrón de pérdida involuntaria de orina asociada específicamente a esfuerzo físico (tos, estornudo, ejercicio), sin urgencia miccional prominente, es característico de la incontinencia urinaria de esfuerzo, causada por debilidad del piso pélvico o insuficiencia del esfínter uretral. El manejo inicial no farmacológico de primera línea son los ejercicios de fortalecimiento del piso pélvico (ejercicios de Kegel), que han demostrado mejorar significativamente los síntomas en muchas pacientes cuando se realizan de forma correcta y consistente.",
    justificacionDistractores: {
      B: "La incontinencia de urgencia se caracteriza por una sensación intensa y súbita de necesidad de orinar seguida de pérdida involuntaria, no por el patrón de pérdida asociada específicamente al esfuerzo físico descrito en este caso, que es característico del tipo de esfuerzo.",
      C: "La incontinencia urinaria, incluyendo en adultos mayores, tiene opciones de manejo efectivas disponibles (desde medidas conservadoras hasta farmacológicas o quirúrgicas según el tipo y severidad); no debe considerarse una consecuencia inevitable sin tratamiento posible.",
      D: "El manejo de la incontinencia urinaria sigue típicamente un enfoque escalonado, iniciando con medidas conservadoras (como los ejercicios de piso pélvico) antes de considerar opciones farmacológicas o quirúrgicas más invasivas, no se recurre directamente a la cirugía sin intentar medidas menos invasivas primero.",
      E: "Los ejercicios de piso pélvico tienen evidencia sólida de beneficio específicamente para la incontinencia urinaria de esfuerzo, siendo una recomendación de primera línea bien respaldada en las guías de manejo de esta condición.",
    },
    pearls: [
      "Es importante diferenciar clínicamente entre incontinencia de esfuerzo, de urgencia, y mixta (combinación de ambas), ya que el enfoque terapéutico inicial difiere según el tipo predominante identificado en la evaluación.",
    ],
    referencias: [
      { guia: "American Urological Association/Society of Urodynamics, Female Pelvic Medicine & Urogenital Reconstruction Guideline on the Surgical Treatment of Female Stress Urinary Incontinence", anio: 2023, organizacion: "AUA/SUFU" },
    ],
  },
  {
    id: "GERIA-0006",
    especialidad: "Geriatría",
    tema: "Úlceras por presión",
    nivel: "Básico",
    tipo: "Prevención",
    enunciado:
      "Paciente de edad avanzada, con movilidad reducida y hospitalización prolongada, tiene alto riesgo de desarrollar úlceras por presión. ¿Cuáles son las medidas preventivas fundamentales para reducir este riesgo?",
    opciones: {
      A: "Reposicionamiento regular y frecuente del paciente (para redistribuir la presión sobre prominencias óseas), evaluación sistemática del riesgo mediante herramientas validadas, cuidado apropiado de la piel, y optimización del estado nutricional, siendo estas medidas fundamentales de prevención",
      B: "No existe ninguna medida preventiva efectiva contra las úlceras por presión en pacientes de alto riesgo",
      C: "El reposicionamiento del paciente no tiene ningún impacto en la prevención de úlceras por presión",
      D: "La evaluación de riesgo de úlceras por presión no requiere ninguna herramienta estructurada, basándose únicamente en la impresión clínica no sistemática",
      E: "El estado nutricional del paciente no tiene ninguna relación con el riesgo de desarrollar úlceras por presión",
    },
    respuestaCorrecta: "A",
    explicacion:
      "Las medidas preventivas fundamentales contra las úlceras por presión incluyen el reposicionamiento regular y frecuente del paciente (para redistribuir la presión sobre las prominencias óseas y evitar la isquemia tisular prolongada), la evaluación sistemática del riesgo mediante herramientas validadas (como la escala de Braden), el cuidado apropiado de la piel (manteniéndola limpia y adecuadamente hidratada), y la optimización del estado nutricional (dado que la desnutrición es un factor de riesgo reconocido para el desarrollo y la mala cicatrización de estas lesiones).",
    justificacionDistractores: {
      B: "Sí existen medidas preventivas efectivas y bien establecidas (reposicionamiento, evaluación de riesgo, cuidado de la piel, optimización nutricional) que reducen significativamente la incidencia de úlceras por presión en pacientes de alto riesgo.",
      C: "El reposicionamiento regular es precisamente una de las medidas preventivas más fundamentales y efectivas, ya que redistribuye la presión sobre las prominencias óseas, previniendo la isquemia tisular sostenida que lleva al desarrollo de las úlceras.",
      D: "El uso de herramientas estructuradas y validadas (como la escala de Braden) para la evaluación sistemática del riesgo es una práctica recomendada, ya que proporciona una evaluación más objetiva y reproducible que la impresión clínica no sistemática aislada.",
      E: "El estado nutricional (particularmente la desnutrición proteico-calórica) es un factor de riesgo bien reconocido tanto para el desarrollo de úlceras por presión como para su mala cicatrización una vez establecidas, siendo la optimización nutricional un componente relevante de la prevención.",
    },
    pearls: [
      "Las prominencias óseas de mayor riesgo para el desarrollo de úlceras por presión incluyen el sacro, los talones, las caderas (trocánteres), y los codos, áreas que requieren particular atención en la evaluación cutánea regular de pacientes de alto riesgo.",
    ],
    referencias: [
      { guia: "Prevention and Treatment of Pressure Ulcers/Injuries: Clinical Practice Guideline", anio: 2019, organizacion: "European Pressure Ulcer Advisory Panel / National Pressure Injury Advisory Panel" },
    ],
  },
  {
    id: "GERIA-0007",
    especialidad: "Geriatría",
    tema: "Sarcopenia",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente de edad avanzada presenta pérdida progresiva de masa y fuerza muscular, con impacto funcional en las actividades de la vida diaria. ¿Cuál es el término que describe esta condición, y qué componente (fuerza vs. masa muscular) se prioriza actualmente como criterio inicial de sospecha según el consenso actualizado?",
    opciones: {
      A: "Sarcopenia; el consenso europeo actualizado prioriza la evaluación de la fuerza muscular (por ejemplo, mediante fuerza de prensión) como el parámetro inicial de sospecha, ya que se correlaciona mejor con los desenlaces funcionales adversos que la masa muscular aislada, reservando la confirmación mediante medición de masa muscular para el diagnóstico definitivo",
      B: "La sarcopenia es un término que describe exclusivamente la pérdida de tejido adiposo, sin relación con el músculo esquelético",
      C: "La sarcopenia no tiene ningún impacto funcional reconocido en las actividades de la vida diaria de los adultos mayores",
      D: "El diagnóstico de sarcopenia se basa exclusivamente en la medición de masa muscular por absorciometría de rayos X de doble energía (DEXA), sin considerar la fuerza muscular",
      E: "La sarcopenia es una condición exclusiva de pacientes con enfermedades neuromusculares específicas, no relacionada con el envejecimiento en sí",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La sarcopenia es el término que describe la pérdida progresiva de masa y fuerza muscular relacionada con el envejecimiento, con impacto funcional relevante. El consenso europeo actualizado (EWGSOP2) prioriza la evaluación de la fuerza muscular (por ejemplo, mediante dinamometría de fuerza de prensión) como el parámetro inicial de sospecha y evaluación, dado que se correlaciona mejor con los desenlaces funcionales adversos que la masa muscular medida de forma aislada, reservando la confirmación mediante técnicas de medición de masa muscular (como DEXA o bioimpedancia) para establecer el diagnóstico definitivo una vez que la sospecha inicial basada en fuerza es positiva.",
    justificacionDistractores: {
      B: "La sarcopenia se refiere específicamente a la pérdida de masa y función del músculo esquelético, no del tejido adiposo, siendo estos conceptos fisiopatológicamente distintos.",
      C: "La sarcopenia tiene un impacto funcional bien reconocido, contribuyendo a la disminución de la capacidad para realizar actividades de la vida diaria, aumentando el riesgo de caídas, y afectando la independencia funcional del adulto mayor.",
      D: "El enfoque diagnóstico actualizado prioriza la evaluación inicial de la fuerza muscular (no exclusivamente la masa muscular medida por DEXA) como el primer paso de sospecha, con la medición de masa muscular utilizada para confirmación posterior del diagnóstico.",
      E: "Aunque la sarcopenia puede acelerarse o agravarse en el contexto de ciertas enfermedades, es fundamentalmente una condición relacionada con el proceso de envejecimiento en la población general, no exclusiva de enfermedades neuromusculares específicas.",
    },
    pearls: [
      "El cambio de enfoque hacia priorizar la fuerza muscular (en lugar de solo la masa muscular) como criterio inicial refleja evidencia de que la 'calidad' funcional del músculo tiene mayor relevancia clínica y pronóstica que la cantidad de masa muscular aislada.",
    ],
    referencias: [
      { guia: "Sarcopenia: Revised European Consensus on Definition and Diagnosis (EWGSOP2)", anio: 2019, organizacion: "European Working Group on Sarcopenia in Older People" },
    ],
  },
  {
    id: "GERIA-0008",
    especialidad: "Geriatría",
    tema: "Planificación anticipada de cuidados",
    nivel: "Básico",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente de edad avanzada con múltiples comorbilidades, aún con capacidad de decisión conservada, acude a consulta de rutina. ¿Cuál es el momento apropiado para iniciar una conversación sobre planificación anticipada de cuidados (incluyendo directivas avanzadas y designación de un representante para toma de decisiones), y por qué es preferible ese momento?",
    opciones: {
      A: "Es preferible iniciar esta conversación tempranamente, mientras el paciente aún tiene capacidad de decisión plena y no está en una crisis médica aguda, ya que esto permite una discusión más reflexiva y menos apremiante sobre los valores y preferencias del paciente respecto a su atención futura",
      B: "La planificación anticipada de cuidados solo debe discutirse cuando el paciente ya está en estado terminal o en una crisis médica aguda inminente",
      C: "Esta conversación no tiene ninguna utilidad si el paciente actualmente tiene capacidad de decisión conservada",
      D: "La designación de un representante para la toma de decisiones no es un componente relevante de la planificación anticipada de cuidados",
      E: "Solo los pacientes con diagnóstico de cáncer terminal deben considerar la planificación anticipada de cuidados",
    },
    respuestaCorrecta: "A",
    explicacion:
      "Es preferible iniciar la conversación sobre planificación anticipada de cuidados tempranamente, mientras el paciente aún tiene capacidad de decisión plena y no se encuentra en medio de una crisis médica aguda, ya que esto permite una discusión más reflexiva, menos apremiante emocionalmente, y con mayor oportunidad de explorar en profundidad los valores y preferencias del paciente respecto a su atención médica futura, incluyendo la designación de un representante que pueda tomar decisiones en su nombre si en algún momento pierde esa capacidad.",
    justificacionDistractores: {
      B: "Esperar hasta una crisis médica aguda o el estado terminal para iniciar esta conversación pierde la oportunidad de una discusión reflexiva y tranquila, y puede resultar en decisiones tomadas bajo presión emocional intensa sin el tiempo adecuado para la deliberación.",
      C: "La conversación sobre planificación anticipada de cuidados es precisamente más útil y valiosa cuando el paciente tiene capacidad de decisión conservada, ya que permite que sea el propio paciente quien exprese sus valores y preferencias, en lugar de depender de decisiones de terceros en un momento posterior de incapacidad.",
      D: "La designación de un representante para la toma de decisiones (poder notarial para atención médica) es precisamente un componente central y relevante de la planificación anticipada de cuidados, asegurando que haya alguien designado para tomar decisiones alineadas con los valores del paciente si este pierde la capacidad de decidir.",
      E: "La planificación anticipada de cuidados es relevante y recomendable para cualquier adulto, particularmente aquellos de edad avanzada o con comorbilidades significativas, no se limita exclusivamente a pacientes con diagnóstico de cáncer terminal.",
    },
    pearls: [
      "La planificación anticipada de cuidados no es un evento único, sino un proceso continuo que puede y debe revisarse periódicamente a medida que cambian las circunstancias de salud, los valores, o las preferencias del paciente a lo largo del tiempo.",
    ],
    referencias: [
      { guia: "Advance Care Planning: A Consensus Definition from a Multidisciplinary Delphi Panel", anio: 2017, organizacion: "Journal of Pain and Symptom Management" },
    ],
  },
];

MedIntBankLoader.registrarLote(PREGUNTAS_GERIATRIA);
