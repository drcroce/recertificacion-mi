/**
 * data/questions/gastroenterologia.js
 * Referencias: ACG guías de hemorragia digestiva alta 2021,
 * pancreatitis aguda 2013 (revisión de clasificación de Atlanta),
 * ACG/ECCO enfermedad inflamatoria intestinal.
 */

const PREGUNTAS_GASTROENTEROLOGIA = [
  {
    id: "GASTRO-0001",
    especialidad: "Gastroenterología",
    tema: "Hemorragia digestiva alta",
    nivel: "Intermedio",
    tipo: "Urgencias",
    enunciado:
      "Paciente con hematemesis y melena, hemodinámicamente estable tras reanimación inicial con líquidos. ¿Cuál es el manejo farmacológico inicial más apropiado antes de la endoscopia, y en qué momento debe realizarse la endoscopia una vez estabilizado?",
    opciones: {
      A: "Iniciar inhibidor de bomba de protones intravenoso antes de la endoscopia, y realizar la endoscopia dentro de las primeras 24 horas una vez el paciente esté hemodinámicamente estable",
      B: "No se recomienda ningún tratamiento farmacológico antes de la endoscopia",
      C: "Iniciar antibióticos de amplio espectro como medida principal antes de la endoscopia",
      D: "Realizar la endoscopia únicamente después de 72 horas, independientemente de la estabilidad del paciente",
      E: "Iniciar anticoagulación profiláctica como parte del manejo inicial de la hemorragia digestiva alta",
    },
    respuestaCorrecta: "A",
    explicacion:
      "En sospecha de hemorragia digestiva alta, se recomienda iniciar un inhibidor de bomba de protones intravenoso antes de la endoscopia (puede reducir estigmas de sangrado reciente y la necesidad de terapia endoscópica), y realizar la endoscopia dentro de las primeras 24 horas una vez el paciente esté hemodinámicamente estable, para diagnóstico y tratamiento endoscópico si corresponde.",
    justificacionDistractores: {
      B: "El inicio temprano de IBP intravenoso antes de la endoscopia está respaldado por la evidencia como parte del manejo inicial en sospecha de hemorragia digestiva alta.",
      C: "Los antibióticos de amplio espectro no son la medida farmacológica principal en la hemorragia digestiva alta no variceal; su uso profiláctico específico se reserva para el contexto de sangrado variceal por cirrosis, no como manejo general.",
      D: "Esperar 72 horas para la endoscopia retrasa innecesariamente el diagnóstico y tratamiento; la recomendación es realizarla dentro de las primeras 24 horas una vez lograda la estabilidad hemodinámica.",
      E: "La anticoagulación profiláctica no tiene lugar en el manejo inicial de una hemorragia digestiva activa; de hecho, cualquier anticoagulación previa del paciente debe reevaluarse y frecuentemente revertirse o pausarse en este contexto.",
    },
    pearls: [
      "La endoscopia temprana (dentro de 24 horas) permite tanto el diagnóstico de la causa del sangrado como la terapia endoscópica dirigida (inyección, termocoagulación, clips) cuando corresponde.",
    ],
    referencias: [
      { guia: "ACG Clinical Guideline: Upper Gastrointestinal and Ulcer Bleeding", anio: 2021, organizacion: "ACG" },
    ],
  },
  {
    id: "GASTRO-0002",
    especialidad: "Gastroenterología",
    tema: "Pancreatitis aguda",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con dolor abdominal epigástrico intenso irradiado a espalda, lipasa sérica 5 veces el límite superior normal. ¿Qué criterios se requieren para establecer el diagnóstico de pancreatitis aguda, y es necesaria la tomografía de forma rutinaria para confirmar el diagnóstico en este momento?",
    opciones: {
      A: "Se requieren los tres criterios (dolor característico, elevación enzimática, e imagen) obligatoriamente en todos los casos",
      B: "El diagnóstico requiere al menos 2 de 3 criterios (dolor abdominal característico, lipasa o amilasa ≥3 veces el límite superior normal, hallazgos característicos en imagen); este paciente ya cumple 2 criterios (dolor + enzimas), por lo que no es obligatorio realizar tomografía de rutina para confirmar el diagnóstico en este momento",
      C: "El diagnóstico requiere exclusivamente la elevación enzimática, sin necesidad de correlación clínica",
      D: "La tomografía es obligatoria en todos los pacientes en las primeras 24 horas independientemente de la presentación clínica",
      E: "El diagnóstico de pancreatitis aguda no puede establecerse sin biopsia pancreática",
    },
    respuestaCorrecta: "B",
    explicacion:
      "El diagnóstico de pancreatitis aguda requiere al menos 2 de los 3 criterios: dolor abdominal característico, elevación de lipasa o amilasa sérica al menos 3 veces el límite superior normal, y hallazgos característicos en estudios de imagen. Este paciente ya cumple los dos primeros criterios (dolor característico + lipasa 5 veces el límite normal), por lo que el diagnóstico está establecido sin necesidad de tomografía de rutina en este momento; la imagen se reserva para casos de diagnóstico incierto o para evaluar complicaciones si el curso clínico lo amerita.",
    justificacionDistractores: {
      A: "No se requieren los tres criterios simultáneamente; basta con cumplir 2 de los 3 para establecer el diagnóstico, como ocurre en este caso.",
      C: "La elevación enzimática aislada sin correlación clínica no es suficiente para el diagnóstico definitivo por sí sola según los criterios establecidos; se requiere la combinación con al menos otro criterio.",
      D: "La tomografía no es obligatoria de rutina en todos los pacientes, especialmente si ya se cumplen 2 criterios diagnósticos claros; se reserva para casos de diagnóstico incierto o sospecha de complicaciones, generalmente diferida más allá de las primeras 24-48 horas si se requiere para evaluar necrosis.",
      E: "El diagnóstico de pancreatitis aguda es clínico y bioquímico según los criterios establecidos; no requiere biopsia pancreática, un procedimiento invasivo no indicado de rutina para este diagnóstico.",
    },
    pearls: [
      "Realizar tomografía contrastada demasiado temprano (antes de 72 horas) puede subestimar la extensión de la necrosis pancreática, que se desarrolla progresivamente; por eso se difiere salvo diagnóstico incierto o deterioro clínico.",
    ],
    referencias: [
      { guia: "American College of Gastroenterology Guidelines: Management of Acute Pancreatitis", anio: 2024, organizacion: "ACG" },
    ],
  },
  {
    id: "GASTRO-0003",
    especialidad: "Gastroenterología",
    tema: "Enfermedad inflamatoria intestinal",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con diarrea crónica sanguinolenta, afectación continua desde el recto hacia proximal en la colonoscopia, sin afectación del intestino delgado. ¿Cuál es el diagnóstico más probable, en contraste con la otra principal enfermedad inflamatoria intestinal?",
    opciones: {
      A: "Enfermedad de Crohn, caracterizada por afectación continua limitada al colon",
      B: "Colitis ulcerosa, caracterizada por afectación continua que inicia en el recto y se extiende proximalmente, sin afectación transmural ni del intestino delgado (a diferencia del patrón salteado y transmural de la enfermedad de Crohn)",
      C: "Colitis isquémica, sin relación con un proceso autoinmune crónico",
      D: "Colitis infecciosa aguda, autolimitada, no relacionada con enfermedad inflamatoria intestinal crónica",
      E: "Síndrome de intestino irritable con predominio de diarrea",
    },
    respuestaCorrecta: "B",
    explicacion:
      "El patrón de afectación continua que inicia en el recto y se extiende proximalmente, sin afectación del intestino delgado, es característico de la colitis ulcerosa, que afecta la mucosa de forma continua y superficial. Esto contrasta con la enfermedad de Crohn, que puede afectar cualquier segmento del tubo digestivo (incluyendo intestino delgado) de forma discontinua ('en parches' o salteada) y transmural.",
    justificacionDistractores: {
      A: "La enfermedad de Crohn se caracteriza precisamente por un patrón discontinuo ('salteado') y afectación transmural, que puede incluir el intestino delgado, características opuestas al patrón continuo limitado descrito en este caso.",
      C: "La colitis isquémica típicamente se presenta de forma aguda en el contexto de hipoperfusión (por ejemplo, en pacientes con factores de riesgo vascular), no como un cuadro de diarrea crónica con el patrón endoscópico descrito de afectación continua desde el recto.",
      D: "La colitis infecciosa aguda es autolimitada y no explica un cuadro de diarrea crónica con hallazgos endoscópicos característicos de enfermedad inflamatoria intestinal crónica.",
      E: "El síndrome de intestino irritable no cursa con inflamación mucosa objetivable ni sangrado; es un diagnóstico funcional que no explicaría los hallazgos endoscópicos inflamatorios descritos.",
    },
    pearls: [
      "Regla práctica: la colitis ulcerosa siempre afecta el recto y se extiende de forma continua y proximal, mientras que la enfermedad de Crohn puede 'saltarse' segmentos y afectar cualquier parte del tubo digestivo, desde la boca hasta el ano.",
    ],
    referencias: [
      { guia: "ACG Clinical Guideline: Ulcerative Colitis in Adults", anio: 2019, organizacion: "ACG" },
    ],
  },
  {
    id: "GASTRO-0004",
    especialidad: "Gastroenterología",
    tema: "Enfermedad de Crohn",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con dolor abdominal, diarrea crónica, y pérdida de peso. La colonoscopia muestra lesiones discontinuas ('en parches') con afectación del íleon terminal y úlceras aftosas, respetando el recto. ¿Qué marcador no invasivo es útil para diferenciar actividad inflamatoria de un trastorno funcional, y cuál es el umbral orientativo según la guía ACG 2025?",
    opciones: {
      A: "Calprotectina fecal; un valor por encima de aproximadamente 50-100 µg/g orienta hacia enfermedad inflamatoria activa en lugar de un trastorno funcional como el síndrome de intestino irritable",
      B: "Proteína C reactiva sérica aislada, que tiene sensibilidad suficiente en el 100% de los pacientes con Crohn activo",
      C: "Hemoglobina sérica como único marcador necesario, sin requerir otros estudios",
      D: "Anticuerpos anti-transglutaminasa, específicos para el diagnóstico de enfermedad de Crohn",
      E: "No existen marcadores no invasivos útiles; el diagnóstico depende exclusivamente de la colonoscopia",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El patrón de afectación discontinua ('en parches'), con úlceras aftosas e íleon terminal comprometido mientras se respeta el recto, es característico de la enfermedad de Crohn (a diferencia del patrón continuo desde el recto de la colitis ulcerosa). La guía ACG 2025 recomienda el uso de calprotectina fecal, con un punto de corte orientativo de aproximadamente 50-100 µg/g, para diferenciar enfermedad inflamatoria activa de trastornos no inflamatorios como el síndrome de intestino irritable, siendo un marcador no invasivo útil tanto en el diagnóstico inicial como en el seguimiento.",
    justificacionDistractores: {
      B: "Hasta un 40% de los pacientes con inflamación leve por enfermedad inflamatoria intestinal pueden tener PCR normal, limitando su utilidad como marcador aislado; no alcanza sensibilidad del 100%.",
      C: "La hemoglobina puede estar disminuida por anemia asociada (por inflamación crónica o pérdida de sangre), pero no es un marcador específico de actividad inflamatoria intestinal ni sustituye a la calprotectina fecal.",
      D: "Los anticuerpos anti-transglutaminasa son específicos para el diagnóstico de enfermedad celíaca, no de enfermedad de Crohn; son marcadores de entidades distintas.",
      E: "La calprotectina fecal es precisamente un marcador no invasivo validado y recomendado para apoyar el diagnóstico y monitorizar la actividad de la enfermedad, reduciendo la necesidad de colonoscopias repetidas innecesarias.",
    },
    pearls: [
      "La guía ACG 2025 también formalizó el rol de la ecografía intestinal como herramienta no invasiva complementaria para evaluar la actividad y las complicaciones de la enfermedad de Crohn.",
    ],
    referencias: [
      { guia: "ACG Clinical Guideline: Management of Crohn's Disease in Adults", anio: 2025, organizacion: "ACG" },
    ],
  },
  {
    id: "GASTRO-0005",
    especialidad: "Gastroenterología",
    tema: "Enfermedad por reflujo gastroesofágico",
    nivel: "Básico",
    tipo: "Tratamiento",
    enunciado:
      "Paciente con pirosis típica 2-3 veces por semana, sin síntomas de alarma (disfagia, pérdida de peso, sangrado). ¿Cuál es el manejo inicial más apropiado según la guía ACG de ERGE?",
    opciones: {
      A: "Endoscopia digestiva alta inmediata en todos los casos antes de cualquier tratamiento",
      B: "Prueba empírica con inhibidor de bomba de protones una vez al día, junto con modificaciones del estilo de vida, sin necesidad de endoscopia inicial dado que no hay síntomas de alarma",
      C: "Cirugía antirreflujo como primera línea, sin ensayo previo de tratamiento médico",
      D: "Antiácidos como único tratamiento indicado, evitando los inhibidores de bomba de protones en todos los casos",
      E: "No requiere ningún tratamiento si los síntomas son menos de 3 veces por semana",
    },
    respuestaCorrecta: "B",
    explicacion:
      "En pacientes con síntomas típicos de ERGE sin signos de alarma, la guía ACG recomienda una prueba terapéutica empírica con un inhibidor de bomba de protones una vez al día, junto con modificaciones del estilo de vida (pérdida de peso si aplica, elevar la cabecera de la cama, evitar comidas antes de acostarse), sin necesidad de endoscopia inicial. La endoscopia se reserva para pacientes con síntomas de alarma, síntomas refractarios al tratamiento empírico, o factores de riesgo específicos para esófago de Barrett.",
    justificacionDistractores: {
      A: "La endoscopia inmediata en todos los casos no es necesaria cuando no hay síntomas de alarma; se reserva para esos casos específicos o para síntomas refractarios al tratamiento inicial.",
      C: "La cirugía antirreflujo se considera después de un ensayo adecuado de tratamiento médico, no como primera línea sin intentar el manejo farmacológico inicial.",
      D: "Los inhibidores de bomba de protones son el tratamiento médico más efectivo para ERGE y no deben evitarse de rutina; los antiácidos son útiles para alivio sintomático rápido pero no como tratamiento único de una ERGE con síntomas recurrentes.",
      E: "Los síntomas de pirosis recurrente, incluso con esa frecuencia, ameritan tratamiento para mejorar la calidad de vida y prevenir posibles complicaciones a largo plazo si la exposición ácida es significativa.",
    },
    pearls: [
      "Los síntomas de alarma que ameritan endoscopia temprana en ERGE incluyen disfagia, odinofagia, pérdida de peso involuntaria, sangrado digestivo, anemia, y vómitos persistentes.",
    ],
    referencias: [
      { guia: "ACG Clinical Guideline for the Diagnosis and Management of Gastroesophageal Reflux Disease", anio: 2022, organizacion: "ACG" },
    ],
  },
  {
    id: "GASTRO-0006",
    especialidad: "Gastroenterología",
    tema: "Enfermedad celíaca",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con diarrea crónica, distensión abdominal y ferropenia sin causa evidente. Anticuerpos anti-transglutaminasa tisular IgA marcadamente elevados. ¿Cuál es el siguiente paso apropiado para confirmar el diagnóstico de enfermedad celíaca, y qué consideración es clave respecto a la dieta en ese momento?",
    opciones: {
      A: "Biopsia duodenal mediante endoscopia para confirmar el diagnóstico, y esta debe realizarse mientras el paciente continúa consumiendo gluten en su dieta habitual, ya que iniciar dieta libre de gluten antes de la biopsia puede generar un falso negativo",
      B: "Iniciar dieta libre de gluten de inmediato, sin necesidad de biopsia confirmatoria en ningún caso",
      C: "La biopsia duodenal debe realizarse después de al menos 4 semanas de dieta libre de gluten para mejores resultados",
      D: "El diagnóstico se basa exclusivamente en la serología positiva, sin necesitar nunca confirmación histológica en adultos",
      E: "Se requiere prueba genética de HLA-DQ2/DQ8 como único estudio confirmatorio, sin necesidad de biopsia",
    },
    respuestaCorrecta: "A",
    explicacion:
      "Ante una serología positiva sugestiva de enfermedad celíaca, la guía ACG recomienda confirmar el diagnóstico con biopsia duodenal mediante endoscopia. Es fundamental que el paciente continúe consumiendo gluten en su dieta habitual hasta completar la biopsia, ya que iniciar una dieta libre de gluten antes de la confirmación histológica puede normalizar parcialmente la mucosa intestinal y generar un resultado falso negativo, complicando el diagnóstico definitivo.",
    justificacionDistractores: {
      B: "Aunque en casos pediátricos seleccionados con serología muy elevada se ha considerado evitar la biopsia bajo criterios estrictos, en adultos la confirmación histológica mediante biopsia sigue siendo el estándar recomendado en la mayoría de los casos.",
      C: "Iniciar dieta libre de gluten antes de la biopsia (no después de un período determinado) es precisamente lo que debe evitarse, ya que compromete la precisión diagnóstica de la biopsia al permitir la recuperación parcial de la mucosa.",
      D: "En adultos, la guía recomienda confirmación histológica mediante biopsia en la mayoría de los casos, no basarse exclusivamente en la serología, para evitar diagnósticos erróneos que llevarían a una dieta restrictiva de por vida sin confirmación adecuada.",
      E: "La prueba genética de HLA-DQ2/DQ8 tiene alto valor predictivo negativo (su ausencia hace muy improbable la enfermedad celíaca) pero no es diagnóstica por sí sola, ya que estos alelos son frecuentes en la población general sin necesariamente desarrollar la enfermedad; no reemplaza a la biopsia para confirmación.",
    },
    pearls: [
      "Advertir a los pacientes que no deben iniciar una dieta libre de gluten por cuenta propia antes de completar la evaluación diagnóstica es un punto educativo clave, ya que una vez iniciada la dieta, confirmar el diagnóstico se vuelve mucho más difícil.",
    ],
    referencias: [
      { guia: "ACG Clinical Guidelines: Diagnosis and Management of Celiac Disease", anio: 2023, organizacion: "ACG" },
    ],
  },
  {
    id: "GASTRO-0007",
    especialidad: "Gastroenterología",
    tema: "Síndrome de intestino irritable",
    nivel: "Básico",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con dolor abdominal recurrente asociado a los movimientos intestinales, con cambios en la frecuencia y forma de las deposiciones durante más de 6 meses, sin síntomas de alarma ni hallazgos anormales en la exploración física. ¿Cuál es el enfoque diagnóstico recomendado?",
    opciones: {
      A: "Diagnóstico positivo basado en los criterios sintomáticos (Roma IV), con estudios limitados y dirigidos (por ejemplo, descartar enfermedad celíaca) en lugar de un extenso estudio de exclusión exhaustivo en ausencia de signos de alarma",
      B: "Requiere colonoscopia obligatoria en todos los casos antes de establecer el diagnóstico, independientemente de la edad o síntomas de alarma",
      C: "El síndrome de intestino irritable es un diagnóstico de exclusión que requiere descartar absolutamente todas las demás causas posibles mediante estudios exhaustivos",
      D: "No existen criterios diagnósticos estandarizados para esta condición",
      E: "Se diagnostica únicamente mediante prueba de aliento de hidrógeno, sin considerar criterios clínicos",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La guía ACG recomienda un enfoque de diagnóstico positivo para el síndrome de intestino irritable, basado en los criterios sintomáticos de Roma IV, con estudios limitados y dirigidos según las características clínicas (por ejemplo, serología para enfermedad celíaca), en lugar de un extenso estudio de exclusión exhaustivo en pacientes sin síntomas de alarma, ya que este último enfoque genera estudios innecesarios, costos elevados y retrasos en el tratamiento sin mejorar la precisión diagnóstica.",
    justificacionDistractores: {
      B: "La colonoscopia no es obligatoria en todos los casos; se reserva para pacientes con síntomas de alarma, edad avanzada al inicio de síntomas, o antecedentes familiares relevantes de cáncer colorrectal o enfermedad inflamatoria intestinal.",
      C: "El enfoque moderno se aleja del 'diagnóstico de exclusión exhaustivo' hacia un diagnóstico positivo basado en criterios clínicos bien validados, complementado con estudios dirigidos solo cuando estén indicados.",
      D: "Los criterios de Roma IV son criterios diagnósticos estandarizados y ampliamente utilizados específicamente para el síndrome de intestino irritable y otros trastornos funcionales gastrointestinales.",
      E: "La prueba de aliento de hidrógeno puede ser útil en la evaluación de sobrecrecimiento bacteriano del intestino delgado como diagnóstico diferencial en casos seleccionados, pero no es el método diagnóstico principal del síndrome de intestino irritable, que se basa fundamentalmente en criterios clínicos.",
    },
    pearls: [
      "El cambio hacia un 'diagnóstico positivo' (en vez de exclusión exhaustiva) refleja evidencia de que los criterios de Roma IV tienen buena precisión diagnóstica cuando se aplican correctamente en ausencia de signos de alarma.",
    ],
    referencias: [
      { guia: "ACG Clinical Guideline: Management of Irritable Bowel Syndrome", anio: 2021, organizacion: "ACG" },
    ],
  },
  {
    id: "GASTRO-0008",
    especialidad: "Gastroenterología",
    tema: "Diverticulitis aguda",
    nivel: "Intermedio",
    tipo: "Tratamiento",
    enunciado:
      "Paciente con diverticulitis aguda no complicada (sin absceso, perforación, obstrucción ni signos de sepsis), confirmada por tomografía, hemodinámicamente estable y tolerando vía oral. ¿Cuál es la conducta recomendada respecto al uso de antibióticos?",
    opciones: {
      A: "Los antibióticos pueden omitirse en pacientes seleccionados con diverticulitis aguda no complicada, con manejo sintomático y seguimiento estrecho, según la evidencia que respalda la guía ACG",
      B: "Los antibióticos de amplio espectro son obligatorios en todos los casos de diverticulitis, sin excepción",
      C: "Se requiere hospitalización obligatoria y cirugía de urgencia en todo caso de diverticulitis aguda, incluso no complicada",
      D: "El manejo no complicado no requiere ningún seguimiento posterior una vez resuelto el episodio agudo",
      E: "Los antibióticos deben administrarse por vía intravenosa exclusivamente, incluso en casos leves ambulatorios",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La guía ACG de diverticulitis, basada en ensayos clínicos aleatorizados, respalda que en pacientes seleccionados con diverticulitis aguda no complicada (sin signos de complicación ni comorbilidad significativa), los antibióticos pueden omitirse con manejo sintomático y observación estrecha, ya que estudios han mostrado desenlaces comparables con y sin antibióticos en este subgrupo específico — un cambio significativo respecto a la práctica tradicional de tratar siempre con antibióticos.",
    justificacionDistractores: {
      B: "Ya no se considera obligatorio el uso de antibióticos en todos los casos; la decisión se individualiza según la severidad y las características del paciente, pudiendo omitirse en casos no complicados seleccionados.",
      C: "La diverticulitis no complicada generalmente se maneja de forma ambulatoria en pacientes estables que toleran la vía oral; la hospitalización y cirugía de urgencia se reservan para casos complicados o con falla del manejo conservador.",
      D: "Aunque el episodio agudo se resuelva, se recomienda colonoscopia diferida (generalmente 6-8 semanas después) en pacientes sin colonoscopia reciente, para descartar malignidad subyacente u otras patologías colónicas.",
      E: "La vía de administración (oral vs. intravenosa) depende de la severidad clínica; los casos leves ambulatorios pueden manejarse con antibióticos orales cuando están indicados, no requieren exclusivamente la vía intravenosa.",
    },
    pearls: [
      "Tras un episodio de diverticulitis aguda, se recomienda colonoscopia diferida (no durante el episodio agudo, por riesgo de perforación) aproximadamente 6-8 semanas después, si el paciente no tiene una colonoscopia reciente que haya evaluado adecuadamente el colon.",
    ],
    referencias: [
      { guia: "ACG Clinical Guidelines: Diagnosis and Management of Acute Diverticulitis", anio: 2021, organizacion: "ACG" },
    ],
  },
  {
    id: "GASTRO-0009",
    especialidad: "Gastroenterología",
    tema: "Infección por Helicobacter pylori",
    nivel: "Intermedio",
    tipo: "Farmacología",
    enunciado:
      "Paciente con infección por Helicobacter pylori confirmada, sin tratamiento previo, y sin datos de sensibilidad antibiótica conocida. ¿Cuál es el esquema de primera línea preferido según la guía ACG 2024, y por qué cambió respecto a la práctica tradicional?",
    opciones: {
      A: "Terapia cuádruple con bismuto (inhibidor de bomba de protones, bismuto, tetraciclina y metronidazol) durante 14 días, preferida ahora como primera línea cuando no se conoce la sensibilidad antibiótica, dada la creciente resistencia a claritromicina y levofloxacino",
      B: "Terapia triple estándar con claritromicina (IBP + amoxicilina + claritromicina) sigue siendo la primera línea universal sin cambios respecto a guías previas",
      C: "Monoterapia con amoxicilina durante 7 días como tratamiento suficiente y de elección",
      D: "No se requiere tratamiento antibiótico si el paciente está asintomático, independientemente del resultado de la prueba",
      E: "El tratamiento debe repetirse indefinidamente sin importar el resultado de las pruebas de erradicación posteriores",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La guía ACG 2024 representa un cambio significativo respecto a la guía previa de 2017: ahora recomienda la terapia cuádruple con bismuto (IBP + bismuto + tetraciclina + metronidazol) durante 14 días como la opción preferida de primera línea cuando no se conoce la sensibilidad antibiótica, desplazando a la terapia triple tradicional con claritromicina. Este cambio se debe a las crecientes tasas de resistencia a claritromicina y levofloxacino documentadas en los últimos años, que han reducido significativamente la eficacia de los esquemas que dependen de estos antibióticos cuando se usan sin confirmar sensibilidad.",
    justificacionDistractores: {
      B: "La terapia triple con claritromicina ya no es la primera línea preferida cuando no se conoce la sensibilidad antibiótica, precisamente por las tasas crecientes de resistencia documentadas; su uso ahora se reserva para cuando se ha confirmado sensibilidad a claritromicina.",
      C: "La monoterapia con un solo antibiótico es insuficiente para erradicar H. pylori de forma efectiva; los esquemas de tratamiento requieren múltiples fármacos en combinación (típicamente cuádruple terapia) para lograr tasas adecuadas de erradicación.",
      D: "La infección por H. pylori confirmada tiene indicación de tratamiento independientemente de la presencia de síntomas en la mayoría de los contextos clínicos (incluyendo prevención de úlcera péptica y cáncer gástrico), no solo cuando hay síntomas activos.",
      E: "El tratamiento se administra una vez según el esquema indicado, y se recomienda confirmar la erradicación con una prueba de control (idealmente antígeno fecal o prueba de aliento) después de completado el tratamiento, no repetirlo indefinidamente sin esa confirmación.",
    },
    pearls: [
      "Los esquemas que contienen claritromicina o levofloxacino deben evitarse como primera línea a menos que se haya confirmado sensibilidad a esos antibióticos específicamente, dado el aumento documentado de resistencia (aproximadamente 20% para claritromicina en varias regiones).",
    ],
    referencias: [
      { guia: "ACG Clinical Guideline: Treatment of Helicobacter pylori Infection", anio: 2024, organizacion: "ACG" },
    ],
  },
  {
    id: "GASTRO-0010",
    especialidad: "Gastroenterología",
    tema: "Colecistitis aguda",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con dolor en hipocondrio derecho, fiebre, signo de Murphy positivo, y leucocitosis. Ecografía muestra engrosamiento de la pared vesicular y líquido pericolecístico. ¿Cómo se establece el diagnóstico de colecistitis aguda según las Guías de Tokio, y cuál es el manejo definitivo preferido en un paciente de bajo riesgo quirúrgico?",
    opciones: {
      A: "El diagnóstico se apoya en la combinación de signos locales de inflamación (Murphy positivo, dolor/masa en hipocondrio derecho), signos sistémicos (fiebre, leucocitosis, PCR elevada) e imagen compatible; el manejo definitivo preferido en pacientes de bajo riesgo es la colecistectomía temprana",
      B: "El diagnóstico requiere obligatoriamente colangiopancreatografía retrógrada endoscópica (CPRE) antes de cualquier otro estudio",
      C: "El manejo definitivo siempre es exclusivamente médico con antibióticos, sin considerar cirugía en ningún caso",
      D: "La colecistectomía está contraindicada en la fase aguda bajo cualquier circunstancia, debiendo diferirse siempre varios meses",
      E: "El diagnóstico se basa únicamente en el nivel de bilirrubina sérica, sin considerar hallazgos clínicos ni de imagen",
    },
    respuestaCorrecta: "A",
    explicacion:
      "Según las Guías de Tokio (TG18), el diagnóstico de colecistitis aguda se establece combinando signos locales de inflamación (signo de Murphy positivo, dolor o masa palpable en hipocondrio derecho), signos sistémicos de inflamación (fiebre, PCR elevada, leucocitosis), y hallazgos de imagen característicos (engrosamiento de la pared vesicular, líquido pericolecístico, entre otros). En pacientes de bajo riesgo quirúrgico, el manejo definitivo preferido es la colecistectomía temprana (generalmente laparoscópica), en lugar de manejo conservador prolongado seguido de cirugía diferida.",
    justificacionDistractores: {
      B: "La CPRE no es el estudio inicial para el diagnóstico de colecistitis aguda; se reserva para la sospecha específica de coledocolitiasis o colangitis asociada, no como paso obligatorio previo a otros estudios.",
      C: "El manejo exclusivamente médico se reserva para pacientes con muy alto riesgo quirúrgico donde la cirugía no es una opción segura; en pacientes de bajo riesgo, la colecistectomía temprana es el manejo definitivo preferido, no solo el tratamiento médico.",
      D: "La colecistectomía temprana (dentro de las primeras 72 horas o durante la hospitalización índice) es actualmente preferida sobre diferir la cirugía varios meses, ya que se asocia a menor estancia hospitalaria total sin aumentar las complicaciones en pacientes apropiados.",
      E: "El diagnóstico integra hallazgos clínicos, de laboratorio y de imagen según los criterios de Tokio; la bilirrubina aislada no es el criterio diagnóstico principal de colecistitis (a diferencia de la colangitis, donde la ictericia tiene mayor relevancia diagnóstica).",
    },
    pearls: [
      "Las Guías de Tokio también proporcionan un sistema de gradación de severidad (leve, moderada, severa) que ayuda a decidir el momento óptimo de la cirugía y la necesidad de manejo en cuidados intensivos en los casos más graves.",
    ],
    referencias: [
      { guia: "Tokyo Guidelines 2018 (TG18) for the Diagnosis and Severity Grading of Acute Cholecystitis", anio: 2018, organizacion: "Tokyo Guidelines Revision Committee" },
    ],
  },
  {
    id: "GASTRO-0011",
    especialidad: "Gastroenterología",
    tema: "Pólipos colónicos",
    nivel: "Intermedio",
    tipo: "Prevención",
    enunciado:
      "Paciente de 55 años se somete a colonoscopia de tamizaje que identifica y reseca completamente 2 adenomas tubulares pequeños (<10 mm), sin displasia de alto grado ni componente velloso. ¿Cuál es el intervalo de vigilancia recomendado para la siguiente colonoscopia?",
    opciones: {
      A: "7-10 años, similar al intervalo de tamizaje de riesgo promedio, dado que se trata de adenomas de bajo riesgo (1-2 adenomas tubulares pequeños sin características de alto riesgo)",
      B: "3-6 meses en todos los casos de pólipos resecados, independientemente de sus características",
      C: "1 año, independientemente del número o características de los pólipos encontrados",
      D: "No requiere ninguna colonoscopia de seguimiento futura tras la resección exitosa",
      E: "Nunca menos de 15 años, sin importar los hallazgos",
    },
    respuestaCorrecta: "A",
    explicacion:
      "Para pacientes con 1-2 adenomas tubulares pequeños (<10 mm) sin displasia de alto grado, componente velloso significativo, ni otras características de alto riesgo, las guías de vigilancia post-polipectomía consideran este un hallazgo de bajo riesgo, y recomiendan un intervalo de vigilancia de 7-10 años, similar al intervalo de tamizaje de un paciente de riesgo promedio, en lugar de un seguimiento más frecuente.",
    justificacionDistractores: {
      B: "Un intervalo de 3-6 meses sería excesivamente frecuente e innecesario para adenomas de bajo riesgo completamente resecados; ese intervalo tan corto no está indicado en este escenario de bajo riesgo.",
      C: "Un intervalo de 1 año sería apropiado para hallazgos de mayor riesgo (por ejemplo, adenomas múltiples, de mayor tamaño, con displasia de alto grado, o componente velloso), no para el escenario de bajo riesgo descrito.",
      D: "Aunque el riesgo es bajo, sí se recomienda un seguimiento eventual (7-10 años) en lugar de suspender completamente la vigilancia, dado que el paciente ya demostró capacidad de formar adenomas.",
      E: "Un intervalo tan prolongado (15 años o más) no está respaldado por las guías actuales ni siquiera para el riesgo más bajo; el intervalo recomendado para este escenario específico es de 7-10 años.",
    },
    pearls: [
      "Los intervalos de vigilancia se acortan progresivamente según el número de adenomas, su tamaño (≥10 mm), la presencia de displasia de alto grado, o componente velloso — factores que definen 'adenomas avanzados' de mayor riesgo y ameritan seguimiento más cercano (por ejemplo, 3 años).",
    ],
    referencias: [
      { guia: "Colorectal Cancer Screening for Average-Risk Adults: 2018 Guideline Update from the American Cancer Society", anio: 2018, organizacion: "American Cancer Society / US Multi-Society Task Force" },
    ],
  },
  {
    id: "GASTRO-0012",
    especialidad: "Gastroenterología",
    tema: "Hemorragia digestiva baja",
    nivel: "Intermedio",
    tipo: "Urgencias",
    enunciado:
      "Paciente de 68 años presenta hematoquecia indolora, hemodinámicamente estable tras reanimación inicial. Se sospecha hemorragia digestiva baja de origen diverticular. ¿Cuál es el estudio de elección y el momento apropiado para realizarlo en un paciente estable?",
    opciones: {
      A: "Colonoscopia, idealmente dentro de las primeras 24 horas tras una preparación intestinal adecuada, ya que permite tanto el diagnóstico como la terapia endoscópica dirigida si se identifica el sitio de sangrado",
      B: "Angiografía por tomografía computarizada como único estudio necesario, sin considerar la colonoscopia en ningún momento",
      C: "Laparotomía exploradora inmediata sin estudios diagnósticos previos",
      D: "No se requiere ningún estudio si el sangrado cede espontáneamente, independientemente del origen",
      E: "Endoscopia digestiva alta como primer estudio, ya que toda hematoquecia se origina en el tracto digestivo superior",
    },
    respuestaCorrecta: "A",
    explicacion:
      "En un paciente estable con sospecha de hemorragia digestiva baja, la colonoscopia (idealmente dentro de las primeras 24 horas, tras preparación intestinal adecuada) es el estudio de elección, ya que permite tanto identificar el sitio y la causa del sangrado como ofrecer tratamiento endoscópico dirigido (por ejemplo, clips o inyección) si se localiza una lesión sangrante activa, como podría ser un divertículo.",
    justificacionDistractores: {
      B: "La angiografía por tomografía puede ser útil en sangrado activo brisco donde la colonoscopia no es factible de inmediato o la preparación no es posible, pero no reemplaza a la colonoscopia como estudio de elección en un paciente estable, ya que esta última ofrece también capacidad terapéutica.",
      C: "La cirugía inmediata sin estudios diagnósticos previos es una conducta excesivamente invasiva para un paciente estable; se reserva para casos de sangrado masivo no controlable por medios menos invasivos.",
      D: "Aunque el sangrado ceda espontáneamente, identificar la causa subyacente mediante estudios apropiados es importante para el manejo futuro y la prevención de recurrencias, especialmente en un paciente de 68 años donde debe descartarse también malignidad.",
      E: "Aunque una hemorragia digestiva alta masiva puede manifestarse como hematoquecia, no toda hematoquecia se origina en el tracto digestivo superior; en un paciente estable sin datos que sugieran origen alto, la colonoscopia sigue siendo el estudio de elección inicial.",
    },
    pearls: [
      "La enfermedad diverticular es la causa más común de hemorragia digestiva baja aguda en adultos mayores, aunque la mayoría de los episodios diverticulares se autolimitan sin necesidad de intervención.",
    ],
    referencias: [
      { guia: "ACG Clinical Guideline: Management of Patients With Acute Lower Gastrointestinal Bleeding", anio: 2016, organizacion: "ACG" },
    ],
  },
  {
    id: "GASTRO-0013",
    especialidad: "Gastroenterología",
    tema: "Obstrucción intestinal",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con antecedente de cirugía abdominal previa presenta dolor abdominal cólico, distensión, vómitos, y ausencia de eliminación de gases y heces. La radiografía de abdomen muestra niveles hidroaéreos y asas de intestino delgado dilatadas. ¿Cuál es la causa más probable y el manejo inicial apropiado?",
    opciones: {
      A: "Obstrucción intestinal mecánica, siendo las adherencias postquirúrgicas la causa más común en pacientes con cirugía abdominal previa; el manejo inicial incluye descompresión con sonda nasogástrica, reposición de líquidos y electrolitos, y observación estrecha para detectar signos de compromiso vascular (estrangulamiento) que requerirían cirugía urgente",
      B: "Íleo paralítico, que siempre requiere cirugía inmediata sin período de manejo conservador",
      C: "La presencia de cirugía abdominal previa descarta la posibilidad de obstrucción mecánica",
      D: "El manejo inicial siempre debe ser quirúrgico de urgencia, independientemente de los signos de compromiso vascular",
      E: "No se requiere ninguna intervención ni monitorización si el paciente no tiene fiebre en el momento de la evaluación inicial",
    },
    respuestaCorrecta: "A",
    explicacion:
      "En un paciente con cirugía abdominal previa que presenta el cuadro clínico y radiológico descrito, las adherencias postquirúrgicas son la causa más común de obstrucción intestinal mecánica del intestino delgado. El manejo inicial en ausencia de signos de estrangulamiento (fiebre, taquicardia, dolor desproporcionado, leucocitosis marcada, signos peritoneales) es conservador: descompresión con sonda nasogástrica, reposición de líquidos y electrolitos, con observación estrecha, reservando la cirugía urgente para cuando aparezcan signos de compromiso vascular o falla del manejo conservador.",
    justificacionDistractores: {
      B: "El íleo paralítico (ausencia de peristaltismo sin obstrucción mecánica) generalmente se maneja de forma conservadora identificando y corrigiendo la causa subyacente (por ejemplo, alteraciones electrolíticas, medicamentos, postoperatorio reciente), no con cirugía inmediata de rutina.",
      C: "Todo lo contrario: la cirugía abdominal previa es precisamente el principal factor de riesgo para desarrollar adherencias que causan obstrucción mecánica; no la descarta, sino que la hace más probable.",
      D: "La cirugía de urgencia inmediata sin período de observación no es la conducta estándar en ausencia de signos de estrangulamiento; muchos episodios de obstrucción por adherencias se resuelven con manejo conservador.",
      E: "La ausencia de fiebre en la evaluación inicial no descarta la necesidad de monitorización estrecha, ya que el compromiso vascular puede desarrollarse progresivamente; se requiere reevaluación clínica seriada, no la ausencia total de intervención.",
    },
    pearls: [
      "Los signos de alarma que sugieren estrangulamiento en obstrucción intestinal (y que ameritan cirugía urgente en lugar de manejo conservador prolongado) incluyen: dolor continuo desproporcionado, fiebre, taquicardia, leucocitosis marcada, y signos de irritación peritoneal.",
    ],
    referencias: [
      { guia: "2013 Bologna Guidelines for Diagnosis and Management of Adhesive Small Bowel Obstruction (ASBO): 2013 Update of the Evidence-Based Guidelines from the World Society of Emergency Surgery", anio: 2013, organizacion: "World Society of Emergency Surgery" },
    ],
  },
  {
    id: "GASTRO-0014",
    especialidad: "Gastroenterología",
    tema: "Dispepsia con signos de alarma",
    nivel: "Básico",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente de 58 años presenta dispepsia de reciente inicio, acompañada de pérdida de peso involuntaria y disfagia progresiva. ¿Cuál es la conducta apropiada, y por qué difiere del manejo de la dispepsia no complicada?",
    opciones: {
      A: "Endoscopia digestiva alta temprana, dado que la presencia de signos de alarma (edad avanzada de inicio, pérdida de peso, disfagia) en la dispepsia obliga a descartar causas orgánicas graves, incluyendo malignidad gástrica o esofágica, en lugar de manejo empírico inicial",
      B: "Manejo empírico con inhibidor de bomba de protones durante varios meses antes de considerar cualquier estudio endoscópico, igual que en dispepsia no complicada sin signos de alarma",
      C: "Los signos de alarma en dispepsia no tienen ninguna relevancia clínica y no modifican el abordaje diagnóstico",
      D: "Se debe iniciar quimioterapia empírica sin confirmación histológica ante la sola sospecha clínica",
      E: "La disfagia progresiva es un hallazgo esperado y benigno en el envejecimiento normal, sin relación con patología estructural",
    },
    respuestaCorrecta: "A",
    explicacion:
      "A diferencia de la dispepsia no complicada (que en pacientes jóvenes sin signos de alarma puede manejarse inicialmente con tratamiento empírico), la presencia de signos de alarma —edad de inicio avanzada, pérdida de peso involuntaria, disfagia progresiva, entre otros— obliga a una evaluación endoscópica temprana para descartar causas orgánicas graves, particularmente malignidad esofágica o gástrica, antes de proceder con manejo empírico.",
    justificacionDistractores: {
      B: "El manejo empírico prolongado sin evaluación endoscópica sería inapropiado en presencia de signos de alarma, ya que retrasaría el diagnóstico de una posible malignidad subyacente que requiere identificación temprana.",
      C: "Los signos de alarma son precisamente los que determinan un cambio en el abordaje diagnóstico, orientando hacia evaluación endoscópica temprana en lugar de manejo empírico inicial.",
      D: "Iniciar tratamiento oncológico sin confirmación histológica mediante biopsia no es una práctica apropiada; el diagnóstico definitivo de malignidad requiere confirmación tisular antes de iniciar cualquier tratamiento específico.",
      E: "La disfagia progresiva no es un hallazgo normal del envejecimiento; representa un signo de alarma que requiere evaluación para descartar patología estructural del esófago, incluyendo estenosis benignas o malignas.",
    },
    pearls: [
      "Los signos de alarma clásicos en dispepsia incluyen: edad de inicio >55-60 años, pérdida de peso involuntaria, disfagia, sangrado digestivo o anemia, vómitos persistentes, masa abdominal palpable, y antecedente familiar de cáncer gastrointestinal.",
    ],
    referencias: [
      { guia: "ACG Clinical Guideline for the Diagnosis and Management of Gastroesophageal Reflux Disease", anio: 2022, organizacion: "ACG" },
    ],
  },
  {
    id: "GASTRO-0015",
    especialidad: "Gastroenterología",
    tema: "Esófago de Barrett",
    nivel: "Intermedio",
    tipo: "Prevención",
    enunciado:
      "Paciente con esófago de Barrett confirmado por biopsia, sin displasia. ¿Cuál es el intervalo de vigilancia endoscópica recomendado según la guía ACG 2022?",
    opciones: {
      A: "Vigilancia endoscópica cada 3-5 años en el esófago de Barrett sin displasia, dado el bajo riesgo de progresión maligna documentado en este subgrupo",
      B: "Vigilancia endoscópica mensual en todos los casos de esófago de Barrett, independientemente del grado de displasia",
      C: "No se requiere ninguna vigilancia una vez confirmado el diagnóstico de esófago de Barrett sin displasia",
      D: "El intervalo de vigilancia es idéntico para esófago de Barrett sin displasia y con displasia de alto grado",
      E: "La vigilancia debe realizarse cada 6 meses en todos los casos sin excepción",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La guía ACG 2022 recomienda vigilancia endoscópica cada 3-5 años en pacientes con esófago de Barrett sin displasia, reconociendo el bajo riesgo de progresión maligna en este subgrupo específico. Este intervalo es considerablemente más espaciado que el recomendado para displasia de bajo grado o alto grado, donde el riesgo de progresión es mayor y se requiere vigilancia más frecuente o consideración de terapia ablativa endoscópica.",
    justificacionDistractores: {
      B: "La vigilancia mensual sería excesivamente frecuente e innecesaria para el esófago de Barrett sin displasia, que tiene un riesgo de progresión relativamente bajo documentado en la literatura.",
      C: "Aunque el riesgo es bajo, no se recomienda suspender completamente la vigilancia en el esófago de Barrett sin displasia; se mantiene un intervalo de seguimiento (3-5 años) dado que el riesgo, aunque bajo, no es cero.",
      D: "El intervalo de vigilancia varía significativamente según el grado de displasia: la displasia de alto grado generalmente amerita consideración de terapia ablativa endoscópica en lugar de solo vigilancia prolongada, a diferencia del manejo del Barrett sin displasia.",
      E: "Un intervalo de 6 meses seria más apropiado para displasia de bajo grado (según algunas recomendaciones) o algunos escenarios de mayor riesgo, no para el Barrett sin displasia, donde el intervalo recomendado es más espaciado (3-5 años).",
    },
    pearls: [
      "La guía ACG 2022 recomienda tamizaje con una única endoscopia en pacientes con síntomas crónicos de ERGE y al menos 3 factores de riesgo adicionales para Barrett (sexo masculino, edad >50 años, raza blanca, tabaquismo, obesidad, antecedente familiar).",
    ],
    referencias: [
      { guia: "ACG Clinical Guideline: Diagnosis and Management of Barrett's Esophagus", anio: 2022, organizacion: "ACG" },
    ],
  },
  {
    id: "GASTRO-0016",
    especialidad: "Gastroenterología",
    tema: "Pancreatitis crónica",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con antecedente de consumo crónico de alcohol presenta dolor abdominal recurrente, esteatorrea, y pérdida de peso. La tomografía muestra calcificaciones pancreáticas. ¿Cuál es el diagnóstico más probable y qué complicación endocrina debe vigilarse?",
    opciones: {
      A: "Pancreatitis crónica; debe vigilarse el desarrollo de diabetes mellitus (diabetes pancreatogénica o tipo 3c), dado el daño progresivo tanto de la función exocrina como endocrina de la glándula",
      B: "Pancreatitis aguda recurrente sin ningún componente crónico, sin riesgo de complicaciones endocrinas a largo plazo",
      C: "Las calcificaciones pancreáticas son un hallazgo incidental sin relevancia clínica en este contexto",
      D: "La esteatorrea en este contexto se debe exclusivamente a un trastorno de la motilidad intestinal, sin relación con la función pancreática",
      E: "No existe ninguna relación entre el consumo crónico de alcohol y el desarrollo de pancreatitis crónica",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El cuadro de dolor abdominal recurrente, esteatorrea (por insuficiencia exocrina), pérdida de peso, y calcificaciones pancreáticas en tomografía, en el contexto de consumo crónico de alcohol (la causa más común en muchos contextos), es característico de pancreatitis crónica. Debe vigilarse el desarrollo de diabetes mellitus (llamada diabetes pancreatogénica o tipo 3c), ya que el daño progresivo de la glándula afecta tanto la función exocrina (causando esteatorrea por déficit de enzimas pancreáticas) como la función endocrina (por destrucción progresiva de los islotes productores de insulina).",
    justificacionDistractores: {
      B: "Las calcificaciones pancreáticas y el cuadro clínico descrito (esteatorrea, pérdida de peso crónica) son hallazgos característicos de un proceso crónico con daño estructural establecido, no de episodios aislados de pancreatitis aguda sin componente crónico.",
      C: "Las calcificaciones pancreáticas son un hallazgo característico y clínicamente relevante de pancreatitis crónica avanzada, no un hallazgo incidental sin importancia en este contexto clínico.",
      D: "La esteatorrea en este contexto se explica por la insuficiencia pancreática exocrina (déficit de enzimas digestivas como la lipasa), no por un trastorno primario de la motilidad intestinal.",
      E: "El consumo crónico de alcohol es una de las causas más reconocidas y comunes de pancreatitis crónica en muchas poblaciones, con una relación causal bien establecida en la literatura médica.",
    },
    pearls: [
      "El manejo de la insuficiencia exocrina en pancreatitis crónica incluye reemplazo enzimático pancreático oral con las comidas, mientras que el manejo del dolor y la diabetes pancreatogénica asociada requiere un enfoque individualizado y frecuentemente multidisciplinario.",
    ],
    referencias: [
      { guia: "American College of Gastroenterology Clinical Guideline: Chronic Pancreatitis", anio: 2020, organizacion: "ACG" },
    ],
  },
  {
    id: "GASTRO-0017",
    especialidad: "Gastroenterología",
    tema: "Acalasia",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con disfagia progresiva tanto para sólidos como para líquidos desde el inicio (a diferencia de la progresión típica de sólidos a líquidos), regurgitación de alimentos no digeridos, y pérdida de peso. El esofagograma muestra dilatación esofágica con estrechamiento distal en 'pico de pájaro'. ¿Cuál es el diagnóstico más probable y el estudio confirmatorio de elección?",
    opciones: {
      A: "Acalasia; la manometría esofágica de alta resolución es el estudio confirmatorio de elección, mostrando característicamente ausencia de peristalsis esofágica y relajación incompleta del esfínter esofágico inferior",
      B: "Estenosis péptica benigna; el diagnóstico se confirma únicamente con endoscopia, sin necesidad de manometría",
      C: "La disfagia simultánea para sólidos y líquidos desde el inicio es típica de una obstrucción mecánica progresiva, no de un trastorno motor",
      D: "El diagnóstico de acalasia se descarta si el paciente tiene pérdida de peso",
      E: "El esofagograma con hallazgo de 'pico de pájaro' no tiene ninguna asociación reconocida con trastornos motores esofágicos",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El patrón de disfagia para sólidos y líquidos desde el inicio (a diferencia de la progresión típica de sólidos a líquidos en obstrucción mecánica), regurgitación de alimentos no digeridos, y el hallazgo característico de 'pico de pájaro' en el esofagograma, son sugestivos de acalasia, un trastorno motor primario del esófago. El estudio confirmatorio de elección es la manometría esofágica de alta resolución, que muestra la ausencia de peristalsis esofágica normal junto con la relajación incompleta o ausente del esfínter esofágico inferior.",
    justificacionDistractores: {
      B: "La estenosis péptica benigna generalmente causa disfagia progresiva que inicia con sólidos y avanza a líquidos (patrón mecánico), a diferencia del patrón simultáneo descrito en este caso; además, la manometría es clave para diferenciar un trastorno motor de una causa mecánica.",
      C: "Precisamente lo contrario: la disfagia simultánea para sólidos y líquidos desde el inicio es característica de un trastorno motor (como la acalasia), mientras que la progresión de sólidos a líquidos es más típica de obstrucción mecánica progresiva.",
      D: "La pérdida de peso es un hallazgo común en la acalasia debido a la dificultad progresiva para la ingesta adecuada de alimentos; su presencia no descarta el diagnóstico, es parte del cuadro clínico esperado.",
      E: "El hallazgo de 'pico de pájaro' en el esofagograma baritado es un signo radiológico clásico y característicamente asociado a la acalasia, reflejando el estrechamiento distal del esófago a nivel del esfínter esofágico inferior no relajado.",
    },
    pearls: [
      "Es importante descartar 'pseudoacalasia' (causada por un tumor infiltrante en la unión esofagogástrica que mimetiza acalasia) mediante endoscopia antes de asumir un diagnóstico primario de acalasia, especialmente en pacientes de mayor edad con inicio reciente de síntomas.",
    ],
    referencias: [
      { guia: "ACG Clinical Guideline: Diagnosis and Management of Achalasia", anio: 2020, organizacion: "ACG" },
    ],
  },
  {
    id: "GASTRO-0018",
    especialidad: "Gastroenterología",
    tema: "Isquemia mesentérica aguda",
    nivel: "Avanzado",
    tipo: "Urgencias",
    enunciado:
      "Paciente con fibrilación auricular no anticoagulada presenta dolor abdominal intenso de inicio súbito, desproporcionado a los hallazgos del examen físico (abdomen relativamente blando pese al dolor severo referido). ¿Cuál es el diagnóstico más probable, y por qué la desproporción entre el dolor y los hallazgos del examen es una pista clínica clave?",
    opciones: {
      A: "Isquemia mesentérica aguda (probablemente embólica dado el antecedente de fibrilación auricular no anticoagulada); el dolor desproporcionado al examen físico es una pista clínica clásica porque refleja el sufrimiento isquémico intestinal en una fase donde aún no hay signos peritoneales francos (que aparecerían con la progresión a infarto transmural), por lo que un examen físico relativamente benigno NO debe tranquilizar al clínico ante esta sospecha",
      B: "El dolor desproporcionado al examen físico descarta por completo cualquier patología abdominal grave",
      C: "Gastroenteritis viral simple, sin relación con el antecedente de fibrilación auricular",
      D: "El diagnóstico de isquemia mesentérica requiere obligatoriamente signos peritoneales floridos desde el inicio del cuadro para ser considerado",
      E: "La fibrilación auricular no tiene ninguna relación con el riesgo de isquemia mesentérica aguda",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La isquemia mesentérica aguda, particularmente de origen embólico en el contexto de fibrilación auricular no anticoagulada (fuente embolígena reconocida), se caracteriza clásicamente por dolor abdominal intenso desproporcionado a los hallazgos relativamente escasos del examen físico en las etapas iniciales, precisamente porque el compromiso isquémico de la mucosa intestinal genera dolor intenso antes de que se desarrolle el infarto transmural con signos peritoneales floridos. Esta discordancia es una pista clínica clásica que debe elevar la sospecha diagnóstica, no tranquilizar al clínico.",
    justificacionDistractores: {
      B: "Es precisamente lo contrario: el dolor desproporcionado al examen físico es una señal de alarma clásica para isquemia mesentérica, no un hallazgo que descarte patología grave; de hecho, aumenta la sospecha diagnóstica.",
      C: "La gastroenteritis viral no explica el patrón de dolor desproporcionado descrito, y el antecedente de fibrilación auricular no anticoagulada es un dato epidemiológico relevante para isquemia mesentérica embólica que no debe pasarse por alto.",
      D: "Esperar signos peritoneales floridos antes de considerar el diagnóstico retrasa peligrosamente la sospecha e intervención; la ausencia de estos signos en etapas tempranas no descarta isquemia mesentérica, es precisamente el patrón clínico esperado en esa fase.",
      E: "La fibrilación auricular es una fuente reconocida de émbolos que pueden ocluir la arteria mesentérica superior, siendo la causa embólica una de las etiologías importantes de isquemia mesentérica aguda.",
    },
    pearls: [
      "'Dolor desproporcionado al examen físico' es una de las frases clave más asociadas con isquemia mesentérica aguda en la literatura médica; reconocerla tempranamente es crucial dado que el retraso diagnóstico se asocia a mortalidad muy elevada.",
    ],
    referencias: [
      { guia: "American Gastroenterological Association Institute Guideline on the Diagnosis and Management of Acute Mesenteric Ischemia", anio: 2000, organizacion: "AGA" },
    ],
  },
  {
    id: "GASTRO-0019",
    especialidad: "Gastroenterología",
    tema: "Apendicitis aguda",
    nivel: "Básico",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente joven presenta dolor abdominal que inició de forma difusa periumbilical y migró hacia la fosa iliaca derecha, acompañado de anorexia, náuseas, y fiebre leve. Al examen, dolor a la palpación en el punto de McBurney con signos de irritación peritoneal localizada. ¿Cuál es el diagnóstico más probable y la conducta apropiada?",
    opciones: {
      A: "Apendicitis aguda; el diagnóstico es principalmente clínico en presentaciones típicas, y el manejo definitivo es la apendicectomía (aunque el tratamiento antibiótico solo se ha estudiado como alternativa en casos seleccionados de apendicitis no complicada)",
      B: "Diverticulitis aguda, ya que el dolor migratorio es un hallazgo característico exclusivo de esa entidad",
      C: "El diagnóstico de apendicitis requiere obligatoriamente tomografía computarizada en todos los casos, independientemente de la presentación clínica",
      D: "No se requiere ninguna intervención si el dolor cede parcialmente con analgésicos",
      E: "La migración del dolor de la región periumbilical a la fosa iliaca derecha no tiene ningún valor diagnóstico reconocido",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El patrón clásico de dolor periumbilical que migra a la fosa iliaca derecha, junto con anorexia, náuseas, fiebre leve, y dolor localizado en el punto de McBurney con signos de irritación peritoneal, es altamente sugestivo de apendicitis aguda. En presentaciones clínicas típicas, el diagnóstico puede establecerse principalmente por criterios clínicos, aunque la imagen (ecografía o tomografía) se usa frecuentemente para confirmación, especialmente en presentaciones atípicas. El manejo definitivo estándar es la apendicectomía, aunque estudios recientes han evaluado el tratamiento antibiótico como alternativa en casos seleccionados de apendicitis no complicada.",
    justificacionDistractores: {
      B: "El dolor migratorio periumbilical a fosa iliaca derecha es un patrón clásico específicamente descrito para apendicitis aguda, no para diverticulitis (que típicamente se localiza en fosa iliaca izquierda y no sigue este patrón migratorio característico).",
      C: "Aunque la tomografía es frecuentemente utilizada, especialmente en presentaciones atípicas o para confirmación, no es obligatoria en todos los casos; presentaciones clínicas clásicas y típicas pueden diagnosticarse principalmente por criterios clínicos, con o sin apoyo de ecografía.",
      D: "La mejoría parcial del dolor con analgésicos no descarta apendicitis aguda ni elimina la necesidad de evaluación e intervención apropiada; el riesgo de progresión a perforación persiste si no se trata la causa subyacente.",
      E: "El patrón de dolor migratorio (de periumbilical a fosa iliaca derecha) es precisamente uno de los elementos clínicos con mayor valor diagnóstico descritos para apendicitis aguda en la evaluación clásica.",
    },
    pearls: [
      "El dolor que inicia periumbilical (referido, por inervación visceral) y luego migra a fosa iliaca derecha (dolor somático localizado, por irritación peritoneal directa) refleja la progresión fisiopatológica típica de la apendicitis, desde inflamación visceral inicial hasta irritación peritoneal parietal focal.",
    ],
    referencias: [
      { guia: "2020 World Society of Emergency Surgery (WSES) Jerusalem Guidelines for Diagnosis and Treatment of Acute Appendicitis", anio: 2020, organizacion: "WSES" },
    ],
  },
  {
    id: "GASTRO-0020",
    especialidad: "Gastroenterología",
    tema: "Gastroparesia",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con diabetes tipo 1 de larga evolución presenta saciedad temprana, náuseas, vómitos de alimentos no digeridos, y distensión postprandial, sin evidencia de obstrucción mecánica en la endoscopia. ¿Cuál es el estudio confirmatorio de elección para el diagnóstico de gastroparesia, y qué componente del manejo es fundamental además del tratamiento farmacológico?",
    opciones: {
      A: "Gammagrafía de vaciamiento gástrico con alimento sólido marcado (el estudio de referencia), junto con modificaciones dietéticas (comidas pequeñas y frecuentes, reducción de grasa y fibra) como componente fundamental del manejo, además de la optimización del control glucémico",
      B: "La endoscopia digestiva alta por sí sola es suficiente para confirmar el diagnóstico de gastroparesia, sin necesidad de estudios funcionales adicionales",
      C: "El diagnóstico de gastroparesia no requiere descartar obstrucción mecánica antes de confirmar el diagnóstico funcional",
      D: "El control glucémico no influye en los síntomas ni en el manejo de la gastroparesia diabética",
      E: "La tomografía computarizada de abdomen es el estudio de elección para confirmar gastroparesia",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La gammagrafía de vaciamiento gástrico con alimento sólido marcado es el estudio de referencia para confirmar el diagnóstico de gastroparesia, una vez descartada causa mecánica obstructiva (mediante endoscopia, como ya se hizo en este caso). El manejo integral incluye modificaciones dietéticas (comidas pequeñas y frecuentes, con reducción de contenido graso y fibra, que retrasan el vaciamiento gástrico) junto con la optimización del control glucémico, ya que la hiperglucemia aguda por sí misma puede retrasar el vaciamiento gástrico y empeorar los síntomas.",
    justificacionDistractores: {
      B: "La endoscopia es fundamental para descartar obstrucción mecánica (un paso necesario antes de diagnosticar gastroparesia funcional), pero no confirma por sí sola el diagnóstico de gastroparesia, que requiere un estudio funcional específico como la gammagrafía de vaciamiento.",
      C: "Descartar obstrucción mecánica es un paso esencial y previo antes de establecer el diagnóstico de gastroparesia (un trastorno funcional), ya que los síntomas pueden superponerse con los de una obstrucción mecánica no diagnosticada.",
      D: "El control glucémico sí influye directamente en los síntomas de gastroparesia diabética; la hiperglucemia aguda retrasa el vaciamiento gástrico, por lo que su optimización es un componente relevante del manejo integral.",
      E: "La tomografía computarizada no es el estudio de elección para confirmar gastroparesia; es más útil para descartar otras causas estructurales, pero el diagnóstico funcional específico requiere un estudio de vaciamiento gástrico como la gammagrafía.",
    },
    pearls: [
      "La gastroparesia diabética es más frecuente en pacientes con diabetes de larga evolución y mal control glucémico crónico, reflejando el daño progresivo del sistema nervioso autónomo que regula la motilidad gastrointestinal.",
    ],
    referencias: [
      { guia: "ACG Clinical Guideline: Gastroparesis", anio: 2022, organizacion: "ACG" },
    ],
  },
];

MedIntBankLoader.registrarLote(PREGUNTAS_GASTROENTEROLOGIA);
