/**
 * data/questions/neurologia.js
 * Referencias: 2026 AHA/ASA Guideline for Early Management of Acute
 * Ischemic Stroke (confirmado vigente, reemplaza 2018/2019), guías
 * de status epilepticus (AES 2016), Guillain-Barré (EFNS/PNS).
 */

const PREGUNTAS_NEUROLOGIA = [
  {
    id: "NEURO-0001",
    especialidad: "Neurología",
    tema: "Enfermedad cerebrovascular",
    nivel: "Avanzado",
    tipo: "Urgencias",
    enunciado:
      "Paciente con síntomas de inicio súbito de hemiparesia derecha y afasia, con última hora conocida sin síntomas hace 2 horas. TAC de cráneo sin contraste no muestra hemorragia. Sin contraindicaciones identificadas. ¿Cuál es la conducta más apropiada?",
    opciones: {
      A: "No administrar trombolisis por estar fuera de ventana, y esperar únicamente manejo de soporte",
      B: "Administrar trombolisis intravenosa (alteplasa o tenecteplasa) dado que se encuentra dentro de la ventana de tratamiento, y evaluar elegibilidad para trombectomía mecánica según los hallazgos de imagen vascular",
      C: "Iniciar anticoagulación terapéutica inmediata en lugar de trombolisis",
      D: "Solicitar resonancia magnética completa antes de cualquier decisión terapéutica, independientemente del tiempo que esto tome",
      E: "Trombolisis contraindicada de forma absoluta por la sola presencia de afasia",
    },
    respuestaCorrecta: "B",
    explicacion:
      "Con un tiempo de evolución de 2 horas desde el inicio de síntomas (dentro de la ventana de 4.5 horas) y sin hemorragia en la TAC ni contraindicaciones identificadas, el paciente es candidato a trombolisis intravenosa. Además, debe evaluarse la posibilidad de trombectomía mecánica si hay evidencia de oclusión de gran vaso en la imagen vascular, ya que ambas terapias pueden combinarse cuando están indicadas.",
    justificacionDistractores: {
      A: "Dos horas de evolución está claramente dentro de la ventana terapéutica establecida para trombolisis (hasta 4.5 horas en pacientes elegibles); no está fuera de ventana.",
      C: "La anticoagulación terapéutica inmediata no es el tratamiento de la fase aguda del ictus isquémico candidato a reperfusión; de hecho, puede aumentar el riesgo de transformación hemorrágica y no reemplaza a la trombolisis en este contexto.",
      D: "Solicitar una resonancia magnética completa antes de decidir el tratamiendo retrasaría innecesariamente la trombolisis, cuando la TAC sin contraste (mucho más rápida) ya es suficiente para descartar hemorragia y proceder con el tratamiento dentro de la ventana crítica de tiempo.",
      E: "La afasia es un síntoma de ictus isquémico candidato a tratamiento, no una contraindicación para trombolisis; de hecho, forma parte de la evaluación de severidad (escala NIHSS) que apoya la indicación de tratamiento.",
    },
    pearls: [
      "'Tiempo es cerebro': cada minuto de retraso en la reperfusión se asocia a pérdida de tejido cerebral viable; los objetivos de tiempo puerta-aguja son un indicador clave de calidad en el manejo del ictus agudo.",
    ],
    referencias: [
      { guia: "2026 Guideline for the Early Management of Patients With Acute Ischemic Stroke", anio: 2026, organizacion: "AHA/ASA" },
    ],
  },
  {
    id: "NEURO-0002",
    especialidad: "Neurología",
    tema: "Estado epiléptico",
    nivel: "Avanzado",
    tipo: "Urgencias",
    enunciado:
      "Paciente con crisis convulsiva tónico-clónica generalizada que ha durado más de 5 minutos sin recuperación de conciencia entre episodios. ¿Cuál es el tratamiento de primera línea inmediato?",
    opciones: {
      A: "Fenitoína intravenosa como primera línea inmediata",
      B: "Una benzodiacepina (lorazepam intravenoso, o alternativas como midazolam intramuscular o diazepam si no hay acceso IV disponible) como tratamiento de primera línea",
      C: "Observación sin tratamiento farmacológico durante los primeros 10 minutos",
      D: "Ácido valproico oral como primera línea",
      E: "Iniciar anestesia general de inmediato sin intentar tratamiento de primera y segunda línea previamente",
    },
    respuestaCorrecta: "B",
    explicacion:
      "Una convulsión que dura 5 minutos o más, o convulsiones repetidas sin recuperación de conciencia entre ellas, define el estado epiléptico y requiere tratamiento inmediato. Las benzodiacepinas (lorazepam intravenoso es la opción mejor estudiada; midazolam intramuscular o diazepam son alternativas válidas si no hay acceso IV) son el tratamiento de primera línea, seguidas de un antiepiléptico de segunda línea (fenitoína, ácido valproico o levetiracetam) si la convulsión no cede.",
    justificacionDistractores: {
      A: "La fenitoína es un fármaco de segunda línea, administrado después de las benzodiacepinas si la convulsión persiste, no como primera línea inmediata.",
      C: "El estado epiléptico requiere tratamiento farmacológico inmediato; la observación sin tratamiento durante los primeros minutos expone a mayor riesgo de daño neuronal y complicaciones sistémicas.",
      D: "El ácido valproico oral no es apropiado en una emergencia donde se requiere control rápido; además, en el contexto agudo se prefieren formulaciones intravenosas, y como fármaco de segunda línea, no de primera.",
      E: "La anestesia general (estado epiléptico refractario) se reserva para cuando el tratamiento de primera y segunda línea ha fallado; no es la conducta inicial.",
    },
    pearls: [
      "La definición operativa de estado epiléptico convulsivo (5 minutos de actividad continua o convulsiones repetidas sin recuperación) refleja la evidencia de que retrasar el tratamiento reduce la eficacia de las benzodiacepinas y aumenta la morbilidad.",
    ],
    referencias: [
      { guia: "Evidence-based Guideline: Treatment of Convulsive Status Epilepticus in Children and Adults", anio: 2016, organizacion: "American Epilepsy Society" },
    ],
  },
  {
    id: "NEURO-0003",
    especialidad: "Neurología",
    tema: "Síndrome de Guillain-Barré",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con debilidad ascendente simétrica de inicio en miembros inferiores, arreflexia, y antecedente de infección gastrointestinal 2 semanas antes. Punción lumbar muestra disociación albúmino-citológica (proteínas elevadas, celularidad normal). ¿Cuál es el diagnóstico más probable y una consideración clave del manejo?",
    opciones: {
      A: "Miastenia gravis; iniciar piridostigmina como tratamiento principal",
      B: "Síndrome de Guillain-Barré; monitorización estrecha de la función respiratoria (capacidad vital) por riesgo de insuficiencia respiratoria, además de considerar inmunoglobulina intravenosa o plasmaféresis",
      C: "Esclerosis múltiple; iniciar corticoides en pulsos como tratamiento único",
      D: "Compresión medular aguda; requiere resonancia magnética urgente antes de cualquier otra consideración diagnóstica",
      E: "Botulismo; el tratamiento principal es antibiótico de amplio espectro",
    },
    respuestaCorrecta: "B",
    explicacion:
      "La debilidad ascendente simétrica con arreflexia, el antecedente de infección precedente, y la disociación albúmino-citológica en el líquido cefalorraquídeo son característicos del síndrome de Guillain-Barré. Un aspecto crítico del manejo es la monitorización estrecha de la función respiratoria (mediante capacidad vital forzada seriada), dado el riesgo de progresión a insuficiencia respiratoria que puede requerir ventilación mecánica; el tratamiento específico incluye inmunoglobulina intravenosa o plasmaféresis.",
    justificacionDistractores: {
      A: "La miastenia gravis se caracteriza por debilidad fluctuante con fatigabilidad, típicamente con afectación ocular/bulbar prominente, sin la disociación albúmino-citológica descrita ni el patrón ascendente clásico de Guillain-Barré.",
      C: "La esclerosis múltiple no se presenta típicamente con debilidad ascendente simétrica ni con disociación albúmino-citológica; además, los corticoides no son el tratamiento del síndrome de Guillain-Barré.",
      D: "El patrón clínico (debilidad simétrica ascendente con arreflexia, precedida de infección, con hallazgo característico en LCR) es clásico de un proceso desmielinizante periférico, no de compresión medular, que además cursaría con un nivel sensitivo definido y hallazgos asimétricos habitualmente.",
      E: "El botulismo también causa debilidad, pero típicamente con patrón descendente y compromiso de pares craneales prominente desde el inicio, y su tratamiento no es antibiótico sino antitoxina específica; el cuadro descrito es más consistente con Guillain-Barré.",
    },
    pearls: [
      "La monitorización seriada de la capacidad vital forzada es clave en Guillain-Barré: una caída significativa predice la necesidad de soporte ventilatorio antes de que aparezca insuficiencia respiratoria franca.",
    ],
    referencias: [
      { guia: "European Academy of Neurology/Peripheral Nerve Society Guideline on Diagnosis and Treatment of Guillain-Barré Syndrome", anio: 2023, organizacion: "European Academy of Neurology / Peripheral Nerve Society" },
    ],
  },
  {
    id: "NEURO-0004",
    especialidad: "Neurología",
    tema: "Cefalea",
    nivel: "Básico",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente de 68 años, sin antecedente de cefaleas previas, presenta cefalea intensa de inicio súbito ('la peor de su vida'), alcanzando intensidad máxima en segundos. ¿Cuál es la conducta inicial más apropiada?",
    opciones: {
      A: "Tranquilizar y dar analgesia ambulatoria, ya que la mayoría de las cefaleas son benignas",
      B: "Evaluación urgente con neuroimagen (TAC de cráneo sin contraste) para descartar hemorragia subaracnoidea, dado el patrón de alarma ('cefalea en trueno')",
      C: "Iniciar tratamiento empírico para migraña sin evaluación adicional",
      D: "Solicitar únicamente pruebas de laboratorio de rutina sin neuroimagen",
      E: "Diferir la evaluación 1-2 semanas si el dolor cede con analgésicos comunes",
    },
    respuestaCorrecta: "B",
    explicacion:
      "Una cefalea de inicio súbito que alcanza intensidad máxima en segundos ('cefalea en trueno'), especialmente en un paciente sin antecedente de cefaleas similares previas, es una señal de alarma que obliga a descartar hemorragia subaracnoidea de forma urgente mediante neuroimagen (TAC de cráneo sin contraste), y si es negativa pero la sospecha persiste, considerar punción lumbar para buscar xantocromía.",
    justificacionDistractores: {
      A: "El patrón de cefalea en trueno de inicio súbito en un paciente sin cefaleas previas es una señal de alarma ('red flag') que no debe manejarse como una cefalea benigna sin evaluación urgente.",
      C: "Aunque la migraña puede presentarse con cefalea intensa, el patrón de inicio súbito alcanzando el máximo en segundos, sin antecedente previo, no es típico de migraña y requiere descartar causas graves antes de asumir ese diagnóstico.",
      D: "Los laboratorios de rutina no descartan hemorragia subaracnoidea; la neuroimagen urgente es el estudio indicado ante este patrón de alarma.",
      E: "Diferir la evaluación expone al paciente a un riesgo significativo si la causa es una hemorragia subaracnoidea, que requiere diagnóstico y manejo urgente para prevenir resangrado y complicaciones.",
    },
    pearls: [
      "La 'cefalea en trueno' (thunderclap headache) —máxima intensidad en menos de un minuto— es una señal de alarma clásica que obliga a descartar hemorragia subaracnoidea, disección arterial cervicocefálica, y otras causas graves antes de atribuirla a una causa primaria benigna.",
    ],
    referencias: [
      { guia: "Guidelines for the Management of Aneurysmal Subarachnoid Hemorrhage", anio: 2023, organizacion: "AHA/ASA" },
    ],
  },
  {
    id: "NEURO-0005",
    especialidad: "Neurología",
    tema: "Esclerosis múltiple",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado:
      "Mujer de 29 años presenta un episodio de neuritis óptica. La resonancia magnética muestra lesiones desmielinizantes en la sustancia blanca periventricular y yuxtacortical. ¿Qué concepto central sustentan los criterios de McDonald para el diagnóstico de esclerosis múltiple, y qué cambio reciente (revisión 2024) es relevante conocer?",
    opciones: {
      A: "Los criterios se basan en demostrar diseminación en espacio (lesiones en distintas localizaciones del sistema nervioso central) y en tiempo; la revisión 2024 amplió las localizaciones anatómicas válidas (incorporando el nervio óptico) y permite mayor apoyo diagnóstico mediante biomarcadores como el signo de la vena central",
      B: "El diagnóstico de esclerosis múltiple se basa exclusivamente en los síntomas clínicos, sin ningún rol para la resonancia magnética",
      C: "Los criterios de McDonald no han sido revisados desde su versión original y siguen siendo idénticos a los de hace más de dos décadas",
      D: "Un único episodio clínico aislado, sin ningún estudio adicional, siempre es suficiente para el diagnóstico definitivo de esclerosis múltiple",
      E: "El diagnóstico requiere obligatoriamente la presencia de bandas oligoclonales en LCR en todos los casos, sin excepción, independientemente de los hallazgos clínicos y radiológicos",
    },
    respuestaCorrecta: "A",
    explicacion:
      "Los criterios de McDonald se basan en el concepto central de demostrar diseminación en espacio (evidencia de lesiones en múltiples localizaciones características del sistema nervioso central) y diseminación en tiempo (evidencia de que las lesiones ocurrieron en momentos distintos), permitiendo un diagnóstico más temprano y preciso que basarse solo en múltiples ataques clínicos separados. La revisión 2024 (publicada en 2025) introdujo cambios significativos: el nervio óptico ahora cuenta como una quinta localización anatómica válida, y se incorporaron biomarcadores de apoyo como el signo de la vena central y las lesiones con anillo paramagnético para aumentar la especificidad diagnóstica en casos de incertidumbre.",
    justificacionDistractores: {
      B: "La resonancia magnética tiene un rol central y fundamental en los criterios de McDonald, tanto para demostrar diseminación en espacio como en tiempo; el diagnóstico no se basa exclusivamente en la clínica.",
      C: "Los criterios de McDonald han sido revisados varias veces desde su introducción (2001, 2005, 2010, 2017, y la revisión más reciente de 2024), incorporando avances en biomarcadores y neuroimagen en cada actualización.",
      D: "Un episodio clínico aislado sin evidencia adicional que demuestre diseminación en espacio y tiempo generalmente no es suficiente para el diagnóstico definitivo; se requiere la evidencia paraclínica correspondiente según los criterios vigentes.",
      E: "Las bandas oligoclonales en LCR son un hallazgo de apoyo importante que puede sustituir el criterio de diseminación en tiempo en ciertos escenarios, pero no son un requisito absoluto y obligatorio en todos los casos según los criterios vigentes.",
    },
    pearls: [
      "La revisión 2024 de los criterios de McDonald representa el cambio más significativo desde su introducción, permitiendo diagnósticos potencialmente más tempranos mediante el uso de biomarcadores avanzados de resonancia magnética y líquido cefalorraquídeo.",
    ],
    referencias: [
      { guia: "Diagnosis of Multiple Sclerosis: 2024 Revisions of the McDonald Criteria", anio: 2025, organizacion: "The Lancet Neurology / International Panel" },
    ],
  },
  {
    id: "NEURO-0006",
    especialidad: "Neurología",
    tema: "Miastenia gravis",
    nivel: "Avanzado",
    tipo: "Urgencias",
    enunciado:
      "Paciente con miastenia gravis conocida desarrolla debilidad progresiva, disfagia marcada y dificultad respiratoria tras un cuadro de infección respiratoria. ¿Cuál es la conducta apropiada respecto a la monitorización y el tratamiento de esta crisis miasténica?",
    opciones: {
      A: "Monitorización estrecha de la función respiratoria (capacidad vital forzada, fuerza inspiratoria negativa) con umbral bajo para ingreso a cuidados intensivos, e inicio de plasmaféresis o inmunoglobulina intravenosa como tratamiento de rescate",
      B: "Aumentar la dosis de piridostigmina como única medida, sin necesidad de monitorización respiratoria adicional",
      C: "Iniciar corticoides en dosis alta de inmediato como primera medida, sin considerar el riesgo de empeoramiento transitorio de la debilidad",
      D: "No requiere ningún cambio en el manejo habitual ambulatorio, ya que las crisis miasténicas se resuelven espontáneamente",
      E: "Suspender por completo la piridostigmina de inmediato en todos los casos de crisis, sin excepción",
    },
    respuestaCorrecta: "A",
    explicacion:
      "Una crisis miasténica (debilidad que compromete la función respiratoria o la capacidad de proteger la vía aérea, frecuentemente precipitada por infecciones) requiere monitorización respiratoria estrecha con un umbral bajo para el ingreso a cuidados intensivos, dado el riesgo de insuficiencia respiratoria que puede progresar rápidamente. El tratamiento de rescate de elección es la plasmaféresis o la inmunoglobulina intravenosa, que actúan más rápidamente que los inmunosupresores de mantenimiento para revertir la crisis aguda.",
    justificacionDistractores: {
      B: "Aumentar solo la piridostigmina sin abordar la crisis de fondo ni monitorizar la función respiratoria es insuficiente ante una crisis con compromiso respiratorio; además, el exceso de piridostigmina puede causar una crisis colinérgica que empeora la debilidad.",
      C: "Los corticoides en dosis alta pueden causar un empeoramiento transitorio de la debilidad muscular en los primeros días de tratamiento, por lo que se recomienda precaución al iniciarlos en el contexto agudo de una crisis, prefiriendo primero PLEX o IVIg para estabilizar al paciente.",
      D: "La crisis miasténica es una emergencia neurológica con riesgo real de insuficiencia respiratoria que requiere intervención activa; no se resuelve espontáneamente sin tratamiento ni monitorización adecuada.",
      E: "La suspensión completa de la piridostigmina no es la conducta estándar en todos los casos; de hecho, en pacientes intubados se individualiza su continuación considerando el riesgo de aumento de secreciones, pero no se suspende como regla absoluta en toda crisis.",
    },
    pearls: [
      "Las infecciones (particularmente respiratorias) son un desencadenante común de crisis miasténica; siempre debe buscarse y tratarse activamente un factor precipitante en estos episodios.",
    ],
    referencias: [
      { guia: "International Consensus Guidance for Management of Myasthenia Gravis", anio: 2021, organizacion: "Myasthenia Gravis Foundation of America" },
    ],
  },
  {
    id: "NEURO-0007",
    especialidad: "Neurología",
    tema: "Migraña",
    nivel: "Básico",
    tipo: "Tratamiento",
    enunciado:
      "Paciente con migraña episódica de intensidad moderada-severa, que no ha respondido adecuadamente a AINE en dosis apropiadas tomados tempranamente durante el ataque. ¿Cuál es el siguiente paso recomendado en el tratamiento agudo?",
    opciones: {
      A: "Cambiar a un triptán para el siguiente ataque, dado que la falta de respuesta a AINE en dosis adecuada justifica escalar a esta clase terapéutica",
      B: "Aumentar indefinidamente la dosis del mismo AINE sin considerar otras clases de fármacos",
      C: "Los opioides son la primera alternativa recomendada tras fallo de AINE",
      D: "No existen otras opciones farmacológicas más allá de los AINE para el tratamiento agudo de la migraña",
      E: "Se debe suspender todo tratamiento farmacológico y manejar únicamente con medidas no farmacológicas",
    },
    respuestaCorrecta: "A",
    explicacion:
      "Para pacientes que no responden adecuadamente a analgésicos simples o AINE tomados tempranamente y en dosis apropiadas durante el ataque, la recomendación es cambiar a un triptán para el siguiente episodio. Los gepantes (antagonistas del receptor de CGRP) y la dihidroergotamina son alternativas adicionales con evidencia de eficacia, especialmente en quienes no toleran o no responden a los triptanes.",
    justificacionDistractores: {
      B: "Aumentar indefinidamente la dosis de un AINE sin cambiar de clase terapéutica no es la estrategia recomendada cuando ya se ha demostrado falta de respuesta adecuada con una dosis apropiada; la guía recomienda escalar a otra clase de fármaco.",
      C: "Los opioides no son la alternativa recomendada tras fallo de AINE en migraña; de hecho, se desaconseja su uso rutinario por el riesgo de uso excesivo de medicación y cefalea de rebote, prefiriendo los triptanes u otras opciones específicas para migraña.",
      D: "Existen múltiples clases adicionales con evidencia de eficacia para el tratamiento agudo de la migraña más allá de los AINE, incluyendo triptanes, gepantes, y dihidroergotamina.",
      E: "Suspender todo tratamiento farmacológico no es apropiado en un paciente con migraña de intensidad moderada-severa que afecta su funcionalidad; existen opciones farmacológicas adicionales antes de recurrir exclusivamente a medidas no farmacológicas.",
    },
    pearls: [
      "Los triptanes son más efectivos cuando se toman temprano en el curso del ataque migrañoso; retrasar su administración reduce significativamente su eficacia.",
    ],
    referencias: [
      { guia: "ACP Guidance Statement: Pharmacologic Treatments of Acute Episodic Migraine Headache in Outpatient Settings", anio: 2025, organizacion: "American College of Physicians" },
    ],
  },
  {
    id: "NEURO-0008",
    especialidad: "Neurología",
    tema: "Migraña",
    nivel: "Intermedio",
    tipo: "Farmacología",
    enunciado:
      "Paciente con migraña crónica (≥15 días con cefalea al mes), que ha fallado a varios tratamientos preventivos convencionales (betabloqueantes, topiramato). Según la evidencia actual, ¿cuál es el rol de las terapias dirigidas contra CGRP en la prevención de la migraña?",
    opciones: {
      A: "Las terapias dirigidas contra CGRP (anticuerpos monoclonales o gepantes orales) son ahora consideradas una opción de primera línea para la prevención de la migraña, sin requerir obligatoriamente el fracaso previo de tratamientos preventivos no específicos antes de iniciarlas",
      B: "Las terapias anti-CGRP solo pueden usarse después de fallar al menos 4 clases distintas de preventivos convencionales, sin excepción",
      C: "Las terapias anti-CGRP no han demostrado eficacia superior a placebo en ningún estudio",
      D: "El uso de terapias anti-CGRP está completamente contraindicado en migraña crónica",
      E: "Las terapias anti-CGRP solo están aprobadas para el tratamiento agudo, no para prevención",
    },
    respuestaCorrecta: "A",
    explicacion:
      "Según la actualización de consenso de la American Headache Society, las terapias dirigidas contra CGRP (anticuerpos monoclonales como erenumab, fremanezumab, galcanezumab, eptinezumab; y gepantes orales como atogepant y rimegepant) ahora se consideran opciones de primera línea para la prevención de la migraña, sin requerir obligatoriamente el fracaso previo de tratamientos preventivos no específicos (como betabloqueantes o topiramato) antes de iniciarlas, dado el perfil de evidencia robusto que respalda su eficacia y tolerabilidad.",
    justificacionDistractores: {
      B: "El requisito de fallar múltiples clases de preventivos convencionales antes de considerar terapias anti-CGRP corresponde a un enfoque más antiguo; el consenso actualizado ya no exige ese fracaso previo obligatorio para iniciarlas como primera línea.",
      C: "Las terapias anti-CGRP han demostrado eficacia superior a placebo consistentemente en múltiples ensayos clínicos, incluyendo estudios de cabeza a cabeza que muestran superioridad sobre algunos preventivos convencionales establecidos.",
      D: "No existe una contraindicación general para el uso de terapias anti-CGRP en migraña crónica; de hecho, esta población (con migraña crónica y múltiples fallos terapéuticos previos) es precisamente donde estas terapias han demostrado beneficio significativo.",
      E: "Los gepantes tienen aprobación tanto para tratamiento agudo (algunos, como rimegepant) como para prevención (atogepant, rimegepant), y los anticuerpos monoclonales están aprobados específicamente para prevención, no solo para uso agudo.",
    },
    pearls: [
      "Un ensayo de cabeza a cabeza demostró la superioridad de un anticuerpo anti-CGRP (erenumab) sobre topiramato, un preventivo convencional establecido, reforzando el respaldo para su uso como primera línea.",
    ],
    referencias: [
      { guia: "American Headache Society Consensus Statement: Update on Integrating New Migraine Treatments into Clinical Practice", anio: 2024, organizacion: "American Headache Society" },
    ],
  },
  {
    id: "NEURO-0009",
    especialidad: "Neurología",
    tema: "Enfermedad de Parkinson",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente de 68 años con temblor de reposo asimétrico, bradicinesia y rigidez en rueda dentada, con buena respuesta inicial a levodopa. ¿Qué característica clínica apoya más fuertemente el diagnóstico de enfermedad de Parkinson idiopática sobre otras causas de parkinsonismo?",
    opciones: {
      A: "La respuesta clara y sostenida a levodopa, junto con la asimetría de los síntomas al inicio de la enfermedad, son características que apoyan fuertemente el diagnóstico de enfermedad de Parkinson idiopática sobre síndromes parkinsonianos atípicos",
      B: "La presencia de caídas tempranas y frecuentes en los primeros meses de la enfermedad es típica de la enfermedad de Parkinson idiopática",
      C: "La ausencia total de respuesta a levodopa es característica esperada y normal en la enfermedad de Parkinson idiopática",
      D: "La simetría completa de los síntomas desde el inicio es el hallazgo más característico de la enfermedad de Parkinson idiopática",
      E: "El diagnóstico de enfermedad de Parkinson requiere obligatoriamente neuroimagen funcional (DaTscan) en todos los casos antes de iniciar tratamiento",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La enfermedad de Parkinson idiopática se caracteriza típicamente por inicio asimétrico de los síntomas motores y una respuesta clara y sostenida a la levodopa; estas dos características ayudan a diferenciarla de los síndromes parkinsonianos atípicos (como la parálisis supranuclear progresiva o la atrofia multisistémica), que suelen tener una presentación más simétrica, progresión más rápida, y respuesta pobre o ausente a la levodopa.",
    justificacionDistractores: {
      B: "Las caídas tempranas y frecuentes en los primeros meses son más características de síndromes parkinsonianos atípicos (como la parálisis supranuclear progresiva), no de la enfermedad de Parkinson idiopática típica, donde las caídas suelen aparecer en etapas más avanzadas.",
      C: "Una respuesta clara a la levodopa es característica y esperada en la enfermedad de Parkinson idiopática; la ausencia de respuesta debe hacer reconsiderar el diagnóstico y considerar causas alternativas de parkinsonismo.",
      D: "La asimetría de los síntomas al inicio, no la simetría, es el patrón típico de la enfermedad de Parkinson idiopática; la simetría marcada desde el inicio es más sugestiva de parkinsonismo atípico o secundario.",
      E: "El diagnóstico de enfermedad de Parkinson sigue siendo fundamentalmente clínico, basado en la historia y el examen físico; el DaTscan puede ser útil en casos de diagnóstico incierto, pero no es un requisito obligatorio en todos los casos antes de iniciar tratamiento.",
    },
    pearls: [
      "Las 'señales de alarma' que sugieren un síndrome parkinsoniano atípico en lugar de enfermedad de Parkinson idiopática incluyen: caídas tempranas, progresión rápida, simetría marcada desde el inicio, ausencia de temblor, mala respuesta a levodopa, y disautonomía prominente temprana.",
    ],
    referencias: [
      { guia: "MDS Clinical Diagnostic Criteria for Parkinson's Disease", anio: 2015, organizacion: "International Parkinson and Movement Disorder Society" },
    ],
  },
  {
    id: "NEURO-0010",
    especialidad: "Neurología",
    tema: "Vértigo",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con vértigo agudo persistente, nistagmo, e inestabilidad de la marcha. Se realiza la evaluación HINTS (Head Impulse, Nystagmus, Test of Skew) a la cabecera del paciente. Un resultado 'HINTS peligroso' (head impulse normal, nistagmo que cambia de dirección, o skew presente) sugiere ¿qué tipo de causa, y por qué esta evaluación es clínicamente relevante?",
    opciones: {
      A: "Causa central (por ejemplo, ictus de fosa posterior); el HINTS peligroso tiene mayor sensibilidad que la resonancia magnética de difusión temprana para detectar un ictus de fosa posterior en las primeras horas, por lo que orienta a estudios de imagen y manejo urgente incluso con RM inicial negativa",
      B: "Causa periférica benigna en todos los casos, sin necesidad de más evaluación ni imagen",
      C: "El HINTS no tiene ninguna utilidad clínica establecida en la evaluación del vértigo agudo",
      D: "Un HINTS peligroso siempre descarta por completo cualquier causa central, permitiendo el alta inmediata sin más estudios",
      E: "El HINTS solo es aplicable en pacientes con vértigo episódico breve, no en vértigo agudo persistente",
    },
    respuestaCorrecta: "A",
    explicacion:
      "Un resultado 'HINTS peligroso' (impulso cefálico normal —a diferencia de lo esperado en causa periférica—, nistagmo que cambia de dirección según la mirada, o presencia de desviación oblicua/skew) sugiere una causa central, como un ictus de fosa posterior (cerebeloso o de tronco encefálico). Un dato clínicamente relevante es que la evaluación HINTS realizada por un examinador experimentado tiene mayor sensibilidad que la resonancia magnética de difusión realizada en las primeras 24-48 horas para detectar un ictus isquémico de fosa posterior, ya que la RM de difusión puede tener falsos negativos tempranos en esta localización.",
    justificacionDistractores: {
      B: "Un HINTS peligroso es precisamente lo opuesto: sugiere causa central, no periférica benigna; el patrón de HINTS 'benigno' (impulso cefálico anormal, nistagmo unidireccional, sin skew) es el que sugiere causa periférica.",
      C: "El HINTS es una herramienta clínica validada y ampliamente utilizada a la cabecera del paciente para diferenciar causas centrales de periféricas en el vértigo agudo persistente, con utilidad demostrada superior a la impresión clínica general en manos experimentadas.",
      D: "Es precisamente lo contrario: un HINTS peligroso orienta hacia la necesidad de descartar causa central, no a descartarla; requiere evaluación adicional, no alta inmediata sin más estudios.",
      E: "El HINTS está diseñado específicamente para la evaluación del síndrome vestibular agudo persistente (síntomas continuos, no episódicos breves), no para vértigo episódico breve, donde su aplicación e interpretación son diferentes.",
    },
    pearls: [
      "La combinación de HINTS 'peligroso' más síntomas neurológicos adicionales (disartria, diplopía, ataxia de tronco) aumenta aún más la sospecha de causa central y la urgencia de la evaluación neurológica.",
    ],
    referencias: [
      { guia: "HINTS to Diagnose Stroke in the Acute Vestibular Syndrome", anio: 2009, organizacion: "American Heart Association / Stroke Journal" },
    ],
  },
  {
    id: "NEURO-0011",
    especialidad: "Neurología",
    tema: "Ataque isquémico transitorio",
    nivel: "Intermedio",
    tipo: "Urgencias",
    enunciado:
      "Paciente presenta un episodio de debilidad en el brazo derecho y dificultad para hablar, con resolución completa de los síntomas en 20 minutos. ¿Cuál es la conducta apropiada tras un ataque isquémico transitorio (AIT), independientemente de la resolución completa de los síntomas?",
    opciones: {
      A: "Evaluación urgente (idealmente el mismo día) para estratificación de riesgo e inicio de tratamiento preventivo secundario, dado que el AIT es una señal de alarma con riesgo significativo de ictus isquémico en los días siguientes, especialmente en las primeras 48-72 horas",
      B: "No requiere ninguna evaluación adicional, dado que los síntomas se resolvieron completamente sin dejar déficit residual",
      C: "Solo requiere seguimiento ambulatorio de rutina en varias semanas, sin urgencia particular",
      D: "El AIT no tiene relación con el riesgo futuro de un ictus isquémico establecido",
      E: "Solo se requiere evaluación si el paciente tiene más de 80 años",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El ataque isquémico transitorio, pese a la resolución completa de los síntomas, es una señal de alarma importante que confiere un riesgo significativo de ictus isquémico establecido en los días siguientes, particularmente alto en las primeras 48-72 horas. Por ello, se recomienda evaluación urgente (idealmente el mismo día) para estratificación de riesgo, identificación de la causa subyacente (por ejemplo, estenosis carotídea, fibrilación auricular), e inicio temprano de tratamiento preventivo secundario apropiado.",
    justificacionDistractores: {
      B: "La resolución completa de los síntomas no elimina el riesgo subyacente; de hecho, es la definición misma de AIT (déficit neurológico transitorio sin infarto establecido), y ese riesgo residual de ictus futuro es precisamente lo que amerita evaluación urgente.",
      C: "Diferir la evaluación varias semanas pierde la ventana de mayor riesgo (primeras 48-72 horas), durante la cual identificar y tratar la causa subyacente tiene el mayor impacto en prevenir un ictus establecido.",
      D: "El AIT tiene una relación directa y bien establecida con el riesgo futuro de ictus isquémico; de hecho, es uno de los predictores más importantes de ese riesgo a corto plazo.",
      E: "La necesidad de evaluación urgente tras un AIT no se limita a pacientes mayores de 80 años; aplica a todos los pacientes con este diagnóstico, independientemente de la edad, dado el riesgo inminente de ictus.",
    },
    pearls: [
      "Herramientas como el score ABCD2 se han usado históricamente para estratificar el riesgo tras un AIT, aunque las guías más recientes enfatizan que ningún score reemplaza la evaluación diagnóstica urgente (imagen vascular y cardiaca) para identificar la causa específica.",
    ],
    referencias: [
      { guia: "2026 Guideline for the Early Management of Patients With Acute Ischemic Stroke", anio: 2026, organizacion: "AHA/ASA" },
    ],
  },
  {
    id: "NEURO-0012",
    especialidad: "Neurología",
    tema: "Neuropatía periférica diabética",
    nivel: "Básico",
    tipo: "Tratamiento",
    enunciado:
      "Paciente con diabetes tipo 2 de larga evolución presenta dolor neuropático simétrico en calcetín en ambos pies, con sensación de quemazón y parestesias. ¿Cuál es el enfoque inicial más apropiado, incluyendo tanto la base del manejo como el tratamiento farmacológico del dolor neuropático?",
    opciones: {
      A: "Optimizar el control glucémico como base fundamental del manejo (para enlentecer la progresión), junto con tratamiento farmacológico específico para el dolor neuropático (como un anticonvulsivante tipo gabapentinoides, o un antidepresivo tricíclico o inhibidor de la recaptación de serotonina-noradrenalina)",
      B: "Los antiinflamatorios no esteroideos son el tratamiento de elección para el dolor neuropático diabético",
      C: "El control glucémico no tiene ningún impacto sobre la progresión de la neuropatía diabética una vez establecida",
      D: "Los opioides son la primera línea recomendada para el dolor neuropático diabético",
      E: "No existe ningún tratamiento farmacológico específico disponible para el dolor neuropático diabético",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El manejo de la neuropatía periférica diabética dolorosa combina la optimización del control glucémico (que ha demostrado enlentecer la progresión de la neuropatía, especialmente en diabetes tipo 1, con beneficio también reconocido en tipo 2) con tratamiento farmacológico específico dirigido al dolor neuropático, incluyendo gabapentinoides (gabapentina, pregabalina), antidepresivos tricíclicos, o inhibidores de la recaptación de serotonina-noradrenalina (como duloxetina), que tienen evidencia de eficacia específica para este tipo de dolor.",
    justificacionDistractores: {
      B: "Los AINE tienen eficacia limitada para el dolor neuropático específicamente (a diferencia del dolor nociceptivo), ya que el mecanismo del dolor neuropático es diferente y responde mejor a fármacos con acción sobre la modulación neuronal del dolor.",
      C: "El control glucémico sí influye en la progresión de la neuropatía diabética; un control glucémico deficiente sostenido se asocia a progresión más rápida del daño neurológico periférico.",
      D: "Los opioides no son la primera línea recomendada para el dolor neuropático diabético crónico, dado su perfil de riesgo (dependencia, tolerancia) y la disponibilidad de alternativas específicas con mejor perfil de seguridad a largo plazo.",
      E: "Existen múltiples opciones farmacológicas con evidencia específica de eficacia para el dolor neuropático diabético, incluyendo gabapentinoides, antidepresivos tricíclicos, y duloxetina.",
    },
    pearls: [
      "El examen del monofilamento de 10 g es una herramienta simple y validada para evaluar la pérdida de sensibilidad protectora en el pie diabético, relevante tanto para el diagnóstico de neuropatía como para estratificar el riesgo de ulceración.",
    ],
    referencias: [
      { guia: "Standards of Care in Diabetes—2026", anio: 2026, organizacion: "ADA" },
    ],
  },
  {
    id: "NEURO-0013",
    especialidad: "Neurología",
    tema: "Ataque isquémico transitorio",
    nivel: "Avanzado",
    tipo: "Farmacología",
    enunciado:
      "Paciente con ictus isquémico menor (NIHSS ≤5) o AIT de alto riesgo, dentro de las primeras 24 horas del inicio de síntomas, sin indicación de trombolisis ni fuente cardioembólica de alto riesgo identificada. ¿Cuál es la estrategia antiplaquetaria recomendada según la evidencia de los ensayos clínicos más recientes?",
    opciones: {
      A: "Doble terapia antiplaquetaria (aspirina más clopidogrel) de corto plazo, iniciada dentro de las primeras 24 horas, basada en los ensayos CHANCE, POINT y THALES, que demostraron reducción del riesgo de ictus recurrente comparado con aspirina en monoterapia en este contexto específico",
      B: "Anticoagulación con warfarina como primera línea, independientemente de la ausencia de fuente cardioembólica identificada",
      C: "La doble terapia antiplaquetaria debe mantenerse indefinidamente de por vida en todos los casos, sin límite de tiempo",
      D: "No se recomienda ningún tratamiento antiplaquetario en el ictus isquémico menor o AIT de alto riesgo",
      E: "La aspirina en monoterapia sigue siendo superior a la doble terapia antiplaquetaria en este contexto específico según la evidencia más reciente",
    },
    respuestaCorrecta: "A",
    explicacion:
      "En pacientes con ictus isquémico menor o AIT de alto riesgo, sin indicación de trombolisis ni fuente cardioembólica de alto riesgo, la evidencia de los ensayos CHANCE, POINT y THALES respalda el uso de doble terapia antiplaquetaria de corto plazo (aspirina más clopidogrel, o aspirina más ticagrelor según el ensayo), iniciada dentro de las primeras 24 horas del inicio de síntomas, mostrando una reducción del riesgo de ictus recurrente comparado con aspirina en monoterapia, a expensas de un incremento modesto del riesgo de sangrado.",
    justificacionDistractores: {
      B: "La anticoagulación con warfarina no es la primera línea en ausencia de una fuente cardioembólica identificada (como fibrilación auricular); en ese escenario, la terapia antiplaquetaria es la estrategia respaldada por la evidencia.",
      C: "La doble terapia antiplaquetaria se recomienda por un período corto (generalmente 21-90 días según el ensayo específico), no de forma indefinida, dado que el beneficio adicional sobre la monoterapia disminuye con el tiempo mientras el riesgo de sangrado se mantiene.",
      D: "La terapia antiplaquetaria sí está claramente indicada en este contexto para reducir el riesgo de ictus recurrente, que es particularmente elevado en los primeros días tras un AIT de alto riesgo o ictus menor.",
      E: "Los ensayos clínicos mencionados demostraron precisamente lo contrario: la doble terapia antiplaquetaria de corto plazo fue superior a la aspirina en monoterapia para reducir el riesgo de ictus recurrente en este contexto específico.",
    },
    pearls: [
      "El beneficio de la doble terapia antiplaquetaria en este contexto es mayor en los primeros días tras el evento, razón por la cual se limita a un curso corto en lugar de mantenerse indefinidamente, minimizando así el riesgo acumulado de sangrado.",
    ],
    referencias: [
      { guia: "2026 Guideline for the Early Management of Patients With Acute Ischemic Stroke", anio: 2026, organizacion: "AHA/ASA" },
    ],
  },
  {
    id: "NEURO-0014",
    especialidad: "Neurología",
    tema: "Primera crisis convulsiva",
    nivel: "Intermedio",
    tipo: "Tratamiento",
    enunciado:
      "Paciente adulto presenta una primera crisis convulsiva tónico-clónica generalizada no provocada (sin fiebre, alteración metabólica, ni otra causa aguda identificable). El EEG y la resonancia magnética son normales. ¿Cuál es la conducta apropiada respecto al inicio de tratamiento anticonvulsivante?",
    opciones: {
      A: "En una primera crisis no provocada con estudios normales, el inicio de tratamiento anticonvulsivante no es obligatorio de rutina, ya que el riesgo de recurrencia es relativamente moderado y debe discutirse de forma individualizada con el paciente, considerando el riesgo de recurrencia frente a los efectos adversos del tratamiento",
      B: "El tratamiento anticonvulsivante debe iniciarse siempre de forma obligatoria tras cualquier primera crisis, sin excepción ni discusión individualizada",
      C: "Nunca se debe considerar el inicio de tratamiento anticonvulsivante tras una primera crisis, independientemente de los hallazgos en los estudios complementarios",
      D: "El diagnóstico de epilepsia se establece automáticamente tras una única crisis no provocada, independientemente de los hallazgos de EEG e imagen",
      E: "Los estudios de EEG y neuroimagen no aportan ninguna información relevante para la decisión de tratamiento tras una primera crisis",
    },
    respuestaCorrecta: "A",
    explicacion:
      "Tras una primera crisis convulsiva no provocada con EEG y neuroimagen normales, el riesgo de recurrencia a 2 años es moderado (aproximadamente 40-50% según los datos disponibles), por lo que el inicio de tratamiento anticonvulsivante no es obligatorio de rutina; la decisión debe individualizarse, discutiendo con el paciente el riesgo de recurrencia frente a los posibles efectos adversos del tratamiento a largo plazo, así como consideraciones específicas del paciente (por ejemplo, ocupación, riesgo de lesión con una recurrencia).",
    justificacionDistractores: {
      B: "Iniciar tratamiento de forma obligatoria en todos los casos, sin individualizar la decisión ni considerar el riesgo de recurrencia específico, no refleja el enfoque recomendado basado en evidencia para la primera crisis no provocada.",
      C: "Aunque el tratamiento no es obligatorio de rutina, sí debe considerarse y discutirse como una opción válida, especialmente si existen factores que aumentan el riesgo de recurrencia (hallazgos anormales en EEG o imagen, historia familiar, entre otros).",
      D: "El diagnóstico formal de epilepsia generalmente requiere ya sea dos crisis no provocadas separadas por más de 24 horas, o una única crisis con alto riesgo de recurrencia (por ejemplo, con hallazgos estructurales o epileptiformes claros); una primera crisis aislada con estudios normales no siempre cumple esos criterios.",
      E: "El EEG y la neuroimagen sí aportan información relevante: hallazgos anormales (por ejemplo, actividad epileptiforme en EEG, o una lesión estructural en imagen) aumentan significativamente el riesgo de recurrencia y pueden inclinar la decisión hacia iniciar tratamiento.",
    },
    pearls: [
      "La presencia de hallazgos anormales en el EEG (actividad epileptiforme) o en la neuroimagen (lesión estructural epileptogénica) incrementa sustancialmente el riesgo de recurrencia, siendo un factor clave para inclinar la decisión hacia iniciar tratamiento tras una primera crisis.",
    ],
    referencias: [
      { guia: "Evidence-Based Guideline: Management of an Unprovoked First Seizure in Adults", anio: 2015, organizacion: "American Academy of Neurology / American Epilepsy Society" },
    ],
  },
  {
    id: "NEURO-0015",
    especialidad: "Neurología",
    tema: "Esclerosis lateral amiotrófica",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente de 58 años presenta debilidad progresiva y atrofia muscular asimétrica, con fasciculaciones, combinada con signos de neurona motora superior (hiperreflexia, espasticidad) en las mismas extremidades afectadas, sin alteración sensitiva. ¿Qué combinación de hallazgos es característica del diagnóstico sospechado, y qué implica esta combinación?",
    opciones: {
      A: "Esclerosis lateral amiotrófica; la combinación simultánea de signos de neurona motora superior (hiperreflexia, espasticidad) e inferior (atrofia, fasciculaciones) en las mismas regiones anatómicas, sin alteración sensitiva, es característica de esta enfermedad neurodegenerativa que afecta ambos tipos de neurona motora",
      B: "Miastenia gravis, dado que la debilidad progresiva siempre indica un trastorno primario de la unión neuromuscular",
      C: "La presencia simultánea de signos de neurona motora superior e inferior descarta cualquier enfermedad neurodegenerativa única y siempre indica múltiples procesos patológicos independientes",
      D: "Neuropatía periférica sensitivomotora, dado que la debilidad asimétrica siempre se origina en el sistema nervioso periférico",
      E: "La ausencia de alteración sensitiva descarta cualquier enfermedad neurológica seria en este contexto",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La combinación de signos de neurona motora superior (hiperreflexia, espasticidad, signo de Babinski) y neurona motora inferior (atrofia muscular, fasciculaciones, debilidad) en las mismas regiones anatómicas, sin compromiso sensitivo, es la característica distintiva de la esclerosis lateral amiotrófica (ELA), una enfermedad neurodegenerativa progresiva que afecta selectivamente ambos tipos de neurona motora, respetando las vías sensitivas.",
    justificacionDistractores: {
      B: "La miastenia gravis es un trastorno de la unión neuromuscular que causa debilidad fluctuante y fatigable, sin fasciculaciones ni signos de neurona motora superior como hiperreflexia o espasticidad, un patrón distinto al descrito.",
      C: "La combinación simultánea de signos de neurona motora superior e inferior en la misma región anatómica es precisamente el hallazgo característico y unificador de la ELA como enfermedad única, no evidencia de múltiples procesos independientes.",
      D: "Una neuropatía periférica típicamente se asocia a alteración sensitiva (parestesias, pérdida de sensibilidad) y no produce signos de neurona motora superior (hiperreflexia, espasticidad); el cuadro descrito, sin alteración sensitiva y con ambos tipos de signos motores, no es compatible con ese diagnóstico.",
      E: "La ausencia de alteración sensitiva no descarta patología neurológica grave; de hecho, es precisamente una característica distintiva de la ELA, que afecta selectivamente las vías motoras preservando las sensitivas.",
    },
    pearls: [
      "La preservación de la función sensitiva y oculomotora, junto con la combinación de signos de neurona motora superior e inferior, ayuda a diferenciar la ELA de otras enfermedades neuromusculares y de la médula espinal.",
    ],
    referencias: [
      { guia: "Practice Parameter Update: The Care of the Patient with Amyotrophic Lateral Sclerosis", anio: 2009, organizacion: "American Academy of Neurology" },
    ],
  },
  {
    id: "NEURO-0016",
    especialidad: "Neurología",
    tema: "Neuropatías por atrapamiento",
    nivel: "Básico",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente presenta parestesias y dolor en los primeros tres dedos y la mitad radial del cuarto dedo de la mano, que empeoran por la noche, con debilidad de la oposición del pulgar en casos avanzados. ¿Cuál es el diagnóstico más probable y el nervio involucrado?",
    opciones: {
      A: "Síndrome del túnel carpiano, por compresión del nervio mediano a nivel de la muñeca, en el túnel carpiano",
      B: "Síndrome del túnel cubital, por compresión del nervio cubital, que típicamente afecta el cuarto y quinto dedos, no el patrón descrito",
      C: "Radiculopatía cervical C8-T1, que produce un patrón sensitivo completamente distinto al descrito en este caso",
      D: "El patrón descrito no corresponde a ninguna neuropatía periférica reconocible",
      E: "Síndrome del túnel tarsiano, que afecta la extremidad inferior, no la mano",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El patrón de parestesias y dolor en los primeros tres dedos y la mitad radial del cuarto dedo (distribución del nervio mediano), que típicamente empeora por la noche, junto con debilidad de la oposición del pulgar en casos avanzados (por afectación de los músculos tenares inervados por el mediano), es característico del síndrome del túnel carpiano, causado por compresión del nervio mediano en su paso por el túnel carpiano a nivel de la muñeca.",
    justificacionDistractores: {
      B: "El síndrome del túnel cubital afecta la distribución del nervio cubital (cuarto y quinto dedos), un patrón sensitivo distinto al descrito en este caso, que corresponde específicamente a la distribución del nervio mediano.",
      C: "La radiculopatía cervical C8-T1 produce un patrón sensitivo que sigue un dermatoma específico, generalmente afectando el borde cubital del antebrazo y la mano (cuarto y quinto dedos), diferente a la distribución mediana descrita.",
      D: "El patrón descrito es precisamente reconocible y característico del síndrome del túnel carpiano, una de las neuropatías por atrapamiento más comunes en la práctica clínica.",
      E: "El síndrome del túnel tarsiano es el equivalente en la extremidad inferior (nervio tibial posterior a nivel del tobillo), no corresponde a los síntomas en la mano descritos en este caso.",
    },
    pearls: [
      "Los signos de Tinel (percusión sobre el túnel carpiano que reproduce los síntomas) y de Phalen (flexión sostenida de la muñeca que reproduce los síntomas) son maniobras clínicas de apoyo diagnóstico para el síndrome del túnel carpiano, aunque la electromiografía/estudios de conducción nerviosa confirman el diagnóstico y evalúan la severidad.",
    ],
    referencias: [
      { guia: "American Academy of Orthopaedic Surgeons Clinical Practice Guideline on Management of Carpal Tunnel Syndrome", anio: 2016, organizacion: "AAOS" },
    ],
  },
  {
    id: "NEURO-0017",
    especialidad: "Neurología",
    tema: "Hemorragia intracerebral",
    nivel: "Avanzado",
    tipo: "Urgencias",
    enunciado:
      "Paciente con hemorragia intracerebral espontánea confirmada por tomografía, presión arterial sistólica de 200 mmHg al ingreso. ¿Cuál es el manejo apropiado de la presión arterial en la fase aguda?",
    opciones: {
      A: "Reducción cuidadosa de la presión arterial sistólica (por ejemplo, a un objetivo alrededor de 140 mmHg) de forma relativamente rápida pero controlada, ya que se ha asociado a mejor control del crecimiento del hematoma sin aumentar significativamente el riesgo de eventos isquémicos cuando se realiza de forma cuidadosa",
      B: "No se debe modificar la presión arterial bajo ninguna circunstancia en la hemorragia intracerebral aguda",
      C: "La presión arterial debe reducirse de forma extremadamente agresiva a menos de 100 mmHg de sistólica lo más rápido posible, sin considerar el ritmo de descenso",
      D: "El manejo de la presión arterial no tiene ninguna relación con el pronóstico en la hemorragia intracerebral",
      E: "Se debe inducir hipertensión arterial deliberada como estrategia terapéutica en toda hemorragia intracerebral",
    },
    respuestaCorrecta: "A",
    explicacion:
      "En la hemorragia intracerebral aguda con presión arterial marcadamente elevada, la evidencia respalda la reducción cuidadosa y relativamente rápida de la presión arterial sistólica hacia un objetivo aproximado de 140 mmHg, ya que este enfoque se ha asociado a mejor control del crecimiento del hematoma (uno de los principales determinantes de mal pronóstico) sin un aumento significativo del riesgo de eventos isquémicos cerebrales cuando se realiza de forma cuidadosa y monitorizada.",
    justificacionDistractores: {
      B: "No modificar la presión arterial elevada en este contexto expone al paciente a mayor riesgo de expansión del hematoma, un determinante importante de peor pronóstico funcional y mortalidad.",
      C: "Una reducción extremadamente agresiva por debajo de 100 mmHg no es el objetivo recomendado; los estudios han evaluado objetivos más moderados (alrededor de 140 mmHg), y una reducción excesivamente agresiva podría comprometer la perfusión cerebral.",
      D: "El manejo de la presión arterial sí tiene relación directa con el pronóstico, ya que influye en el riesgo de expansión del hematoma, uno de los factores más importantes asociados a peores desenlaces funcionales.",
      E: "Inducir hipertensión deliberada no es una estrategia terapéutica recomendada en hemorragia intracerebral; de hecho, la presión arterial elevada no controlada se asocia a mayor riesgo de expansión del hematoma.",
    },
    pearls: [
      "La expansión del hematoma, que ocurre con mayor frecuencia en las primeras horas tras el inicio de la hemorragia intracerebral, es uno de los predictores más importantes de mal pronóstico funcional y mortalidad, lo que subraya la importancia del manejo temprano de la presión arterial.",
    ],
    referencias: [
      { guia: "2022 Guideline for the Management of Patients with Spontaneous Intracerebral Hemorrhage", anio: 2022, organizacion: "AHA/ASA" },
    ],
  },
  {
    id: "NEURO-0018",
    especialidad: "Neurología",
    tema: "Demencia",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente de 74 años presenta deterioro cognitivo progresivo de inicio insidioso, con pérdida de memoria episódica prominente como síntoma inicial predominante, sin un patrón de deterioro escalonado ni antecedente claro de eventos cerebrovasculares. ¿Qué tipo de demencia es más probable, en contraste con la demencia vascular?",
    opciones: {
      A: "Enfermedad de Alzheimer; se caracteriza típicamente por un inicio insidioso con progresión gradual y continua, y la pérdida de memoria episódica reciente como síntoma predominante inicial, a diferencia de la demencia vascular, que clásicamente presenta un patrón de deterioro escalonado asociado temporalmente a eventos cerebrovasculares",
      B: "Demencia vascular, dado que cualquier deterioro cognitivo progresivo en un adulto mayor debe atribuirse a esta causa por defecto",
      C: "El patrón temporal de progresión (gradual continuo vs. escalonado) no tiene ninguna utilidad para diferenciar los tipos de demencia",
      D: "La demencia con cuerpos de Lewy es la explicación más probable, dado que siempre se presenta inicialmente con pérdida de memoria episódica aislada sin otros síntomas asociados",
      E: "El diagnóstico de cualquier tipo de demencia requiere obligatoriamente biopsia cerebral para su confirmación en la práctica clínica habitual",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El patrón clínico descrito (inicio insidioso, progresión gradual y continua, con pérdida de memoria episódica reciente como síntoma predominante inicial) es característico de la enfermedad de Alzheimer, la causa más común de demencia neurodegenerativa. Esto contrasta con la demencia vascular, que clásicamente presenta un patrón de deterioro escalonado (empeoramientos abruptos seguidos de estabilización), frecuentemente asociado temporalmente a eventos cerebrovasculares identificables.",
    justificacionDistractores: {
      B: "Atribuir automáticamente todo deterioro cognitivo a demencia vascular sin considerar el patrón clínico específico (en este caso, gradual y continuo, no escalonado, sin eventos cerebrovasculares claros) no es un enfoque diagnóstico apropiado.",
      C: "El patrón temporal de progresión es precisamente una de las claves clínicas más útiles para orientar el diagnóstico diferencial entre los distintos tipos de demencia, incluyendo Alzheimer versus vascular.",
      D: "La demencia con cuerpos de Lewy típicamente se presenta con una combinación característica de fluctuaciones cognitivas, alucinaciones visuales, y parkinsonismo, no con pérdida de memoria episódica aislada como único síntoma predominante inicial.",
      E: "El diagnóstico de los tipos comunes de demencia (incluyendo Alzheimer) es fundamentalmente clínico, basado en la historia, examen neurológico/cognitivo, y estudios de apoyo como neuroimagen; la biopsia cerebral no es un requisito de la práctica clínica habitual.",
    },
    pearls: [
      "Aunque el patrón clínico ayuda a orientar el diagnóstico diferencial, la demencia mixta (coexistencia de patología de Alzheimer y vascular) es común en la práctica clínica real, especialmente en pacientes de edad avanzada con múltiples factores de riesgo.",
    ],
    referencias: [
      { guia: "Practice Guideline: Mild Cognitive Impairment", anio: 2018, organizacion: "American Academy of Neurology" },
    ],
  },
  {
    id: "NEURO-0019",
    especialidad: "Neurología",
    tema: "Compresión medular",
    nivel: "Avanzado",
    tipo: "Urgencias",
    enunciado:
      "Paciente con antecedente de cáncer de próstata metastásico presenta dolor de espalda de inicio subagudo, debilidad progresiva en ambas piernas, y dificultad reciente para orinar. ¿Cuál es el diagnóstico que debe descartarse con máxima urgencia, y cuál es el estudio y manejo inicial apropiado?",
    opciones: {
      A: "Compresión medular metastásica; requiere resonancia magnética urgente de toda la columna y, de confirmarse, inicio inmediato de corticoides en dosis alta junto con evaluación urgente para radioterapia o descompresión quirúrgica, dado que el retraso en el tratamiento se asocia a pérdida irreversible de función neurológica",
      B: "Lumbalgia mecánica simple; puede manejarse de forma ambulatoria con analgésicos y sin estudios de imagen urgentes",
      C: "El compromiso de esfínteres y la debilidad de piernas en un paciente con cáncer metastásico no tiene relación con posible compromiso medular",
      D: "La resonancia magnética puede diferirse varias semanas sin impacto en el pronóstico neurológico",
      E: "Los corticoides están contraindicados en la sospecha de compresión medular metastásica",
    },
    respuestaCorrecta: "A",
    explicacion:
      "En un paciente con cáncer metastásico conocido que presenta dolor de espalda con debilidad progresiva de miembros inferiores y disfunción de esfínteres, debe sospecharse compresión medular metastásica como una emergencia oncológica. Requiere resonancia magnética urgente de toda la columna (dado que puede haber múltiples niveles de compresión) y, de confirmarse, inicio inmediato de corticoides en dosis alta (para reducir el edema medular) junto con evaluación urgente para definir radioterapia o descompresión quirúrgica, ya que el grado de déficit neurológico al momento de iniciar el tratamiento es el principal determinante del pronóstico funcional, y el retraso puede resultar en parálisis irreversible.",
    justificacionDistractores: {
      B: "Los síntomas descritos (debilidad progresiva bilateral, disfunción de esfínteres) en un paciente con cáncer metastásico conocido son señales de alarma que exceden ampliamente el cuadro de una lumbalgia mecánica simple y requieren evaluación urgente, no manejo ambulatorio diferido.",
      C: "El compromiso de esfínteres junto con debilidad progresiva de piernas en un paciente con cáncer metastásico son precisamente los síntomas clásicos de alarma que deben hacer sospechar compresión medular como diagnóstico urgente a descartar.",
      D: "Diferir la resonancia magnética varias semanas en este contexto de sospecha de emergencia oncológica expone al paciente a un riesgo significativo de progresión a parálisis irreversible; el estudio debe realizarse de forma urgente.",
      E: "Los corticoides en dosis alta son parte del manejo inicial estándar en la sospecha de compresión medular metastásica (para reducir el edema perilesional), no están contraindicados; de hecho, se inician frecuentemente incluso antes de completar la confirmación por imagen si la sospecha clínica es alta.",
    },
    pearls: [
      "El grado de déficit neurológico motor presente en el momento de iniciar el tratamiento (radioterapia o cirugía) es el factor pronóstico más importante para la recuperación funcional en la compresión medular metastásica — de ahí la enorme importancia del reconocimiento y tratamiento tempranos.",
    ],
    referencias: [
      { guia: "NCCN Clinical Practice Guidelines in Oncology: Central Nervous System Cancers", anio: 2024, organizacion: "NCCN" },
    ],
  },
  {
    id: "NEURO-0020",
    especialidad: "Neurología",
    tema: "Parálisis facial periférica",
    nivel: "Básico",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente presenta debilidad facial unilateral de inicio agudo que afecta tanto la porción superior como inferior de la cara (incapacidad para cerrar el ojo y elevar la ceja del lado afectado, además de la caída de la comisura bucal). ¿Cómo se diferencia esta presentación de una parálisis facial central (por ejemplo, por un evento cerebrovascular), y cuál es el diagnóstico más probable si no se identifica otra causa?",
    opciones: {
      A: "Parálisis de Bell (parálisis facial periférica idiopática) si no se identifica otra causa; la afectación de toda la hemicara (incluyendo la porción superior, con incapacidad para elevar la ceja y cerrar el ojo) es característica de la parálisis facial periférica, a diferencia de la parálisis facial central, que típicamente respeta la porción superior de la cara por la inervación bilateral de esa región",
      B: "La afectación de la porción superior de la cara es característica de un evento cerebrovascular (parálisis central), no de una parálisis periférica",
      C: "No existe ninguna diferencia clínica entre la parálisis facial central y periférica en la exploración física",
      D: "La parálisis de Bell siempre requiere resonancia magnética urgente antes de poder establecer el diagnóstico",
      E: "La incapacidad para cerrar el ojo del lado afectado no tiene ningún valor localizador en la evaluación de la parálisis facial",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La parálisis facial periférica (como la parálisis de Bell, de causa idiopática, cuando no se identifica otra etiología) afecta toda la hemicara, incluyendo la porción superior (por lo que el paciente no puede elevar la ceja ni cerrar completamente el ojo del lado afectado), a diferencia de la parálisis facial central (por ejemplo, por un ictus), que típicamente respeta la porción superior de la cara debido a que esa región recibe inervación cortical bilateral, permitiendo que el paciente aún pueda elevar la ceja y cerrar el ojo pese a la debilidad de la porción inferior.",
    justificacionDistractores: {
      B: "Es precisamente lo contrario: la afectación de la porción superior de la cara (incapacidad para elevar la ceja y cerrar el ojo) es característica de la parálisis facial PERIFÉRICA, no de la central, que típicamente respeta esa región.",
      C: "Sí existe una diferencia clínica clave y clásicamente enseñada entre ambos tipos de parálisis facial, precisamente basada en si se afecta o se respeta la porción superior de la cara, que es fundamental para la localización topográfica de la lesión.",
      D: "La parálisis de Bell es generalmente un diagnóstico clínico en presentaciones típicas; la resonancia magnética urgente no es un requisito obligatorio en todos los casos, reservándose para presentaciones atípicas o cuando se sospechan otras causas.",
      E: "La incapacidad para cerrar el ojo del lado afectado tiene un valor localizador importante: indica afectación de la porción superior de la cara, orientando hacia una causa periférica en lugar de central.",
    },
    pearls: [
      "Proteger la córnea (con lágrimas artificiales y, si es necesario, oclusión ocular nocturna) es una medida de manejo importante en la parálisis facial periférica, dado el riesgo de queratopatía por exposición debido a la incapacidad de cerrar completamente el ojo.",
    ],
    referencias: [
      { guia: "Clinical Practice Guideline: Bell's Palsy", anio: 2013, organizacion: "American Academy of Otolaryngology-Head and Neck Surgery" },
    ],
  },
];

MedIntBankLoader.registrarLote(PREGUNTAS_NEUROLOGIA);
