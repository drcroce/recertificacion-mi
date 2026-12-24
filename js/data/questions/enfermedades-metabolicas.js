/**
 * data/questions/enfermedades-metabolicas.js
 * Referencias: NLA (hipercolesterolemia familiar), AACE/ACE
 * (obesidad como enfermedad crónica).
  * Revisión de contenido: diciembre de 2026.
 */

const PREGUNTAS_ENFERMEDADES_METABOLICAS = [
  {
    id: "META-0001",
    especialidad: "Enfermedades metabólicas",
    tema: "Hipercolesterolemia familiar",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado: "Paciente de 32 años con LDL de 220 mg/dL, xantomas tendinosos, y antecedente de infarto de miocardio en su padre a los 45 años. ¿Qué diagnóstico debe sospecharse fuertemente y cuál es su implicación principal?",
    opciones: {
      A: "Hipercolesterolemia poligénica común, sin necesidad de estudio adicional",
      B: "Hipercolesterolemia familiar; tratamiento intensivo y estudio de familiares",
      C: "Hipotiroidismo como causa exclusiva de la dislipidemia, sin relación genética",
      D: "Síndrome nefrótico como causa de la hiperlipidemia, sin necesidad de evaluar antecedentes familiares",
      E: "No amerita ninguna intervención hasta los 50 años, dado que el paciente está actualmente asintomático desde el punto de vista cardiovascular",
    },
    respuestaCorrecta: "B",
    explicacion: "La combinación de LDL marcadamente elevado a edad temprana, xantomas tendinosos (hallazgo característico), y antecedente familiar de enfermedad coronaria prematura es altamente sugestiva de hipercolesterolemia familiar, una condición genética que confiere un riesgo cardiovascular muy elevado desde edades tempranas por la exposición acumulada a LDL elevado durante toda la vida. Requiere tratamiento hipolipemiante intensivo temprano y se recomienda el estudio en cascada (tamizaje) de familiares de primer grado, dado el patrón de herencia autosómico dominante.",
    justificacionDistractores: {
      A: "La hipercolesterolemia poligénica común no suele alcanzar niveles tan marcadamente elevados de LDL a edad tan temprana, ni se asocia típicamente a xantomas tendinosos; el cuadro descrito es mucho más específico de una causa monogénica como la hipercolesterolemia familiar.",
      C: "Aunque el hipotiroidismo puede contribuir a dislipidemia, no explica los xantomas tendinosos ni el fuerte patrón familiar descrito; debe descartarse como causa secundaria pero no es la explicación primaria más probable en este contexto.",
      D: "El síndrome nefrótico es una causa secundaria de dislipidemia, pero no explica los xantomas tendinosos ni el antecedente familiar de enfermedad coronaria prematura; el cuadro es más consistente con una causa genética primaria.",
      E: "Diferir la intervención hasta los 50 años ignora el riesgo cardiovascular ya significativamente elevado por la exposición acumulada a LDL alto desde el nacimiento en la hipercolesterolemia familiar; el tratamiento temprano es clave para reducir ese riesgo acumulado.",
    },
    pearls: [
      "Los xantomas tendinosos (especialmente en el tendón de Aquiles y los extensores de los dedos) son un hallazgo relativamente específico de hipercolesterolemia familiar y deben motivar la búsqueda activa de esta condición genética.",
      "Meta de LDL en la forma heterocigota sin enfermedad cardiovascular: menos de 70 mg/dL (ACC/AHA 2026). Si la estatina no basta, se añaden ezetimiba o un inhibidor de PCSK9.",
    ],
    referencias: [
      {
        guia: "2026 ACC/AHA/Multisociety Guideline on the Management of Dyslipidemia",
        organizacion: "ACC/AHA",
        anio: 2026,
        comentario: "DOI 10.1161/CIR.0000000000001423",
      },
      {
        guia: "2025 Focused Update of the 2019 ESC/EAS Guidelines for the management of dyslipidaemias",
        organizacion: "ESC/EAS",
        anio: 2025,
      },
    ],
  },
  {
    id: "META-0002",
    especialidad: "Enfermedades metabólicas",
    tema: "Obesidad",
    nivel: "Básico",
    tipo: "Diagnóstico",
    enunciado: "Paciente con índice de masa corporal de 32 kg/m², sin comorbilidades metabólicas activas actualmente identificadas. ¿Cómo se clasifica su estado ponderal según los criterios estándar de IMC?",
    opciones: {
      A: "Sobrepeso",
      B: "Obesidad clase I",
      C: "Obesidad clase II",
      D: "Obesidad clase III (obesidad severa)",
      E: "Peso normal",
    },
    respuestaCorrecta: "B",
    explicacion: "Según la clasificación estándar de IMC, un valor de 32 kg/m² corresponde a obesidad clase I (rango 30-34.9 kg/m²). Esta clasificación tiene implicaciones para la estratificación de riesgo y las opciones de tratamiento a considerar (modificación del estilo de vida, farmacoterapia, y en casos seleccionados, cirugía metabólica según el IMC y comorbilidades asociadas).",
    justificacionDistractores: {
      A: "El sobrepeso corresponde a un rango de IMC de 25-29.9 kg/m², por debajo del valor de 32 kg/m² reportado en este paciente.",
      C: "La obesidad clase II corresponde a un IMC de 35-39.9 kg/m², superior al valor de 32 kg/m² de este paciente.",
      D: "La obesidad clase III (severa) corresponde a un IMC ≥40 kg/m², muy por encima del valor reportado de 32 kg/m².",
      E: "El peso normal corresponde a un IMC de 18.5-24.9 kg/m², muy por debajo del valor de 32 kg/m² de este paciente.",
    },
    pearls: [
      "El IMC es una herramienta de tamizaje útil pero limitada, ya que no distingue entre masa grasa y masa muscular; en la evaluación clínica completa de la obesidad también se consideran la circunferencia de cintura y la presencia de comorbilidades metabólicas asociadas.",
      "La actualización 2025 de AACE refuerza que el manejo clínico de la obesidad debe ser 'centrado en complicaciones' (no solo en la categoría de IMC): dos pacientes con el mismo IMC pueden requerir intensidad de tratamiento muy distinta según la presencia y severidad de complicaciones asociadas.",
      "La Comisión Lancet (2025) propone separar obesidad preclínica (sin daño) y clínica (con disfunción de órganos o limitación), y confirmar la adiposidad con la cintura u otra medida.",
    ],
    referencias: [
      {
        guia: "AACE Consensus Statement: Algorithm for the Evaluation and Treatment of Adults with Obesity/Adiposity-Based Chronic Disease — 2025 Update",
        anio: 2025,
        organizacion: "AACE",
      },
    ],
  },
  {
    id: "META-0003",
    especialidad: "Enfermedades metabólicas",
    tema: "Síndrome metabólico",
    nivel: "Básico",
    tipo: "Diagnóstico",
    enunciado: "Paciente con circunferencia de cintura aumentada, presión arterial de 138/88 mmHg, triglicéridos elevados, HDL bajo, y glucemia en ayunas de 108 mg/dL. ¿Cuántos de estos criterios se requieren para establecer el diagnóstico de síndrome metabólico, y cuál es su relevancia clínica?",
    opciones: {
      A: "Al menos 3 de 5; aumenta el riesgo de diabetes tipo 2 y enfermedad cardiovascular",
      B: "Los 5; aumenta el riesgo de diabetes tipo 2",
      C: "Cintura aumentada obligatoria más 2; aumenta el riesgo cardiovascular",
      D: "Resistencia a la insulina medida por HOMA más 2; predice diabetes tipo 1",
      E: "Al menos 2 de 5; aumenta el riesgo de enfermedad renal",
    },
    respuestaCorrecta: "A",
    explicacion: "El diagnóstico de síndrome metabólico requiere la presencia de al menos 3 de los 5 criterios establecidos: circunferencia de cintura aumentada (con puntos de corte específicos según sexo y, en algunas definiciones, etnia), presión arterial elevada, triglicéridos elevados, HDL bajo, y glucemia en ayunas alterada. Este paciente cumple los 5 criterios, superando ampliamente el umbral diagnóstico. El síndrome metabólico es clínicamente relevante porque se asocia a un riesgo significativamente aumentado de desarrollar diabetes tipo 2 y enfermedad cardiovascular aterosclerótica.",
    justificacionDistractores: {
      B: "Bastan 3 de los 5.",
      C: "Era la definición de la IDF de 2005. El consenso armonizado de 2009 ya no obliga a incluir la cintura.",
      D: "La OMS pedía resistencia a la insulina en 1998. La relación es con la diabetes tipo 2.",
      E: "El umbral es 3.",
    },
    pearls: [
      "La adiposidad visceral (reflejada por la circunferencia de cintura) tiene mayor relevancia metabólica que la adiposidad subcutánea periférica, lo que explica por qué se utiliza específicamente este parámetro (en lugar del IMC aislado) como uno de los criterios del síndrome metabólico.",
      "Cortes: triglicéridos ≥150 mg/dL, HDL <40 en hombres y <50 en mujeres, PA ≥130/85 y glucemia ≥100, o tratamiento para cualquiera de ellos. En América Latina se usa cintura ≥94 cm en hombres y ≥88-90 en mujeres, según la definición.",
      "Sin confirmar en la fuente original: los cortes de cintura para América Latina. El consenso de 2009 permite usar cortes nacionales o regionales.",
    ],
    referencias: [
      {
        guia: "Harmonizing the Metabolic Syndrome: A Joint Interim Statement",
        anio: 2009,
        organizacion: "IDF/AHA/NHLBI",
      },
    ],
  },
  {
    id: "META-0004",
    especialidad: "Enfermedades metabólicas",
    tema: "Hipertrigliceridemia severa",
    nivel: "Intermedio",
    tipo: "Urgencias",
    enunciado: "Paciente presenta triglicéridos séricos de 1200 mg/dL, identificados en una evaluación por dolor abdominal. ¿Qué complicación aguda debe considerarse con este nivel de hipertrigliceridemia, y cuál es un pilar del manejo agudo?",
    opciones: {
      A: "Pancreatitis aguda; ayuno, hidratación e insulina IV si es grave o hay hiperglucemia",
      B: "Pancreatitis aguda; fenofibrato IV",
      C: "Infarto de miocardio; estatina en dosis altas",
      D: "Colecistitis; colecistectomía urgente",
      E: "Pancreatitis aguda; emulsión lipídica IV para nutrición",
    },
    respuestaCorrecta: "A",
    explicacion: "Un nivel de triglicéridos séricos de 1200 mg/dL representa un riesgo significativamente aumentado de pancreatitis aguda inducida por hipertrigliceridemia, un riesgo que se incrementa notablemente con niveles superiores a 1000 mg/dL. Ante la presencia de dolor abdominal en este contexto, debe evaluarse activamente la posibilidad de pancreatitis aguda. El manejo agudo incluye ayuno (para reducir el estímulo de producción de quilomicrones), hidratación adecuada, y en casos severos con pancreatitis establecida o niveles extremadamente elevados, puede considerarse insulina intravenosa (que activa la lipoproteína lipasa) o aféresis para lograr una reducción más rápida de los niveles de triglicéridos.",
    justificacionDistractores: {
      B: "Los fibratos son orales y tardan semanas. Sirven para prevenir la recurrencia.",
      C: "La hipertrigliceridemia extrema se asocia sobre todo a pancreatitis.",
      D: "No es la complicación característica de los triglicéridos altos.",
      E: "Está contraindicada: sube más los triglicéridos.",
    },
    pearls: [
      "A diferencia de la pancreatitis por otras causas donde la etiología no siempre requiere manejo específico dirigido, la pancreatitis por hipertrigliceridemia sí tiene un manejo dirigido específico (reducción rápida de triglicéridos) además del manejo de soporte general de la pancreatitis aguda.",
      "Los triglicéridos altos pueden dar amilasa falsamente normal y seudohiponatremia. La plasmaféresis baja la cifra con rapidez, pero no ha demostrado mejorar los desenlaces frente a la insulina.",
      "Busque la causa: diabetes descontrolada, alcohol, estrógenos, hipotiroidismo, embarazo y fármacos.",
      "Si los triglicéridos pasan siempre de 1000 mg/dL y no responden, piense en quilomicronemia familiar: la guía de 2026 recomienda olezarsén junto con dieta muy baja en grasa para prevenir la pancreatitis.",
    ],
    referencias: [
      {
        guia: "Endocrine Society Clinical Practice Guideline: Evaluation and Management of Hypertriglyceridemia",
        anio: 2012,
        organizacion: "Endocrine Society",
      },
      {
        guia: "2026 ACC/AHA/Multisociety Guideline on the Management of Dyslipidemia",
        organizacion: "ACC/AHA",
        anio: 2026,
        comentario: "DOI 10.1161/CIR.0000000000001423",
      },
    ],
  },
  {
    id: "META-0005",
    especialidad: "Enfermedades metabólicas",
    tema: "Porfiria aguda intermitente",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado: "Mujer de 28 años con crisis repetidas de dolor abdominal intenso y examen abdominal anodino, ansiedad, confusión, hiponatremia y orina que se oscurece con la luz. ¿Cuál es el diagnóstico más probable y el estudio durante la crisis?",
    opciones: {
      A: "Porfiria aguda intermitente; porfobilinógeno y ácido delta-aminolevulínico en orina",
      B: "Porfiria aguda intermitente; porfirinas en plasma como único estudio",
      C: "Intoxicación por plomo; protoporfirina eritrocitaria",
      D: "Feocromocitoma; metanefrinas plasmáticas",
      E: "Angioedema hereditario; C4 e inhibidor de C1",
    },
    respuestaCorrecta: "A",
    explicacion: "El cuadro de dolor abdominal intenso recurrente sin hallazgos objetivos claros en la exploración física, junto con síntomas neuropsiquiátricos y el hallazgo característico de orina que se oscurece con la exposición a la luz (por la oxidación de precursores porfirínicos), es sugestivo de porfiria aguda intermitente. La medición de ácido delta-aminolevulínico y porfobilinógeno en una muestra de orina, idealmente obtenida durante el episodio agudo (cuando los niveles están más marcadamente elevados), es el estudio de tamizaje inicial de mayor utilidad para el diagnóstico.",
    justificacionDistractores: {
      B: "Las porfirinas solas son inespecíficas. El dato clave es el porfobilinógeno urinario muy elevado.",
      C: "Puede imitarla, pero cursa con anemia y punteado basófilo. El porfobilinógeno es normal o casi normal.",
      D: "Da crisis de cefalea, sudoración y palpitaciones.",
      E: "Causa dolor abdominal recurrente, pero sin orina oscura ni confusión.",
    },
    pearls: [
      "Ciertos medicamentos (incluyendo algunos anticonvulsivantes, barbitúricos, y otros fármacos que inducen el sistema enzimático del citocromo P450) pueden precipitar episodios agudos de porfiria en pacientes susceptibles, por lo que la revisión cuidadosa de medicamentos es importante tanto en el diagnóstico como en la prevención de futuros episodios.",
      "La crisis se trata con hemina IV y glucosa, suspendiendo el desencadenante. El givosirán previene las crisis recurrentes. Evite barbitúricos, fenitoína, sulfas y ayuno prolongado.",
      "El seguimiento incluye estudio de los familiares y vigilancia de cáncer primario de hígado.",
    ],
    referencias: [
      {
        guia: "AGA Clinical Practice Update on Diagnosis and Management of Acute Hepatic Porphyrias: Expert Review",
        organizacion: "AGA",
        anio: 2023,
      },
      {
        guia: "Guidelines for the management of acute porphyria: recommendations from the International Porphyria Network",
        organizacion: "International Porphyria Network",
        anio: 2026,
        comentario: "DOI 10.1016/S2352-3026(26)00044-X",
      },
    ],
  },
  {
    id: "META-0006",
    especialidad: "Enfermedades metabólicas",
    tema: "Amiloidosis",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado: "Paciente de edad avanzada presenta insuficiencia cardiaca con fracción de eyección preservada, engrosamiento marcado de las paredes ventriculares en ecocardiograma (desproporcionado al antecedente de hipertensión), y síndrome del túnel carpiano bilateral previo. ¿Qué condición debe sospecharse, y qué estudio no invasivo puede ser útil para orientar el diagnóstico de un subtipo específico?",
    opciones: {
      A: "Amiloidosis por transtiretina; gammagrafía con pirofosfato, tras descartar la forma AL",
      B: "Amiloidosis por transtiretina; gammagrafía sola, sin otros estudios",
      C: "Miocardiopatía hipertrófica; prueba genética de sarcómero",
      D: "Cardiopatía hipertensiva; optimizar la presión",
      E: "Enfermedad de Fabry; alfa-galactosidasa A",
    },
    respuestaCorrecta: "A",
    explicacion: "La combinación de insuficiencia cardiaca con fracción de eyección preservada, engrosamiento ventricular desproporcionado al antecedente de hipertensión, y el antecedente de síndrome del túnel carpiano bilateral (una manifestación extracardiaca reconocida que frecuentemente precede por años a las manifestaciones cardiacas) es sugestiva de amiloidosis cardiaca, particularmente el subtipo por transtiretina (ATTR), más común en el contexto de edad avanzada. La gammagrafía ósea con trazadores específicos como el pirofosfato de tecnecio puede mostrar captación cardiaca característica que orienta específicamente hacia este subtipo, permitiendo en muchos casos evitar la biopsia endomiocárdica invasiva para el diagnóstico.",
    justificacionDistractores: {
      B: "La forma AL también puede captar. Sin excluirla se puede perder un diagnóstico hematológico urgente.",
      C: "No explica el túnel carpiano bilateral ni el comienzo tardío.",
      D: "El engrosamiento es desproporcionado al antecedente de hipertensión.",
      E: "Cursa con acroparestesias, angioqueratomas y falla renal desde edades más tempranas.",
    },
    pearls: [
      "La combinación de síndrome del túnel carpiano bilateral (particularmente si ocurrió años antes) junto con hallazgos ecocardiográficos de hipertrofia ventricular desproporcionada debe elevar significativamente la sospecha clínica de amiloidosis cardiaca, un diagnóstico frecuentemente subreconocido o diagnosticado tardíamente.",
      "Pida siempre cadenas ligeras libres e inmunofijación en suero y orina. Si son normales y la gammagrafía muestra captación grado 2 o 3, el diagnóstico de ATTR no necesita biopsia.",
      "Tratamiento de la forma ATTR: tafamidis, acoramidis o vutrisirán. Pistas del ECG y del eco: bajo voltaje con paredes gruesas y conservación apical del strain.",
    ],
    referencias: [
      {
        guia: "2023 ACC Expert Consensus Decision Pathway on Comprehensive Multidisciplinary Care for the Patient With Cardiac Amyloidosis",
        organizacion: "ACC",
        anio: 2023,
      },
    ],
  },
  {
    id: "META-0007",
    especialidad: "Enfermedades metabólicas",
    tema: "Deficiencia de alfa-1 antitripsina",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado: "Paciente joven (menor de 45 años), no fumador o con exposición tabáquica mínima, desarrolla enfisema pulmonar de predominio en bases pulmonares (patrón atípico comparado con el enfisema relacionado con tabaquismo, que predomina en lóbulos superiores). ¿Qué condición debe sospecharse, y qué otro órgano puede verse afectado por el mismo trastorno subyacente?",
    opciones: {
      A: "Deficiencia de alfa-1 antitripsina; hígado",
      B: "Deficiencia de alfa-1 antitripsina; páncreas",
      C: "Fibrosis quística del adulto; hígado",
      D: "Síndrome de Marfan; aorta",
      E: "Histiocitosis de Langerhans; hipófisis",
    },
    respuestaCorrecta: "A",
    explicacion: "El desarrollo de enfisema pulmonar en un paciente joven con exposición tabáquica mínima o ausente, particularmente con un patrón de distribución basal (atípico comparado con el predominio apical del enfisema relacionado con tabaquismo), debe hacer sospechar deficiencia de alfa-1 antitripsina, un trastorno genético. Además de la afectación pulmonar, esta condición puede afectar el hígado, ya que la proteína anormal (que no puede ser secretada apropiadamente) se acumula dentro de los hepatocitos, pudiendo causar desde hepatitis hasta cirrosis y, en casos severos, insuficiencia hepática, particularmente relevante en las variantes genéticas más deficientes.",
    justificacionDistractores: {
      B: "El páncreas se afecta en la fibrosis quística.",
      C: "Da bronquiectasias de predominio superior, no enfisema basal.",
      D: "Se asocia a neumotórax y bulas apicales, con rasgos esqueléticos.",
      E: "Aparece en fumadores, con quistes y nódulos en campos superiores.",
    },
    pearls: [
      "Se recomienda realizar tamizaje para deficiencia de alfa-1 antitripsina (mediante nivel sérico y, si está indicado, genotipificación) en todo paciente con EPOC de inicio temprano, enfisema sin factores de riesgo típicos claros, o enfermedad hepática inexplicada, dado que es una condición subdiagnosticada con implicaciones tanto para el paciente como para el asesoramiento genético familiar.",
      "GOLD recomienda medir alfa-1 antitripsina una vez a todo paciente con EPOC. Con genotipo PiZZ y obstrucción se valora el tratamiento sustitutivo IV, que frena la pérdida de densidad pulmonar.",
      "Si el nivel es menor de 116 mg/dL con PCR normal, se pide genotipo o fenotipo. El tratamiento sustitutivo se reserva para déficit grave (<57.2 mg/dL) con enfisema y sin tabaquismo activo (SEPAR 2026).",
    ],
    referencias: [
      {
        guia: "American Thoracic Society/European Respiratory Society Statement: Standards for the Diagnosis and Management of Individuals with Alpha-1 Antitrypsin Deficiency",
        anio: 2003,
        organizacion: "ATS/ERS",
      },
      {
        guia: "Spanish Clinical Practice Guidelines for the Diagnosis and Management of Alpha-1 Antitrypsin Deficiency: 2026 Update",
        organizacion: "SEPAR",
        anio: 2026,
        comentario: "DOI 10.1016/j.arbres.2026.06.004",
      },
    ],
  },
];

MedIntBankLoader.registrarLote(PREGUNTAS_ENFERMEDADES_METABOLICAS);
