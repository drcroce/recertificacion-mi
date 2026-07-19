/**
 * data/questions/enfermedades-autoinmunes.js
 * Referencias: EULAR/ACR 2019 (criterios de clasificación de LES),
 * criterios de Sydney revisados 2006 (síndrome antifosfolípido),
 * guías de vasculitis ANCA (KDIGO 2024).
 */

const PREGUNTAS_ENFERMEDADES_AUTOINMUNES = [
  {
    id: "AUTO-0001",
    especialidad: "Enfermedades autoinmunes",
    tema: "Lupus eritematoso sistémico",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Mujer joven presenta artritis, eritema malar, fotosensibilidad, úlceras orales indoloras, y anticuerpos antinucleares (ANA) positivos a título alto, junto con anti-dsDNA positivo. ¿Qué patrón clínico-serológico apoya el diagnóstico de lupus eritematoso sistémico?",
    opciones: {
      A: "El ANA positivo aislado es suficiente y específico para el diagnóstico de LES, sin necesidad de otros hallazgos",
      B: "La combinación de un ANA positivo como criterio de entrada, junto con múltiples dominios clínicos afectados (mucocutáneo, articular) y un anticuerpo altamente específico como el anti-dsDNA, apoya fuertemente el diagnóstico según los criterios de clasificación EULAR/ACR",
      C: "El diagnóstico de LES requiere obligatoriamente biopsia renal en todos los casos, independientemente de la presentación clínica",
      D: "Los anticuerpos antinucleares negativos descartarían por completo cualquier posibilidad de LES en el futuro",
      E: "El diagnóstico de LES no puede apoyarse en hallazgos serológicos, solo en manifestaciones clínicas",
    },
    respuestaCorrecta: "B",
    explicacion:
      "Los criterios de clasificación EULAR/ACR 2019 para LES requieren un ANA positivo como criterio de entrada obligatorio, seguido de la puntuación de criterios clínicos e inmunológicos agrupados en dominios (mucocutáneo, articular, renal, neurológico, hematológico, serológico, entre otros), donde el anti-dsDNA es uno de los anticuerpos con mayor peso específico. La combinación descrita en este caso (ANA positivo + múltiples dominios clínicos + anti-dsDNA positivo) es altamente compatible con el diagnóstico.",
    justificacionDistractores: {
      A: "El ANA positivo aislado tiene alta sensibilidad pero baja especificidad para LES (puede estar presente en otras condiciones autoinmunes o incluso en población sana a títulos bajos); se requiere la combinación con otros criterios clínicos e inmunológicos para el diagnóstico.",
      C: "La biopsia renal no es obligatoria en todos los casos de LES; se reserva para cuando hay evidencia de afectación renal (proteinuria significativa, alteración del sedimento urinario, deterioro de función renal) para caracterizar el tipo de nefritis lúpica.",
      D: "Aunque el ANA negativo hace menos probable el LES, no lo descarta de forma absoluta en todos los escenarios clínicos (hay casos raros ANA-negativos), aunque es un hallazgo que reduce considerablemente la probabilidad diagnóstica.",
      E: "Los criterios de clasificación actuales integran tanto hallazgos clínicos como serológicos de forma ponderada; los hallazgos serológicos (como el anti-dsDNA) sí contribuyen significativamente al diagnóstico, no se excluyen del proceso diagnóstico.",
    },
    pearls: [
      "El anti-dsDNA y el anti-Sm son los anticuerpos más específicos para LES (aunque menos sensibles que el ANA), y el anti-dsDNA además se correlaciona con actividad de la enfermedad, particularmente la nefritis lúpica.",
    ],
    referencias: [
      { guia: "2019 European League Against Rheumatism/American College of Rheumatology Classification Criteria for Systemic Lupus Erythematosus", anio: 2019, organizacion: "EULAR/ACR" },
    ],
  },
  {
    id: "AUTO-0002",
    especialidad: "Enfermedades autoinmunes",
    tema: "Síndrome antifosfolípido",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con antecedente de trombosis venosa profunda no provocada y dos pérdidas gestacionales antes de la semana 10, con anticoagulante lúpico positivo en dos determinaciones separadas por al menos 12 semanas. ¿Qué diagnóstico es más probable y qué consideración terapéutica es relevante?",
    opciones: {
      A: "Síndrome antifosfolípido; la anticoagulación con antagonistas de la vitamina K (como warfarina) sigue siendo el tratamiento estándar para la trombosis asociada, con precaución respecto al uso de anticoagulantes orales directos en este grupo específico de pacientes",
      B: "Trombofilia hereditaria únicamente; no se requiere ninguna prueba inmunológica adicional",
      C: "Aborto espontáneo de causa exclusivamente genética, sin relación con un proceso autoinmune",
      D: "El diagnóstico se confirma con una sola determinación positiva de anticuerpos antifosfolípidos, sin necesidad de repetir la prueba",
      E: "No existe relación entre las manifestaciones trombóticas y obstétricas descritas",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La combinación de trombosis vascular (venosa en este caso) y morbilidad obstétrica (pérdidas gestacionales tempranas recurrentes) junto con la positividad persistente de un anticuerpo antifosfolípido (anticoagulante lúpico, en dos determinaciones separadas por al menos 12 semanas, como exige el criterio de laboratorio) es diagnóstica de síndrome antifosfolípido. Un punto relevante del tratamiento es que la evidencia actual sugiere que los anticoagulantes orales directos pueden ser menos eficaces que los antagonistas de la vitamina K en pacientes con síndrome antifosfolípido de alto riesgo (especialmente con triple positividad o anticoagulante lúpico), por lo que la warfarina sigue siendo preferida en ese contexto específico.",
    justificacionDistractores: {
      B: "El cuadro clínico (trombosis + morbilidad obstétrica) junto con la positividad de anticoagulante lúpico apunta específicamente a síndrome antifosfolípido, una condición autoinmune que sí requiere estudio inmunológico específico, no solo trombofilia hereditaria.",
      C: "Las pérdidas gestacionales recurrentes en el contexto de un anticuerpo antifosfolípido persistentemente positivo se consideran parte del espectro clínico del síndrome antifosfolípido, no atribuibles exclusivamente a causa genética sin investigar la causa autoinmune.",
      D: "Los criterios de clasificación requieren la positividad del anticuerpo antifosfolípido en al menos dos ocasiones separadas por un mínimo de 12 semanas, precisamente para excluir positividad transitoria (por ejemplo, asociada a infecciones), no basta una sola determinación.",
      E: "Existe una relación reconocida y bien establecida entre las manifestaciones trombóticas y obstétricas en el síndrome antifosfolípido; ambas forman parte de los criterios clínicos de esta entidad.",
    },
    pearls: [
      "El diagnóstico de síndrome antifosfolípido requiere al menos un criterio clínico (trombosis o morbilidad obstétrica) más un criterio de laboratorio (anticoagulante lúpico, anticardiolipina, o anti-beta2-glicoproteína I) positivo en dos ocasiones separadas por al menos 12 semanas.",
    ],
    referencias: [
      { guia: "International Consensus Statement on an Update of the Classification Criteria for Definite Antiphospholipid Syndrome (Sydney Criteria)", anio: 2006, organizacion: "International Society on Thrombosis and Haemostasis" },
      { guia: "EULAR Recommendations for the Management of Antiphospholipid Syndrome in Adults", anio: 2019, organizacion: "EULAR" },
    ],
  },
  {
    id: "AUTO-0003",
    especialidad: "Enfermedades autoinmunes",
    tema: "Vasculitis asociada a ANCA",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con sinusitis crónica, hemoptisis, y deterioro rápido de la función renal, con hematuria y cilindros hemáticos en el sedimento urinario. ANCA c-ANCA/PR3 positivo. ¿Cuál es el diagnóstico más probable y una consideración clave del manejo inicial?",
    opciones: {
      A: "Granulomatosis con poliangeítis (antes granulomatosis de Wegener); requiere inicio urgente de inmunosupresión (por ejemplo, corticoides en dosis alta más rituximab o ciclofosfamida) dado el riesgo de daño de órgano irreversible por la glomerulonefritis rápidamente progresiva y la afectación pulmonar",
      B: "Infección respiratoria bacteriana simple; tratar únicamente con antibióticos sin inmunosupresión",
      C: "Síndrome de Goodpasture, con anticuerpos anti-membrana basal glomerular como hallazgo característico en este caso",
      D: "Nefropatía por IgA; manejo exclusivamente con IECA/ARB sin inmunosupresión",
      E: "No requiere tratamiento urgente, puede manejarse de forma ambulatoria diferida",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La combinación de afectación de vía aérea superior (sinusitis crónica), pulmonar (hemoptisis) y renal (glomerulonefritis rápidamente progresiva, evidenciada por hematuria con cilindros hemáticos y deterioro renal) junto con c-ANCA/PR3 positivo es característica de granulomatosis con poliangeítis. Esta es una vasculitis con potencial de daño de órgano grave e irreversible (particularmente renal y pulmonar) que requiere inicio urgente de tratamiento inmunosupresor, típicamente con corticoides en dosis alta combinados con rituximab o ciclofosfamida.",
    justificacionDistractores: {
      B: "El patrón multiorgánico descrito (vía aérea superior + pulmón + riñón) junto con la positividad de ANCA específico no es compatible con una simple infección bacteriana; requiere tratamiento inmunosupresor dirigido a la vasculitis, no solo antibióticos.",
      C: "El síndrome de Goodpasture se caracteriza por anticuerpos anti-membrana basal glomerular (no ANCA), aunque puede presentarse también con hemorragia pulmonar y glomerulonefritis; el hallazgo serológico descrito en este caso (c-ANCA/PR3) apunta específicamente a vasculitis asociada a ANCA, no a Goodpasture.",
      D: "La nefropatía por IgA no explica la afectación de vía aérea superior ni pulmonar descrita, y el manejo de la vasculitis ANCA con afectación grave requiere inmunosupresión activa, no solo bloqueo del sistema renina-angiotensina.",
      E: "La glomerulonefritis rápidamente progresiva junto con hemoptisis representa una emergencia médica con riesgo de daño renal y pulmonar irreversible; requiere manejo hospitalario urgente, no manejo ambulatorio diferido.",
    },
    pearls: [
      "La tríada clásica de la granulomatosis con poliangeítis es afectación de vía aérea superior, pulmón y riñón; el c-ANCA/PR3 tiene alta especificidad para esta entidad en el contexto clínico apropiado.",
    ],
    referencias: [
      { guia: "KDIGO 2024 Clinical Practice Guideline for the Management of ANCA-Associated Vasculitis", anio: 2024, organizacion: "KDIGO" },
    ],
  },
  {
    id: "AUTO-0004",
    especialidad: "Enfermedades autoinmunes",
    tema: "Dermatomiositis",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente presenta debilidad muscular proximal simétrica progresiva, junto con un exantema violáceo característico en párpados superiores (heliotropo) y pápulas eritematosas sobre las articulaciones metacarpofalángicas e interfalángicas (pápulas de Gottron). ¿Cuál es el diagnóstico más probable, y qué estudio debe considerarse dado el riesgo asociado reconocido en adultos con esta condición?",
    opciones: {
      A: "Dermatomiositis; en adultos con este diagnóstico, particularmente aquellos de mayor edad, debe considerarse activamente la búsqueda de una neoplasia maligna subyacente (screening de cáncer apropiado para la edad y sexo), dada la asociación paraneoplásica reconocida de esta condición",
      B: "El exantema en heliotropo y las pápulas de Gottron son hallazgos inespecíficos sin ninguna relevancia diagnóstica particular",
      C: "La dermatomiositis no tiene ninguna asociación reconocida con neoplasias malignas subyacentes",
      D: "El diagnóstico de dermatomiositis excluye por completo la necesidad de evaluar la fuerza muscular o los niveles de enzimas musculares",
      E: "La debilidad muscular en la dermatomiositis característicamente afecta predominantemente los músculos distales, no los proximales",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La combinación de debilidad muscular proximal simétrica junto con los hallazgos cutáneos característicos (exantema en heliotropo en párpados superiores, pápulas de Gottron sobre articulaciones) es diagnóstica de dermatomiositis. En adultos con este diagnóstico, especialmente aquellos de mayor edad, existe una asociación paraneoplásica reconocida, por lo que debe considerarse activamente la búsqueda de una neoplasia maligna subyacente mediante el screening de cáncer apropiado para la edad, sexo, y factores de riesgo del paciente.",
    justificacionDistractores: {
      B: "El exantema en heliotropo y las pápulas de Gottron son hallazgos cutáneos altamente característicos y específicos de la dermatomiositis, con importante valor diagnóstico, no son hallazgos inespecíficos sin relevancia.",
      C: "La dermatomiositis tiene una asociación paraneoplásica bien reconocida y clínicamente relevante, particularmente en adultos de mayor edad, siendo esta relación un componente importante de la evaluación diagnóstica integral tras el diagnóstico.",
      D: "La evaluación de la fuerza muscular y los niveles de enzimas musculares (como la creatina quinasa) son componentes fundamentales de la evaluación diagnóstica y del seguimiento de la actividad de la enfermedad en la dermatomiositis, no se excluyen del proceso diagnóstico.",
      E: "La debilidad muscular en la dermatomiositis característicamente afecta predominantemente la musculatura proximal (cinturas escapular y pélvica), no la distal, siendo este patrón proximal una característica clínica distintiva de las miopatías inflamatorias.",
    },
    pearls: [
      "El riesgo de malignidad asociada es más elevado en los primeros años tras el diagnóstico de dermatomiositis, particularmente en el primer año, por lo que la vigilancia debe ser más intensiva en ese período inicial.",
    ],
    referencias: [
      { guia: "European Neuromuscular Centre Workshop: Diagnosis and Management of Idiopathic Inflammatory Myopathies", anio: 2018, organizacion: "European Neuromuscular Centre" },
    ],
  },
  {
    id: "AUTO-0005",
    especialidad: "Enfermedades autoinmunes",
    tema: "Enfermedad mixta del tejido conectivo",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente presenta manifestaciones superpuestas de varias enfermedades autoinmunes: fenómeno de Raynaud, manos edematosas ('puffy hands'), artritis, y miositis leve, con anticuerpos anti-U1-RNP positivos a título alto como hallazgo serológico predominante. ¿Cuál es el diagnóstico más probable, y qué característica distintiva define a esta entidad frente a otras enfermedades del tejido conectivo?",
    opciones: {
      A: "Enfermedad mixta del tejido conectivo; se caracteriza por la superposición de características clínicas de lupus, esclerosis sistémica, y miositis, unificadas por la presencia predominante y a título alto de anticuerpos anti-U1-RNP, distinguiéndola de un simple síndrome de superposición no específico",
      B: "Lupus eritematoso sistémico clásico, sin ninguna característica distintiva que la diferencie de la presentación habitual de esta enfermedad",
      C: "Los anticuerpos anti-U1-RNP no tienen ninguna relevancia diagnóstica particular en la evaluación de enfermedades del tejido conectivo",
      D: "La enfermedad mixta del tejido conectivo se caracteriza principalmente por la ausencia completa de cualquier autoanticuerpo detectable",
      E: "El fenómeno de Raynaud no forma parte del cuadro clínico característico de esta condición",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La enfermedad mixta del tejido conectivo se caracteriza por la superposición de manifestaciones clínicas típicas de lupus eritematoso sistémico, esclerosis sistémica, y miositis (como el fenómeno de Raynaud, las manos edematosas, la artritis, y la miositis descritos en este caso), unificadas serológicamente por la presencia predominante y característicamente a título alto de anticuerpos anti-U1-RNP, lo que la distingue como una entidad con criterios propios en lugar de simplemente un síndrome de superposición inespecífico entre enfermedades autoinmunes distintas.",
    justificacionDistractores: {
      B: "El patrón de superposición de manifestaciones de múltiples enfermedades del tejido conectivo, junto con la serología característica de anti-U1-RNP predominante, no es típico de un lupus eritematoso sistémico clásico aislado, sino de la entidad específica de enfermedad mixta del tejido conectivo.",
      C: "Los anticuerpos anti-U1-RNP tienen una relevancia diagnóstica central en la enfermedad mixta del tejido conectivo, siendo su presencia predominante y a título alto un elemento serológico definitorio de esta entidad específica.",
      D: "Es precisamente lo contrario: la enfermedad mixta del tejido conectivo se caracteriza por la presencia serológica definitoria de anticuerpos anti-U1-RNP, no por la ausencia de autoanticuerpos detectables.",
      E: "El fenómeno de Raynaud es precisamente una de las manifestaciones clínicas características y frecuentes de la enfermedad mixta del tejido conectivo, formando parte del cuadro clínico típico de esta entidad.",
    },
    pearls: [
      "Aunque inicialmente se describió como una entidad de mejor pronóstico que sus componentes individuales, el seguimiento a largo plazo de pacientes con enfermedad mixta del tejido conectivo ha mostrado que algunos pueden evolucionar hacia un fenotipo más definido de una de las enfermedades componentes (lupus, esclerosis sistémica) con el tiempo.",
    ],
    referencias: [
      { guia: "Mixed Connective Tissue Disease: A Review", anio: 2018, organizacion: "Current Rheumatology Reports" },
    ],
  },
  {
    id: "AUTO-0006",
    especialidad: "Enfermedades autoinmunes",
    tema: "Enfermedad de Behçet",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente presenta úlceras orales recurrentes dolorosas, úlceras genitales recurrentes, y lesiones cutáneas tipo eritema nodoso, junto con episodios de uveítis. ¿Cuál es el diagnóstico más probable, y qué prueba clínica de apoyo diagnóstico es característica de esta condición?",
    opciones: {
      A: "Enfermedad de Behçet; la prueba de patergia (desarrollo de una pápula o pústula en el sitio de una punción cutánea superficial 24-48 horas después) es un hallazgo de apoyo diagnóstico característico, aunque con sensibilidad variable según la población estudiada",
      B: "Las úlceras orales y genitales recurrentes en este contexto no tienen ninguna relación con ninguna enfermedad sistémica reconocida",
      C: "La prueba de patergia es una prueba de laboratorio serológica, no un hallazgo cutáneo clínico",
      D: "El diagnóstico de enfermedad de Behçet se basa exclusivamente en un único hallazgo de laboratorio específico y definitivo",
      E: "La uveítis no forma parte del espectro de manifestaciones reconocidas de la enfermedad de Behçet",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La combinación de úlceras orales recurrentes dolorosas, úlceras genitales recurrentes, lesiones cutáneas (como el eritema nodoso), y uveítis es característica de la enfermedad de Behçet, una vasculitis sistémica. La prueba de patergia (una respuesta cutánea exagerada, con formación de una pápula o pústula 24-48 horas después de una punción cutánea superficial con aguja) es un hallazgo de apoyo diagnóstico característico de esta condición, aunque su sensibilidad varía considerablemente según la población geográfica estudiada (siendo más frecuentemente positiva en poblaciones de la región mediterránea y de Oriente Medio/Asia, donde la enfermedad es más prevalente).",
    justificacionDistractores: {
      B: "La combinación descrita de úlceras orales y genitales recurrentes, junto con las otras manifestaciones mencionadas, es precisamente el patrón clínico característico reconocido de la enfermedad de Behçet, una entidad sistémica bien definida.",
      C: "La prueba de patergia es una prueba cutánea clínica (evaluando la respuesta de la piel a una punción), no una prueba de laboratorio serológica; se basa en la observación de la reacción cutánea local tras el estímulo.",
      D: "El diagnóstico de enfermedad de Behçet es fundamentalmente clínico, basado en criterios de clasificación que integran múltiples manifestaciones (úlceras orales y genitales recurrentes, lesiones cutáneas, uveítis, prueba de patergia positiva, entre otros), no se basa en un único hallazgo de laboratorio definitivo.",
      E: "La uveítis (tanto anterior como posterior) es una manifestación reconocida e importante del espectro clínico de la enfermedad de Behçet, con relevancia particular dado el riesgo de compromiso visual asociado.",
    },
    pearls: [
      "La enfermedad de Behçet tiene una distribución geográfica característica, siendo más prevalente a lo largo de la histórica 'ruta de la seda' (desde el Mediterráneo oriental hasta el este de Asia), lo que puede influir en el índice de sospecha clínica según el origen del paciente.",
    ],
    referencias: [
      { guia: "2018 Update of the EULAR Recommendations for the Management of Behçet's Syndrome", anio: 2018, organizacion: "EULAR" },
    ],
  },
  {
    id: "AUTO-0007",
    especialidad: "Enfermedades autoinmunes",
    tema: "Sarcoidosis",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente joven presenta adenopatías hiliares bilaterales identificadas incidentalmente en radiografía de tórax, junto con eritema nodoso en piernas y artralgias. ¿Cuál es el diagnóstico más probable, y qué hallazgo histopatológico es característico si se realiza biopsia?",
    opciones: {
      A: "Sarcoidosis (en este caso, con la presentación clásica conocida como síndrome de Löfgren: adenopatía hiliar bilateral, eritema nodoso, y artralgias/artritis); el hallazgo histopatológico característico es el granuloma no caseificante",
      B: "La combinación de adenopatía hiliar bilateral, eritema nodoso, y artralgias no constituye ningún síndrome clínico reconocible",
      C: "El hallazgo histopatológico característico de la sarcoidosis es la necrosis caseosa granulomatosa, idéntica a la de la tuberculosis",
      D: "La sarcoidosis con esta presentación clásica siempre requiere tratamiento inmunosupresor agresivo inmediato en todos los casos",
      E: "La adenopatía hiliar bilateral en este contexto siempre indica malignidad y requiere biopsia urgente antes de considerar cualquier otro diagnóstico",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La combinación de adenopatía hiliar bilateral, eritema nodoso, y artralgias/artritis constituye el síndrome de Löfgren, una presentación clásica y característica de la sarcoidosis aguda, que generalmente tiene un curso autolimitado y buen pronóstico. El hallazgo histopatológico característico de la sarcoidosis, cuando se requiere biopsia para confirmación, es el granuloma no caseificante (a diferencia de la necrosis caseosa característica de la tuberculosis, un diagnóstico diferencial importante a considerar).",
    justificacionDistractores: {
      B: "La combinación descrita constituye precisamente un síndrome clínico bien reconocido (síndrome de Löfgren), una presentación clásica de la sarcoidosis aguda con implicaciones pronósticas favorables.",
      C: "El granuloma de la sarcoidosis es característicamente NO caseificante, a diferencia de la necrosis caseosa típica de la tuberculosis; esta distinción histopatológica es importante para el diagnóstico diferencial entre ambas entidades.",
      D: "El síndrome de Löfgren, siendo una presentación aguda con buen pronóstico generalmente autolimitado, frecuentemente no requiere tratamiento inmunosupresor agresivo inmediato en todos los casos; el manejo se individualiza según la severidad de los síntomas.",
      E: "Aunque la adenopatía hiliar bilateral requiere evaluación apropiada, en el contexto clínico específico descrito (con eritema nodoso y artralgias asociadas, formando el síndrome de Löfgren clásico), la sarcoidosis es un diagnóstico altamente probable que puede considerarse sin necesariamente requerir biopsia urgente inmediata si la presentación clínica es característica.",
    },
    pearls: [
      "El síndrome de Löfgren tiene un pronóstico generalmente favorable con alta tasa de resolución espontánea, a diferencia de otras presentaciones de sarcoidosis con curso más crónico o progresivo, lo que influye en las decisiones sobre la necesidad e intensidad del tratamiento.",
    ],
    referencias: [
      { guia: "American Thoracic Society Clinical Practice Guideline: Diagnosis and Detection of Sarcoidosis", anio: 2020, organizacion: "American Thoracic Society" },
    ],
  },
  {
    id: "AUTO-0008",
    especialidad: "Enfermedades autoinmunes",
    tema: "Enfermedad de Still del adulto",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente joven presenta fiebre alta diaria en picos ('en agujas'), exantema evanescente color salmón que aparece con los picos febriles, artralgias/artritis, y ferritina sérica marcadamente elevada, con estudios infecciosos y oncológicos negativos. ¿Cuál es el diagnóstico más probable, y qué característica del exantema es distintiva?",
    opciones: {
      A: "Enfermedad de Still del adulto; el exantema evanescente color 'salmón', que característicamente aparece y coincide temporalmente con los picos febriles y luego desaparece, es una manifestación distintiva de esta condición",
      B: "El patrón de fiebre en picos diarios no tiene ninguna relevancia para el diagnóstico diferencial en este contexto clínico",
      C: "La ferritina sérica marcadamente elevada es un hallazgo inespecífico sin ninguna utilidad en la evaluación de fiebre de origen desconocido con manifestaciones sistémicas",
      D: "El diagnóstico de enfermedad de Still del adulto se establece mediante un estudio serológico específico y definitivo, sin ser un diagnóstico de exclusión",
      E: "El exantema en la enfermedad de Still del adulto es característicamente persistente y fijo, sin relación temporal con los episodios febriles",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El cuadro de fiebre alta en picos diarios, exantema evanescente color salmón, artralgias/artritis, y ferritina marcadamente elevada, tras descartar causas infecciosas y oncológicas, es característico de la enfermedad de Still del adulto. El exantema evanescente color salmón es una manifestación distintiva que característicamente aparece coincidiendo temporalmente con los picos febriles y luego desaparece, siendo un hallazgo clínico de apoyo importante para el diagnóstico.",
    justificacionDistractores: {
      B: "El patrón de fiebre en picos diarios ('quotidian fever', con picos característicamente una o dos veces al día) es precisamente un elemento clínico relevante y característico que apoya el diagnóstico de enfermedad de Still del adulto dentro del contexto clínico apropiado.",
      C: "La ferritina sérica marcadamente elevada (a menudo en niveles muy altos) es un hallazgo de laboratorio característico y de utilidad diagnóstica en la enfermedad de Still del adulto, siendo parte de los criterios diagnósticos utilizados para esta condición.",
      D: "La enfermedad de Still del adulto es fundamentalmente un diagnóstico clínico de exclusión, requiriendo descartar razonablemente causas infecciosas, neoplásicas, y otras enfermedades autoinmunes antes de establecer el diagnóstico; no existe una única prueba serológica definitiva y específica para confirmarlo.",
      E: "Es precisamente lo contrario: el exantema de la enfermedad de Still del adulto es característicamente evanescente (transitorio) y tiene una relación temporal distintiva con los episodios febriles, apareciendo con la fiebre y desapareciendo cuando esta cede, no siendo persistente ni fijo.",
    },
    pearls: [
      "Los criterios de Yamaguchi son los criterios de clasificación más utilizados para la enfermedad de Still del adulto, combinando criterios mayores (fiebre, artralgia, exantema típico, leucocitosis) y menores, tras excluir razonablemente otras causas.",
    ],
    referencias: [
      { guia: "Adult-Onset Still's Disease: Advances in Understanding of Pathogenesis and Treatment", anio: 2018, organizacion: "Best Practice & Research Clinical Rheumatology" },
    ],
  },
  {
    id: "AUTO-0009",
    especialidad: "Enfermedades autoinmunes",
    tema: "Poliarteritis nodosa",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente presenta pérdida de peso, mialgias, mononeuritis múltiple (afectación asimétrica de nervios periféricos individuales), hipertensión de reciente inicio, y livedo reticularis. Los ANCA son negativos. ¿Cuál es el diagnóstico más probable, y qué tipo de vasos afecta característicamente esta entidad?",
    opciones: {
      A: "Poliarteritis nodosa; es una vasculitis que afecta característicamente arterias de mediano calibre, típicamente ANCA-negativa, con afectación multisistémica que puede incluir el sistema nervioso periférico (mononeuritis múltiple), la piel (livedo reticularis), el riñón (causando hipertensión por afectación vascular renal), y otros órganos",
      B: "La poliarteritis nodosa afecta característicamente solo los vasos de pequeño calibre, como los capilares",
      C: "La mononeuritis múltiple no tiene ninguna asociación reconocida con vasculitis sistémicas",
      D: "La positividad de ANCA es un requisito diagnóstico obligatorio para establecer el diagnóstico de poliarteritis nodosa",
      E: "La poliarteritis nodosa nunca causa afectación renal ni hipertensión arterial",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El cuadro de síntomas constitucionales, mononeuritis múltiple, hipertensión de reciente inicio (por afectación vascular renal), y livedo reticularis, con ANCA negativo, es característico de la poliarteritis nodosa, una vasculitis que afecta característicamente arterias de mediano calibre (a diferencia de las vasculitis asociadas a ANCA, que típicamente afectan vasos de pequeño calibre). Esta enfermedad puede tener afectación multisistémica, incluyendo el sistema nervioso periférico, la piel, los riñones (causando hipertensión por compromiso vascular, no glomerular como en otras vasculitis), y otros órganos.",
    justificacionDistractores: {
      B: "La poliarteritis nodosa afecta característicamente vasos de mediano calibre, no predominantemente capilares de pequeño calibre; esta es una diferencia importante frente a otras vasculitis como las asociadas a ANCA, que sí afectan predominantemente vasos pequeños.",
      C: "La mononeuritis múltiple es precisamente una manifestación característica y reconocida de las vasculitis sistémicas, incluyendo la poliarteritis nodosa, reflejando el compromiso isquémico de nervios periféricos individuales por la vasculitis de los vasa nervorum.",
      D: "La poliarteritis nodosa es característicamente ANCA-negativa en la gran mayoría de los casos, a diferencia de las vasculitis asociadas a ANCA (granulomatosis con poliangeítis, poliangeítis microscópica); la negatividad de ANCA no descarta el diagnóstico, siendo de hecho lo esperado.",
      E: "La poliarteritis nodosa sí puede causar afectación renal (por compromiso de las arterias renales de mediano calibre, causando isquemia e hipertensión, a diferencia del patrón glomerular de otras vasculitis) e hipertensión arterial de reciente inicio, como se describe en este caso.",
    },
    pearls: [
      "A diferencia de las vasculitis asociadas a ANCA que frecuentemente causan glomerulonefritis, la poliarteritis nodosa característicamente causa hipertensión por afectación de las arterias renales de mediano calibre (isquemia renal), con menor tendencia a la glomerulonefritis franca.",
    ],
    referencias: [
      { guia: "2022 American College of Rheumatology/European Alliance of Associations for Rheumatology Classification Criteria for Polyarteritis Nodosa", anio: 2022, organizacion: "ACR/EULAR" },
    ],
  },
  {
    id: "AUTO-0010",
    especialidad: "Enfermedades autoinmunes",
    tema: "Granulomatosis eosinofílica con poliangeítis",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con antecedente de asma de difícil control y rinosinusitis crónica desarrolla eosinofilia periférica marcada, mononeuritis múltiple, e infiltrados pulmonares migratorios. ¿Cuál es el diagnóstico más probable, y cómo se relaciona con el antecedente de asma?",
    opciones: {
      A: "Granulomatosis eosinofílica con poliangeítis (antes síndrome de Churg-Strauss); el asma de difícil control y la rinosinusitis crónica son manifestaciones características que frecuentemente preceden por años al desarrollo de la fase vasculítica sistémica de esta enfermedad",
      B: "El asma de difícil control no tiene ninguna relación reconocida con esta forma de vasculitis",
      C: "La eosinofilia periférica marcada es un hallazgo que descarta por completo cualquier vasculitis sistémica asociada",
      D: "Esta condición nunca se asocia a positividad de ANCA en ningún subgrupo de pacientes",
      E: "Los infiltrados pulmonares migratorios no tienen ninguna relevancia diagnóstica en esta condición",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La granulomatosis eosinofílica con poliangeítis (anteriormente conocida como síndrome de Churg-Strauss) es una vasculitis asociada a eosinofilia que característicamente se desarrolla en pacientes con antecedente de asma de difícil control y rinosinusitis crónica (frecuentemente con poliposis nasal), manifestaciones que suelen preceder por años al desarrollo de la fase vasculítica sistémica de la enfermedad, que puede incluir mononeuritis múltiple, infiltrados pulmonares migratorios, y afectación de otros órganos.",
    justificacionDistractores: {
      B: "El asma de difícil control (frecuentemente de inicio en la edad adulta) es precisamente una manifestación característica y frecuentemente precursora de la granulomatosis eosinofílica con poliangeítis, con una relación temporal y fisiopatológica reconocida.",
      C: "La eosinofilia periférica marcada es precisamente un hallazgo característico y de apoyo diagnóstico para esta vasculitis específica, no la descarta; de hecho, es uno de los elementos distintivos que la diferencia de otras vasculitis asociadas a ANCA.",
      D: "Un subgrupo significativo (aunque no todos) de pacientes con granulomatosis eosinofílica con poliangeítis presenta positividad de ANCA (particularmente p-ANCA/anti-mieloperoxidasa), aunque una proporción de pacientes puede ser ANCA-negativa, con posibles diferencias fenotípicas entre ambos subgrupos.",
      E: "Los infiltrados pulmonares migratorios son una manifestación reconocida y relevante de esta condición, reflejando la afectación pulmonar eosinofílica característica de la enfermedad.",
    },
    pearls: [
      "La enfermedad típicamente evoluciona en fases: una fase prodrómica alérgica (asma, rinosinusitis), seguida de una fase de eosinofilia tisular/periférica, y finalmente la fase vasculítica sistémica, aunque no todos los pacientes siguen este curso de forma estrictamente secuencial.",
    ],
    referencias: [
      { guia: "2022 American College of Rheumatology/European Alliance of Associations for Rheumatology Classification Criteria for Eosinophilic Granulomatosis with Polyangiitis", anio: 2022, organizacion: "ACR/EULAR" },
    ],
  },
  {
    id: "AUTO-0011",
    especialidad: "Enfermedades autoinmunes",
    tema: "Crioglobulinemia",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con infección crónica por hepatitis C conocida presenta púrpura palpable en miembros inferiores, artralgias, y neuropatía periférica. Se documenta la presencia de crioglobulinas en suero. ¿Cuál es la asociación más relevante entre la infección subyacente y este cuadro clínico?",
    opciones: {
      A: "La infección crónica por hepatitis C es la causa más frecuentemente asociada a la crioglobulinemia mixta, que puede manifestarse con vasculitis de pequeños vasos (púrpura palpable), artralgias, y neuropatía periférica, como en este caso",
      B: "La hepatitis C no tiene ninguna relación reconocida con el desarrollo de crioglobulinemia",
      C: "La púrpura palpable en este contexto siempre indica una causa medicamentosa, sin relación con la infección viral subyacente",
      D: "El tratamiento de la crioglobulinemia asociada a hepatitis C no incluye ningún abordaje dirigido a la infección viral subyacente",
      E: "La crioglobulinemia es una condición exclusivamente idiopática, sin ninguna causa infecciosa identificable reconocida",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La infección crónica por hepatitis C es la causa más frecuentemente asociada a la crioglobulinemia mixta (particularmente tipo II), que puede manifestarse clínicamente con vasculitis de pequeños vasos (causando púrpura palpable), artralgias, neuropatía periférica, y en casos más severos, afectación renal (glomerulonefritis membranoproliferativa). El reconocimiento de esta asociación es clínicamente relevante porque el tratamiento de la infección viral subyacente (con antivirales de acción directa) frecuentemente conduce a la mejoría o resolución de las manifestaciones de la crioglobulinemia asociada.",
    justificacionDistractores: {
      B: "La hepatitis C tiene una asociación causal bien reconocida y clínicamente relevante con el desarrollo de crioglobulinemia mixta, siendo la causa infecciosa más frecuentemente identificada de esta condición.",
      C: "Aunque las causas medicamentosas pueden causar púrpura palpable en otros contextos, en este caso específico con crioglobulinas documentadas y antecedente de hepatitis C crónica, la relación con la infección viral subyacente es la explicación más relevante y probable.",
      D: "El tratamiento antiviral dirigido a la hepatitis C subyacente (con antivirales de acción directa) es precisamente un componente importante y frecuentemente efectivo del manejo de la crioglobulinemia asociada a esta infección, pudiendo llevar a la resolución de las manifestaciones clínicas.",
      E: "La crioglobulinemia puede tener múltiples causas identificables, siendo las infecciones (particularmente la hepatitis C), las enfermedades autoinmunes, y las neoplasias hematológicas linfoproliferativas causas reconocidas, no siendo exclusivamente una condición idiopática.",
    },
    pearls: [
      "El tratamiento efectivo de la hepatitis C subyacente con antivirales de acción directa ha cambiado significativamente el manejo de la crioglobulinemia asociada a esta infección, frecuentemente llevando a la mejoría de las manifestaciones clínicas sin necesidad de inmunosupresión adicional en muchos casos.",
    ],
    referencias: [
      { guia: "AASLD-IDSA Recommendations for Testing, Managing, and Treating Hepatitis C Virus Infection", anio: 2023, organizacion: "AASLD/IDSA" },
    ],
  },
];

MedIntBankLoader.registrarLote(PREGUNTAS_ENFERMEDADES_AUTOINMUNES);
