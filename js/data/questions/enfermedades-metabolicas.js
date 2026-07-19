/**
 * data/questions/enfermedades-metabolicas.js
 * Referencias: NLA (hipercolesterolemia familiar), AACE/ACE
 * (obesidad como enfermedad crónica).
 */

const PREGUNTAS_ENFERMEDADES_METABOLICAS = [
  {
    id: "META-0001",
    especialidad: "Enfermedades metabólicas",
    tema: "Hipercolesterolemia familiar",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente de 32 años con LDL de 220 mg/dL, xantomas tendinosos, y antecedente de infarto de miocardio en su padre a los 45 años. ¿Qué diagnóstico debe sospecharse fuertemente y cuál es su implicación principal?",
    opciones: {
      A: "Hipercolesterolemia poligénica común, sin necesidad de estudio adicional",
      B: "Hipercolesterolemia familiar; requiere tratamiento hipolipemiante intensivo tempranamente y considerar el estudio en cascada de familiares de primer grado, dado el patrón de herencia y el riesgo cardiovascular marcadamente elevado desde edades tempranas",
      C: "Hipotiroidismo como causa exclusiva de la dislipidemia, sin relación genética",
      D: "Síndrome nefrótico como causa de la hiperlipidemia, sin necesidad de evaluar antecedentes familiares",
      E: "No amerita ninguna intervención hasta los 50 años, dado que el paciente está actualmente asintomático desde el punto de vista cardiovascular",
    },
    respuestaCorrecta: "B",
    explicacion:
      "La combinación de LDL marcadamente elevado a edad temprana, xantomas tendinosos (hallazgo característico), y antecedente familiar de enfermedad coronaria prematura es altamente sugestiva de hipercolesterolemia familiar, una condición genética que confiere un riesgo cardiovascular muy elevado desde edades tempranas por la exposición acumulada a LDL elevado durante toda la vida. Requiere tratamiento hipolipemiante intensivo temprano y se recomienda el estudio en cascada (tamizaje) de familiares de primer grado, dado el patrón de herencia autosómico dominante.",
    justificacionDistractores: {
      A: "La hipercolesterolemia poligénica común no suele alcanzar niveles tan marcadamente elevados de LDL a edad tan temprana, ni se asocia típicamente a xantomas tendinosos; el cuadro descrito es mucho más específico de una causa monogénica como la hipercolesterolemia familiar.",
      C: "Aunque el hipotiroidismo puede contribuir a dislipidemia, no explica los xantomas tendinosos ni el fuerte patrón familiar descrito; debe descartarse como causa secundaria pero no es la explicación primaria más probable en este contexto.",
      D: "El síndrome nefrótico es una causa secundaria de dislipidemia, pero no explica los xantomas tendinosos ni el antecedente familiar de enfermedad coronaria prematura; el cuadro es más consistente con una causa genética primaria.",
      E: "Diferir la intervención hasta los 50 años ignora el riesgo cardiovascular ya significativamente elevado por la exposición acumulada a LDL alto desde el nacimiento en la hipercolesterolemia familiar; el tratamiento temprano es clave para reducir ese riesgo acumulado.",
    },
    pearls: [
      "Los xantomas tendinosos (especialmente en el tendón de Aquiles y los extensores de los dedos) son un hallazgo relativamente específico de hipercolesterolemia familiar y deben motivar la búsqueda activa de esta condición genética.",
    ],
    referencias: [
      { guia: "National Lipid Association Recommendations for the Diagnosis and Management of Familial Hypercholesterolemia", anio: 2011, organizacion: "NLA" },
    ],
  },
  {
    id: "META-0002",
    especialidad: "Enfermedades metabólicas",
    tema: "Obesidad",
    nivel: "Básico",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con índice de masa corporal de 32 kg/m², sin comorbilidades metabólicas activas actualmente identificadas. ¿Cómo se clasifica su estado ponderal según los criterios estándar de IMC?",
    opciones: {
      A: "Sobrepeso",
      B: "Obesidad clase I (IMC 30-34.9 kg/m²)",
      C: "Obesidad clase II",
      D: "Obesidad clase III (obesidad severa)",
      E: "Peso normal",
    },
    respuestaCorrecta: "B",
    explicacion:
      "Según la clasificación estándar de IMC, un valor de 32 kg/m² corresponde a obesidad clase I (rango 30-34.9 kg/m²). Esta clasificación tiene implicaciones para la estratificación de riesgo y las opciones de tratamiento a considerar (modificación del estilo de vida, farmacoterapia, y en casos seleccionados, cirugía metabólica según el IMC y comorbilidades asociadas).",
    justificacionDistractores: {
      A: "El sobrepeso corresponde a un rango de IMC de 25-29.9 kg/m², por debajo del valor de 32 kg/m² reportado en este paciente.",
      C: "La obesidad clase II corresponde a un IMC de 35-39.9 kg/m², superior al valor de 32 kg/m² de este paciente.",
      D: "La obesidad clase III (severa) corresponde a un IMC ≥40 kg/m², muy por encima del valor reportado de 32 kg/m².",
      E: "El peso normal corresponde a un IMC de 18.5-24.9 kg/m², muy por debajo del valor de 32 kg/m² de este paciente.",
    },
    pearls: [
      "El IMC es una herramienta de tamizaje útil pero limitada, ya que no distingue entre masa grasa y masa muscular; en la evaluación clínica completa de la obesidad también se consideran la circunferencia de cintura y la presencia de comorbilidades metabólicas asociadas.",
      "La actualización 2025 de AACE refuerza que el manejo clínico de la obesidad debe ser 'centrado en complicaciones' (no solo en la categoría de IMC): dos pacientes con el mismo IMC pueden requerir intensidad de tratamiento muy distinta según la presencia y severidad de complicaciones asociadas.",
    ],
    referencias: [
      { guia: "AACE Consensus Statement: Algorithm for the Evaluation and Treatment of Adults with Obesity/Adiposity-Based Chronic Disease — 2025 Update", anio: 2025, organizacion: "AACE" },
    ],
  },
  {
    id: "META-0003",
    especialidad: "Enfermedades metabólicas",
    tema: "Síndrome metabólico",
    nivel: "Básico",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con circunferencia de cintura aumentada, presión arterial de 138/88 mmHg, triglicéridos elevados, HDL bajo, y glucemia en ayunas de 108 mg/dL. ¿Cuántos de estos criterios se requieren para establecer el diagnóstico de síndrome metabólico, y cuál es su relevancia clínica?",
    opciones: {
      A: "Se requieren al menos 3 de los 5 criterios (circunferencia de cintura aumentada, presión arterial elevada, triglicéridos elevados, HDL bajo, glucemia en ayunas alterada); este paciente cumple los 5, y el síndrome metabólico se asocia a mayor riesgo de diabetes tipo 2 y enfermedad cardiovascular",
      B: "Se requiere la presencia obligatoria de los 5 criterios simultáneamente, sin excepción, para el diagnóstico",
      C: "El síndrome metabólico no tiene ninguna relación con el riesgo futuro de diabetes tipo 2 ni enfermedad cardiovascular",
      D: "Un único criterio aislado, como la presión arterial elevada, es suficiente para establecer el diagnóstico de síndrome metabólico",
      E: "La circunferencia de cintura no es un componente relevante para el diagnóstico de síndrome metabólico",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El diagnóstico de síndrome metabólico requiere la presencia de al menos 3 de los 5 criterios establecidos: circunferencia de cintura aumentada (con puntos de corte específicos según sexo y, en algunas definiciones, etnia), presión arterial elevada, triglicéridos elevados, HDL bajo, y glucemia en ayunas alterada. Este paciente cumple los 5 criterios, superando ampliamente el umbral diagnóstico. El síndrome metabólico es clínicamente relevante porque se asocia a un riesgo significativamente aumentado de desarrollar diabetes tipo 2 y enfermedad cardiovascular aterosclerótica.",
    justificacionDistractores: {
      B: "No se requiere la presencia de los 5 criterios simultáneamente; basta con cumplir al menos 3 de los 5 para establecer el diagnóstico de síndrome metabólico según las definiciones estándar más utilizadas.",
      C: "El síndrome metabólico tiene una asociación bien establecida y clínicamente relevante con el riesgo aumentado tanto de diabetes tipo 2 como de enfermedad cardiovascular, siendo esta precisamente la razón de su importancia clínica como constructo diagnóstico.",
      D: "Un único criterio aislado no es suficiente para el diagnóstico; se requiere la combinación de al menos 3 de los 5 componentes establecidos para cumplir con la definición de síndrome metabólico.",
      E: "La circunferencia de cintura (como medida de adiposidad central/visceral) es precisamente uno de los cinco componentes centrales incluidos en la definición de síndrome metabólico, reflejando la importancia de la distribución de grasa corporal en el riesgo metabólico.",
    },
    pearls: [
      "La adiposidad visceral (reflejada por la circunferencia de cintura) tiene mayor relevancia metabólica que la adiposidad subcutánea periférica, lo que explica por qué se utiliza específicamente este parámetro (en lugar del IMC aislado) como uno de los criterios del síndrome metabólico.",
    ],
    referencias: [
      { guia: "Harmonizing the Metabolic Syndrome: A Joint Interim Statement", anio: 2009, organizacion: "IDF/AHA/NHLBI" },
    ],
  },
  {
    id: "META-0004",
    especialidad: "Enfermedades metabólicas",
    tema: "Hipertrigliceridemia severa",
    nivel: "Intermedio",
    tipo: "Urgencias",
    enunciado:
      "Paciente presenta triglicéridos séricos de 1200 mg/dL, identificados en una evaluación por dolor abdominal. ¿Qué complicación aguda debe considerarse con este nivel de hipertrigliceridemia, y cuál es un pilar del manejo agudo?",
    opciones: {
      A: "Pancreatitis aguda inducida por hipertrigliceridemia (el riesgo aumenta significativamente con niveles superiores a 1000 mg/dL); el manejo agudo incluye ayuno, hidratación, y en casos severos, considerar insulina intravenosa o aféresis para reducir rápidamente los niveles de triglicéridos",
      B: "Los niveles de triglicéridos no tienen ninguna relación con el riesgo de pancreatitis aguda",
      C: "El dolor abdominal en este contexto no amerita ninguna evaluación adicional relacionada con los triglicéridos elevados",
      D: "El manejo de la hipertrigliceridemia severa aguda no incluye ninguna medida dietética ni farmacológica específica",
      E: "Los niveles de triglicéridos por debajo de 500 mg/dL son los que típicamente se asocian a mayor riesgo de pancreatitis aguda",
    },
    respuestaCorrecta: "A",
    explicacion:
      "Un nivel de triglicéridos séricos de 1200 mg/dL representa un riesgo significativamente aumentado de pancreatitis aguda inducida por hipertrigliceridemia, un riesgo que se incrementa notablemente con niveles superiores a 1000 mg/dL. Ante la presencia de dolor abdominal en este contexto, debe evaluarse activamente la posibilidad de pancreatitis aguda. El manejo agudo incluye ayuno (para reducir el estímulo de producción de quilomicrones), hidratación adecuada, y en casos severos con pancreatitis establecida o niveles extremadamente elevados, puede considerarse insulina intravenosa (que activa la lipoproteína lipasa) o aféresis para lograr una reducción más rápida de los niveles de triglicéridos.",
    justificacionDistractores: {
      B: "Los niveles de triglicéridos, particularmente cuando superan los 1000 mg/dL, tienen una relación bien establecida y clínicamente relevante con el riesgo aumentado de pancreatitis aguda, siendo una de las causas metabólicas reconocidas de esta condición.",
      C: "El dolor abdominal en un paciente con hipertrigliceridemia severa amerita evaluación activa para descartar pancreatitis aguda, dado el riesgo significativamente aumentado asociado a este nivel de triglicéridos.",
      D: "El manejo de la hipertrigliceridemia severa incluye tanto medidas dietéticas (restricción de grasas, ayuno en el contexto agudo) como farmacológicas (fibratos para el manejo crónico, insulina intravenosa en el contexto agudo severo), no carece de opciones de manejo específicas.",
      E: "Es precisamente lo contrario: los niveles superiores a 1000 mg/dL (no inferiores a 500 mg/dL) son los que se asocian a un riesgo significativamente aumentado de pancreatitis aguda inducida por hipertrigliceridemia.",
    },
    pearls: [
      "A diferencia de la pancreatitis por otras causas donde la etiología no siempre requiere manejo específico dirigido, la pancreatitis por hipertrigliceridemia sí tiene un manejo dirigido específico (reducción rápida de triglicéridos) además del manejo de soporte general de la pancreatitis aguda.",
    ],
    referencias: [
      { guia: "Endocrine Society Clinical Practice Guideline: Evaluation and Management of Hypertriglyceridemia", anio: 2012, organizacion: "Endocrine Society" },
    ],
  },
  {
    id: "META-0005",
    especialidad: "Enfermedades metabólicas",
    tema: "Porfiria aguda intermitente",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado:
      "Mujer joven presenta episodios recurrentes de dolor abdominal intenso, sin hallazgos objetivos en la exploración física abdominal, junto con síntomas neuropsiquiátricos (ansiedad, confusión) y orina que se oscurece al exponerse a la luz. ¿Cuál es el diagnóstico más probable, y qué estudio es útil para el diagnóstico durante un episodio agudo?",
    opciones: {
      A: "Porfiria aguda intermitente; la medición de ácido delta-aminolevulínico y porfobilinógeno en orina (idealmente durante el episodio agudo, cuando los niveles están más elevados) es el estudio de tamizaje inicial más útil para el diagnóstico",
      B: "El dolor abdominal recurrente sin hallazgos objetivos en la exploración física descarta cualquier causa orgánica, incluyendo la porfiria",
      C: "La porfiria aguda intermitente no tiene ninguna asociación con síntomas neuropsiquiátricos",
      D: "El diagnóstico de porfiria aguda intermitente se basa exclusivamente en estudios de imagen abdominal, sin ningún rol para estudios bioquímicos específicos",
      E: "El oscurecimiento de la orina con la exposición a la luz no tiene ninguna relevancia diagnóstica en este contexto",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El cuadro de dolor abdominal intenso recurrente sin hallazgos objetivos claros en la exploración física, junto con síntomas neuropsiquiátricos y el hallazgo característico de orina que se oscurece con la exposición a la luz (por la oxidación de precursores porfirínicos), es sugestivo de porfiria aguda intermitente. La medición de ácido delta-aminolevulínico y porfobilinógeno en una muestra de orina, idealmente obtenida durante el episodio agudo (cuando los niveles están más marcadamente elevados), es el estudio de tamizaje inicial de mayor utilidad para el diagnóstico.",
    justificacionDistractores: {
      B: "La ausencia de hallazgos objetivos en la exploración física abdominal, pese al dolor intenso reportado, es precisamente una característica reconocida de la porfiria aguda intermitente (el dolor es de origen neurológico/visceral funcional, no por patología estructural abdominal palpable), no descarta esta causa orgánica específica.",
      C: "La porfiria aguda intermitente tiene una asociación bien reconocida con manifestaciones neuropsiquiátricas (incluyendo ansiedad, confusión, y en casos severos, convulsiones o neuropatía periférica), siendo parte característica del espectro clínico de esta condición.",
      D: "El diagnóstico se basa fundamentalmente en estudios bioquímicos específicos (medición de precursores porfirínicos en orina), no en estudios de imagen abdominal, que típicamente son normales o no específicos en esta condición.",
      E: "El oscurecimiento de la orina con la exposición a la luz es un hallazgo característico y clínicamente relevante de la porfiria aguda intermitente, reflejando la oxidación de los precursores porfirínicos excretados, con valor diagnóstico de apoyo importante.",
    },
    pearls: [
      "Ciertos medicamentos (incluyendo algunos anticonvulsivantes, barbitúricos, y otros fármacos que inducen el sistema enzimático del citocromo P450) pueden precipitar episodios agudos de porfiria en pacientes susceptibles, por lo que la revisión cuidadosa de medicamentos es importante tanto en el diagnóstico como en la prevención de futuros episodios.",
    ],
    referencias: [
      { guia: "Recommendations for the Diagnosis and Management of the Acute Porphyrias", anio: 2005, organizacion: "American Porphyria Foundation" },
    ],
  },
  {
    id: "META-0006",
    especialidad: "Enfermedades metabólicas",
    tema: "Amiloidosis",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente de edad avanzada presenta insuficiencia cardiaca con fracción de eyección preservada, engrosamiento marcado de las paredes ventriculares en ecocardiograma (desproporcionado al antecedente de hipertensión), y síndrome del túnel carpiano bilateral previo. ¿Qué condición debe sospecharse, y qué estudio no invasivo puede ser útil para orientar el diagnóstico de un subtipo específico?",
    opciones: {
      A: "Amiloidosis cardiaca (particularmente el subtipo por transtiretina, ATTR, más común en el contexto de edad avanzada); la gammagrafía ósea con trazadores específicos (como el pirofosfato de tecnecio) puede ser útil como estudio no invasivo para orientar hacia el diagnóstico de amiloidosis por transtiretina específicamente, evitando en muchos casos la necesidad de biopsia endomiocárdica",
      B: "El síndrome del túnel carpiano bilateral no tiene ninguna asociación reconocida con enfermedades cardiacas infiltrativas",
      C: "El engrosamiento ventricular desproporcionado al antecedente de hipertensión no tiene ninguna relevancia diagnóstica en la evaluación de insuficiencia cardiaca",
      D: "El diagnóstico de amiloidosis cardiaca requiere obligatoriamente biopsia endomiocárdica en todos los casos, sin ninguna alternativa diagnóstica no invasiva disponible",
      E: "La amiloidosis cardiaca es una condición exclusiva de pacientes jóvenes, rara en adultos de edad avanzada",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La combinación de insuficiencia cardiaca con fracción de eyección preservada, engrosamiento ventricular desproporcionado al antecedente de hipertensión, y el antecedente de síndrome del túnel carpiano bilateral (una manifestación extracardiaca reconocida que frecuentemente precede por años a las manifestaciones cardiacas) es sugestiva de amiloidosis cardiaca, particularmente el subtipo por transtiretina (ATTR), más común en el contexto de edad avanzada. La gammagrafía ósea con trazadores específicos como el pirofosfato de tecnecio puede mostrar captación cardiaca característica que orienta específicamente hacia este subtipo, permitiendo en muchos casos evitar la biopsia endomiocárdica invasiva para el diagnóstico.",
    justificacionDistractores: {
      B: "El síndrome del túnel carpiano bilateral, especialmente cuando ocurre en ambos lados y en el contexto de otros hallazgos sugestivos, tiene una asociación reconocida como manifestación extracardiaca temprana de la amiloidosis, particularmente el subtipo por transtiretina, precediendo frecuentemente a las manifestaciones cardiacas por varios años.",
      C: "El engrosamiento ventricular desproporcionado al antecedente de hipertensión (o sin antecedente de hipertensión significativa) es precisamente un hallazgo de alarma que debe hacer considerar causas infiltrativas como la amiloidosis, en lugar de atribuir el engrosamiento simplemente a hipertrofia relacionada con hipertensión.",
      D: "Aunque la biopsia endomiocárdica sigue siendo una opción diagnóstica definitiva en casos de incertidumbre, la gammagrafía ósea con trazadores específicos ha emergido como una herramienta no invasiva que puede establecer el diagnóstico de amiloidosis por transtiretina en muchos casos sin necesidad de biopsia.",
      E: "La amiloidosis cardiaca, particularmente el subtipo por transtiretina de tipo silvestre (no hereditario), es característicamente una condición de adultos de edad avanzada, siendo más prevalente en este grupo etario, no una condición exclusiva de pacientes jóvenes.",
    },
    pearls: [
      "La combinación de síndrome del túnel carpiano bilateral (particularmente si ocurrió años antes) junto con hallazgos ecocardiográficos de hipertrofia ventricular desproporcionada debe elevar significativamente la sospecha clínica de amiloidosis cardiaca, un diagnóstico frecuentemente subreconocido o diagnosticado tardíamente.",
    ],
    referencias: [
      { guia: "American Heart Association Scientific Statement: Multimodality Imaging in Cardiac Amyloidosis", anio: 2020, organizacion: "AHA" },
    ],
  },
  {
    id: "META-0007",
    especialidad: "Enfermedades metabólicas",
    tema: "Deficiencia de alfa-1 antitripsina",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente joven (menor de 45 años), no fumador o con exposición tabáquica mínima, desarrolla enfisema pulmonar de predominio en bases pulmonares (patrón atípico comparado con el enfisema relacionado con tabaquismo, que predomina en lóbulos superiores). ¿Qué condición debe sospecharse, y qué otro órgano puede verse afectado por el mismo trastorno subyacente?",
    opciones: {
      A: "Deficiencia de alfa-1 antitripsina; además de la afectación pulmonar (enfisema de inicio temprano, predominio basal), esta condición puede afectar el hígado, causando enfermedad hepática (desde hepatitis hasta cirrosis) por la acumulación de la proteína anormal en los hepatocitos",
      B: "El enfisema en un paciente joven no fumador con este patrón atípico no amerita ninguna investigación adicional de causas subyacentes específicas",
      C: "La deficiencia de alfa-1 antitripsina afecta exclusivamente al pulmón, sin ninguna manifestación en otros órganos",
      D: "El patrón de distribución del enfisema (basal vs. apical) no tiene ninguna relevancia para orientar hacia causas específicas subyacentes",
      E: "La deficiencia de alfa-1 antitripsina es una condición adquirida relacionada exclusivamente con exposiciones ambientales, sin ningún componente genético",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El desarrollo de enfisema pulmonar en un paciente joven con exposición tabáquica mínima o ausente, particularmente con un patrón de distribución basal (atípico comparado con el predominio apical del enfisema relacionado con tabaquismo), debe hacer sospechar deficiencia de alfa-1 antitripsina, un trastorno genético. Además de la afectación pulmonar, esta condición puede afectar el hígado, ya que la proteína anormal (que no puede ser secretada apropiadamente) se acumula dentro de los hepatocitos, pudiendo causar desde hepatitis hasta cirrosis y, en casos severos, insuficiencia hepática, particularmente relevante en las variantes genéticas más deficientes.",
    justificacionDistractores: {
      B: "El patrón atípico de enfisema en un paciente joven sin el factor de riesgo típico (tabaquismo significativo) amerita precisamente investigación adicional para identificar causas subyacentes específicas, como la deficiencia de alfa-1 antitripsina.",
      C: "La deficiencia de alfa-1 antitripsina tiene manifestaciones reconocidas más allá del pulmón, particularmente la afectación hepática, siendo esta una enfermedad con potencial compromiso multiorgánico, no exclusivamente pulmonar.",
      D: "El patrón de distribución del enfisema (predominio basal en la deficiencia de alfa-1 antitripsina, en contraste con el predominio apical típico del enfisema relacionado con tabaquismo) es precisamente una pista clínica relevante que ayuda a orientar la sospecha diagnóstica hacia esta causa genética específica.",
      E: "La deficiencia de alfa-1 antitripsina es fundamentalmente una condición genética (herencia autosómica codominante, con distintas variantes alélicas que determinan el grado de deficiencia), no una condición adquirida exclusivamente relacionada con exposiciones ambientales, aunque el tabaquismo puede acelerar significativamente la progresión del daño pulmonar en individuos afectados.",
    },
    pearls: [
      "Se recomienda realizar tamizaje para deficiencia de alfa-1 antitripsina (mediante nivel sérico y, si está indicado, genotipificación) en todo paciente con EPOC de inicio temprano, enfisema sin factores de riesgo típicos claros, o enfermedad hepática inexplicada, dado que es una condición subdiagnosticada con implicaciones tanto para el paciente como para el asesoramiento genético familiar.",
    ],
    referencias: [
      { guia: "American Thoracic Society/European Respiratory Society Statement: Standards for the Diagnosis and Management of Individuals with Alpha-1 Antitrypsin Deficiency", anio: 2003, organizacion: "ATS/ERS" },
    ],
  },
];

MedIntBankLoader.registrarLote(PREGUNTAS_ENFERMEDADES_METABOLICAS);
