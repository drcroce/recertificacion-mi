/**
 * data/questions/reumatologia.js
 * Referencias: ACR 2020 (gota), EULAR 2022 (artritis reumatoide),
 * ACR/Vasculitis Foundation 2021 (arteritis de células gigantes).
 */

const PREGUNTAS_REUMATOLOGIA = [
  {
    id: "REUMA-0001",
    especialidad: "Reumatología",
    tema: "Gota",
    nivel: "Básico",
    tipo: "Tratamiento",
    enunciado:
      "Paciente con crisis aguda de gota en primera articulación metatarsofalángica, sin insuficiencia renal ni contraindicaciones. ¿Cuál es el tratamiento de primera línea para el ataque agudo, y cuándo debe iniciarse el tratamiento hipouricemiante crónico?",
    opciones: {
      A: "AINE, colchicina o corticoide (oral o intraarticular) para el ataque agudo; el tratamiento hipouricemiante crónico (por ejemplo, alopurinol) puede iniciarse durante el ataque agudo una vez iniciado el tratamiento antiinflamatorio, en lugar de esperar obligatoriamente a que resuelva por completo",
      B: "Alopurinol como único tratamiento del ataque agudo, sin necesidad de antiinflamatorios",
      C: "Antibióticos empíricos como tratamiento principal del ataque agudo",
      D: "El ataque agudo de gota no requiere ningún tratamiento farmacológico, solo reposo",
      E: "Iniciar hipouricemiante únicamente después de un año completo sin síntomas",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El tratamiento del ataque agudo de gota incluye AINE, colchicina, o corticoides (orales o intraarticulares), eligiendo según comorbilidades y contraindicaciones. Las guías actuales apoyan iniciar el tratamiento hipouricemiante (como alopurinol) tempranamente, incluso durante el ataque agudo una vez que el tratamiento antiinflamatorio ya está en marcha, en lugar de la práctica antigua de esperar semanas tras la resolución completa.",
    justificacionDistractores: {
      B: "El alopurinol es un hipouricemiante que actúa reduciendo la producción de ácido úrico a largo plazo; no tiene efecto antiinflamatorio agudo y no es el tratamiento del ataque agudo en sí mismo.",
      C: "La gota es un proceso inflamatorio por depósito de cristales de urato, no una infección bacteriana; los antibióticos no tienen ningún rol en su tratamiento (salvo que se sospeche artritis séptica concomitante, un diagnóstico diferencial distinto).",
      D: "El ataque agudo de gota es intensamente doloroso e inflamatorio, y sí requiere tratamiento farmacológico activo (antiinflamatorio) para controlar el episodio.",
      E: "La práctica de esperar un año o incluso varias semanas tras la resolución del ataque para iniciar hipouricemiante ha sido revisada; las guías actuales apoyan un inicio más temprano, incluso durante el ataque agudo, siempre que el tratamiento antiinflamatorio ya esté cubriendo el episodio.",
    },
    pearls: [
      "Un error histórico común era esperar a que el ataque agudo resolviera completamente antes de iniciar hipouricemiante; la evidencia actual muestra que iniciarlo tempranamente (con cobertura antiinflamatoria adecuada) es seguro y mejora la adherencia a largo plazo.",
    ],
    referencias: [
      { guia: "American College of Rheumatology Guideline for the Management of Gout", anio: 2020, organizacion: "ACR" },
    ],
  },
  {
    id: "REUMA-0002",
    especialidad: "Reumatología",
    tema: "Artritis reumatoide",
    nivel: "Intermedio",
    tipo: "Tratamiento",
    enunciado:
      "Paciente con artritis reumatoide de reciente diagnóstico, con actividad de enfermedad moderada. ¿Cuál es el enfoque terapéutico recomendado según la estrategia 'treat-to-target' (tratar hasta el objetivo)?",
    opciones: {
      A: "Iniciar un fármaco antirreumático modificador de la enfermedad convencional (FAME, como metotrexato) tan pronto como se establece el diagnóstico, con ajustes frecuentes de tratamiento guiados por mediciones objetivas de actividad de la enfermedad hasta alcanzar remisión o baja actividad",
      B: "Iniciar tratamiento únicamente con AINE de forma indefinida, sin FAME",
      C: "Esperar a que la enfermedad progrese a daño articular estructural visible en radiografía antes de iniciar FAME",
      D: "Iniciar terapia biológica como primera línea en todos los pacientes, sin probar FAME convencional primero",
      E: "El tratamiento no requiere ajustes ni monitorización objetiva una vez iniciado",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La estrategia 'treat-to-target' en artritis reumatoide implica iniciar un FAME convencional (típicamente metotrexato) tempranamente tras el diagnóstico, con monitorización regular de la actividad de la enfermedad mediante herramientas objetivas (como el DAS28), ajustando el tratamiento de forma proactiva hasta alcanzar el objetivo de remisión o, si no es alcanzable, baja actividad de la enfermedad. Si el control es insuficiente tras 3-6 meses de metotrexato optimizado, la recomendación actual es escalar directamente a un FAME biológico o sintético dirigido, sin retrasar ese paso.",
    justificacionDistractores: {
      B: "Los AINE controlan síntomas pero no modifican el curso de la enfermedad ni previenen el daño articular estructural; el tratamiento debe incluir un FAME que sí modifique el curso de la enfermedad.",
      C: "Esperar a que aparezca daño estructural visible en radiografía antes de iniciar FAME retrasa el tratamiento y permite progresión de daño irreversible; el objetivo es iniciar tempranamente para prevenir ese daño, no esperar a que ocurra.",
      D: "La terapia biológica se reserva para cuando el metotrexato optimizado (3-6 meses) no logra controlar adecuadamente la enfermedad, no como primera línea universal antes de probarlo.",
      E: "La estrategia treat-to-target se basa precisamente en la monitorización regular y el ajuste activo del tratamiento según mediciones objetivas de actividad, no en un tratamiento estático sin reevaluación.",
    },
    pearls: [
      "La 'ventana de oportunidad' en artritis reumatoide se refiere al período temprano de la enfermedad donde el tratamiento agresivo tiene mayor probabilidad de prevenir daño articular irreversible.",
      "La actualización EULAR 2025 simplificó las recomendaciones previas: ya no estratifica la elección del segundo fármaco según factores de mal pronóstico (autoanticuerpos, alta actividad); ante fallo de metotrexato, la recomendación general es escalar a biológico o sintético dirigido.",
    ],
    referencias: [
      { guia: "EULAR recommendations for the management of rheumatoid arthritis with synthetic and biological disease-modifying antirheumatic drugs: 2025 update", anio: 2025, organizacion: "EULAR" },
    ],
  },
  {
    id: "REUMA-0003",
    especialidad: "Reumatología",
    tema: "Arteritis de células gigantes",
    nivel: "Avanzado",
    tipo: "Urgencias",
    enunciado:
      "Mujer de 72 años con cefalea temporal de inicio reciente, claudicación mandibular, y pérdida visual transitoria en un ojo. VSG marcadamente elevada. ¿Cuál es la conducta más apropiada respecto al tratamiento, en relación con la confirmación diagnóstica por biopsia de arteria temporal?",
    opciones: {
      A: "Esperar el resultado de la biopsia de arteria temporal antes de iniciar corticoides, para evitar tratamiento innecesario",
      B: "Iniciar corticoides sistémicos en dosis alta de inmediato, sin esperar el resultado de la biopsia de arteria temporal, dado el riesgo inminente de pérdida visual permanente",
      C: "No se requiere ningún tratamiento hasta confirmar el diagnóstico con imagen vascular avanzada",
      D: "Iniciar antibióticos empíricos mientras se programa la biopsia",
      E: "La biopsia de arteria temporal debe realizarse antes de cualquier otra consideración, incluso si retrasa el tratamiento varias semanas",
    },
    respuestaCorrecta: "B",
    explicacion:
      "Ante la sospecha clínica alta de arteritis de células gigantes (cefalea temporal, claudicación mandibular, síntomas visuales, VSG elevada), especialmente con síntomas visuales que indican riesgo inminente de pérdida visual permanente, se debe iniciar tratamiento con corticoides sistémicos en dosis alta de inmediato, sin esperar la confirmación por biopsia de arteria temporal, la cual puede realizarse posteriormente (permanece positiva incluso después de iniciado el tratamiento por un período razonable) sin comprometer significativamente su sensibilidad diagnóstica.",
    justificacionDistractores: {
      A: "Esperar el resultado de la biopsia antes de tratar expone al paciente a un riesgo real e inminente de pérdida visual permanente irreversible; el tratamiento no debe retrasarse por la confirmación histológica.",
      C: "No se requiere imagen vascular avanzada antes de iniciar tratamiento urgente; la decisión de tratar se basa en la sospecha clínica alta y los hallazgos de laboratorio (VSG/PCR elevadas), no en estudios de imagen especializados que tomarían tiempo adicional.",
      D: "No hay elementos que sugieran una infección como causa del cuadro; los antibióticos no tienen ningún rol en el tratamiento de la arteritis de células gigantes.",
      E: "Retrasar el tratamiento por semanas para completar la biopsia antes de cualquier intervención expone al paciente a un riesgo inaceptable de pérdida visual permanente; la biopsia puede realizarse tras iniciar el tratamiento urgente.",
    },
    pearls: [
      "La arteritis de células gigantes con síntomas visuales es una urgencia reumatológica: el tratamiento con corticoides en dosis alta debe iniciarse de inmediato ante la sospecha clínica, sin esperar la confirmación histológica, para prevenir la ceguera irreversible.",
    ],
    referencias: [
      { guia: "American College of Rheumatology/Vasculitis Foundation Guideline for the Management of Giant Cell Arteritis and Takayasu Arteritis", anio: 2021, organizacion: "ACR/Vasculitis Foundation" },
    ],
  },
  {
    id: "REUMA-0004",
    especialidad: "Reumatología",
    tema: "Espondiloartritis axial",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente joven con dolor lumbar crónico (>3 meses) de características inflamatorias (mejora con el ejercicio, empeora con el reposo, rigidez matutina prolongada), de inicio antes de los 45 años. ¿Qué hallazgo de imagen es característico para apoyar el diagnóstico de espondiloartritis axial, y qué marcador genético se asocia frecuentemente?",
    opciones: {
      A: "Sacroileítis en resonancia magnética o radiografía; el antígeno HLA-B27 está presente en la mayoría de los pacientes con espondiloartritis axial, aunque su ausencia no descarta el diagnóstico ni su presencia aislada lo confirma sin el cuadro clínico compatible",
      B: "La sacroileítis no tiene ninguna relevancia diagnóstica en la espondiloartritis axial",
      C: "El HLA-B27 positivo por sí solo, sin ningún hallazgo clínico ni de imagen, es diagnóstico definitivo de espondiloartritis axial",
      D: "El dolor lumbar mecánico (que empeora con el ejercicio y mejora con el reposo) es el patrón característico de la espondiloartritis axial",
      E: "La resonancia magnética no aporta ninguna ventaja sobre la radiografía simple para la detección temprana de sacroileítis",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La sacroileítis, detectable por resonancia magnética (más sensible para cambios inflamatorios tempranos) o radiografía (que detecta cambios estructurales más establecidos), es un hallazgo característico que apoya el diagnóstico de espondiloartritis axial en el contexto de dolor lumbar inflamatorio crónico de inicio temprano. El HLA-B27 está presente en la mayoría de los pacientes con esta condición, aunque no es ni necesario ni suficiente por sí solo para el diagnóstico, que se basa en la combinación de criterios clínicos, de imagen, y en ocasiones de laboratorio (criterios ASAS).",
    justificacionDistractores: {
      B: "La sacroileítis es precisamente uno de los hallazgos centrales y más característicos para apoyar el diagnóstico de espondiloartritis axial, con relevancia diagnóstica fundamental en los criterios actuales.",
      C: "El HLA-B27 positivo aislado, sin el cuadro clínico compatible, no es diagnóstico por sí solo; de hecho, un porcentaje relevante de la población general sin espondiloartritis puede ser HLA-B27 positivo, por lo que se requiere la correlación clínica.",
      D: "Es precisamente lo contrario: el dolor lumbar inflamatorio característico de la espondiloartritis axial mejora con el ejercicio y empeora con el reposo, a diferencia del dolor lumbar mecánico simple, que sigue el patrón opuesto.",
      E: "La resonancia magnética sí ofrece una ventaja significativa sobre la radiografía simple para detectar cambios inflamatorios tempranos (edema óseo) antes de que se desarrollen los cambios estructurales crónicos visibles en radiografía, siendo particularmente útil para el diagnóstico temprano.",
    },
    pearls: [
      "Los criterios de clasificación ASAS para espondiloartritis axial permiten dos vías de entrada: sacroileítis por imagen más al menos una característica de espondiloartritis, o HLA-B27 positivo más al menos dos características adicionales de espondiloartritis, reflejando la naturaleza combinada del diagnóstico.",
    ],
    referencias: [
      { guia: "Assessment of Spondyloarthritis International Society (ASAS) Classification Criteria for Axial Spondyloarthritis", anio: 2009, organizacion: "ASAS" },
    ],
  },
  {
    id: "REUMA-0005",
    especialidad: "Reumatología",
    tema: "Artritis psoriásica",
    nivel: "Intermedio",
    tipo: "Tratamiento",
    enunciado:
      "Paciente con psoriasis cutánea conocida desarrolla dolor e inflamación articular, incluyendo dactilitis (dedo 'en salchicha') y entesitis. ¿Cuál es el enfoque terapéutico actualizado según la guía EULAR 2023 para artritis psoriásica?",
    opciones: {
      A: "El tratamiento se individualiza según el fenotipo predominante de la enfermedad (articular periférico, axial, entesitis, dactilitis, o afectación cutánea prominente), con FAME convencionales como el metotrexato frecuentemente usados en enfermedad articular periférica, y consideración de terapias biológicas o dirigidas según la respuesta y las manifestaciones específicas",
      B: "El tratamiento de la artritis psoriásica es idéntico en todos los pacientes, sin considerar el fenotipo clínico predominante",
      C: "La dactilitis y la entesitis no tienen ninguna relevancia para la elección del tratamiento en artritis psoriásica",
      D: "Los FAME convencionales como el metotrexato no tienen ningún rol en el tratamiento de la artritis psoriásica",
      E: "El tratamiento de la afectación cutánea psoriásica y de la artritis psoriásica se maneja siempre de forma completamente independiente, sin ninguna consideración conjunta",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La actualización EULAR 2023 para artritis psoriásica enfatiza un enfoque de tratamiento individualizado según el fenotipo predominante de la enfermedad (articular periférico, axial, entesitis, dactilitis, o afectación cutánea prominente), con los FAME convencionales (como el metotrexato) frecuentemente utilizados como tratamiento inicial en la enfermedad articular periférica, y consideración de terapias biológicas o moléculas pequeñas dirigidas según la respuesta al tratamiento inicial y las manifestaciones clínicas específicas presentes en cada paciente.",
    justificacionDistractores: {
      B: "El enfoque actualizado enfatiza precisamente la individualización según el fenotipo clínico predominante, no un tratamiento único idéntico para todos los pacientes independientemente de sus manifestaciones específicas.",
      C: "La dactilitis y la entesitis son manifestaciones clínicas relevantes que influyen en la elección del tratamiento, ya que algunas terapias tienen mejor evidencia de eficacia específica para estas manifestaciones que otras.",
      D: "Los FAME convencionales, particularmente el metotrexato, siguen teniendo un rol relevante en el tratamiento de la artritis psoriásica, especialmente en la enfermedad articular periférica, como tratamiento inicial en muchos casos.",
      E: "El manejo de la artritis psoriásica considera la afectación cutánea concomitante como parte de la evaluación integral del paciente, ya que algunas terapias (particularmente ciertos biológicos) pueden ofrecer beneficio simultáneo tanto para las manifestaciones articulares como cutáneas.",
    },
    pearls: [
      "La dactilitis ('dedo en salchicha', inflamación difusa de todo un dedo) y la entesitis (inflamación en la inserción de tendones/ligamentos al hueso) son manifestaciones características que ayudan a diferenciar la artritis psoriásica de otras artritis inflamatorias como la artritis reumatoide.",
    ],
    referencias: [
      { guia: "EULAR Recommendations for the Management of Psoriatic Arthritis with Pharmacological Therapies: 2023 Update", anio: 2024, organizacion: "EULAR" },
    ],
  },
  {
    id: "REUMA-0006",
    especialidad: "Reumatología",
    tema: "Polimialgia reumática",
    nivel: "Básico",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente mayor de 50 años presenta dolor y rigidez matutina prolongada en cinturas escapular y pélvica de forma simétrica, sin debilidad muscular franca, con VSG y PCR marcadamente elevadas. ¿Cuál es el diagnóstico más probable, y qué condición asociada debe investigarse activamente por su relación reconocida?",
    opciones: {
      A: "Polimialgia reumática; debe investigarse activamente la coexistencia de arteritis de células gigantes mediante interrogatorio dirigido de síntomas craneales (cefalea temporal, claudicación mandibular, alteraciones visuales), dada la asociación reconocida entre ambas entidades",
      B: "Polimiositis, que se caracteriza principalmente por debilidad muscular objetivable con elevación marcada de enzimas musculares, un patrón distinto al descrito en este caso",
      C: "La polimialgia reumática no tiene ninguna asociación reconocida con otras enfermedades reumatológicas",
      D: "El diagnóstico de polimialgia reumática se basa exclusivamente en el nivel de VSG, sin considerar el cuadro clínico",
      E: "Los corticoides están contraindicados en el tratamiento de la polimialgia reumática",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El cuadro de dolor y rigidez matutina prolongada en cinturas escapular y pélvica, de forma simétrica, en un paciente mayor de 50 años, con elevación marcada de reactantes de fase aguda (VSG, PCR), es característico de polimialgia reumática. Dada la asociación reconocida entre esta entidad y la arteritis de células gigantes (que pueden coexistir en el mismo paciente), debe investigarse activamente mediante interrogatorio dirigido sobre síntomas craneales sugestivos de arteritis de células gigantes, dado el riesgo de pérdida visual asociado a esta última si no se reconoce y trata oportunamente.",
    justificacionDistractores: {
      B: "La polimiositis se caracteriza por debilidad muscular objetivable (no solo dolor) con elevación significativa de enzimas musculares (como la creatina quinasa), un patrón clínico y de laboratorio distinto al descrito en este caso, donde predomina el dolor y la rigidez sin debilidad franca.",
      C: "La polimialgia reumática tiene una asociación bien reconocida y clínicamente relevante con la arteritis de células gigantes, coexistiendo en un porcentaje significativo de pacientes, lo que amerita investigación activa de síntomas craneales.",
      D: "Aunque la VSG elevada apoya el diagnóstico, este se basa en la combinación del cuadro clínico característico (dolor y rigidez en cinturas, en el grupo etario apropiado) junto con los reactantes de fase aguda elevados, no exclusivamente en un valor aislado de laboratorio.",
      E: "Los corticoides en dosis bajas-moderadas son precisamente el tratamiento de primera línea y altamente efectivo para la polimialgia reumática, con respuesta clínica característicamente rápida y dramática, lejos de estar contraindicados.",
    },
    pearls: [
      "La respuesta rápida y marcada a dosis bajas de corticoides (generalmente en días) es tan característica de la polimialgia reumática que su ausencia debe hacer reconsiderar el diagnóstico.",
    ],
    referencias: [
      { guia: "2015 Recommendations for the Management of Polymyalgia Rheumatica: A European League Against Rheumatism/American College of Rheumatology Collaborative Initiative", anio: 2015, organizacion: "EULAR/ACR" },
    ],
  },
  {
    id: "REUMA-0007",
    especialidad: "Reumatología",
    tema: "Síndrome de Sjögren",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente presenta sequedad ocular y bucal crónica (xeroftalmia y xerostomía), junto con anticuerpos anti-Ro/SSA positivos. ¿Cuál es el diagnóstico más probable, y qué complicación hematológica a largo plazo debe vigilarse dado el riesgo aumentado en esta enfermedad?",
    opciones: {
      A: "Síndrome de Sjögren; debe vigilarse el riesgo aumentado de linfoma no Hodgkin (particularmente linfoma de células B, como el linfoma MALT), una complicación reconocida a largo plazo de esta enfermedad autoinmune",
      B: "La sequedad ocular y bucal en este contexto no tiene relación con ninguna enfermedad autoinmune sistémica",
      C: "El síndrome de Sjögren no se asocia a ningún riesgo aumentado de neoplasias hematológicas",
      D: "Los anticuerpos anti-Ro/SSA son específicos y exclusivos del síndrome de Sjögren, sin presentarse en ninguna otra enfermedad autoinmune",
      E: "El diagnóstico de síndrome de Sjögren descarta por completo la posibilidad de afectación de otros órganos más allá de las glándulas exocrinas",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El cuadro de sequedad ocular y bucal crónica (síndrome sicca) junto con anticuerpos anti-Ro/SSA positivos es característico del síndrome de Sjögren, una enfermedad autoinmune que afecta predominantemente las glándulas exocrinas. Los pacientes con esta enfermedad tienen un riesgo aumentado (comparado con la población general) de desarrollar linfoma no Hodgkin, particularmente linfoma de células B como el linfoma MALT, por lo que debe mantenerse vigilancia clínica activa ante la aparición de adenopatías persistentes, aumento de tamaño de glándulas salivales, u otros signos sugestivos.",
    justificacionDistractores: {
      B: "El síndrome sicca (sequedad ocular y bucal) en combinación con anticuerpos anti-Ro/SSA positivos es precisamente el patrón característico que orienta hacia una enfermedad autoinmune sistémica específica, el síndrome de Sjögren.",
      C: "El síndrome de Sjögren tiene una asociación bien reconocida y clínicamente relevante con un riesgo aumentado de linfoma no Hodgkin a largo plazo, siendo una de las complicaciones más importantes a vigilar en el seguimiento de estos pacientes.",
      D: "Los anticuerpos anti-Ro/SSA, aunque frecuentemente asociados al síndrome de Sjögren, también pueden presentarse en otras enfermedades autoinmunes, como el lupus eritematoso sistémico, por lo que no son exclusivos de una sola entidad.",
      E: "El síndrome de Sjögren puede tener manifestaciones extraglandulares sistémicas (afectación pulmonar, renal, neurológica, entre otras), no se limita exclusivamente a las glándulas exocrinas en todos los casos.",
    },
    pearls: [
      "La biopsia de glándula salival menor (labial) puede ser útil para confirmar el diagnóstico de síndrome de Sjögren cuando hay incertidumbre diagnóstica, mostrando característicamente infiltración linfocítica focal.",
    ],
    referencias: [
      { guia: "2016 American College of Rheumatology/European League Against Rheumatism Classification Criteria for Primary Sjögren's Syndrome", anio: 2017, organizacion: "ACR/EULAR" },
    ],
  },
  {
    id: "REUMA-0008",
    especialidad: "Reumatología",
    tema: "Esclerosis sistémica",
    nivel: "Avanzado",
    tipo: "Urgencias",
    enunciado:
      "Paciente con esclerosis sistémica difusa conocida presenta hipertensión arterial de inicio súbito y deterioro agudo de la función renal. ¿Cuál es la complicación que debe sospecharse con máxima urgencia, y cuál es el tratamiento de elección?",
    opciones: {
      A: "Crisis renal esclerodérmica; el tratamiento de elección es un inhibidor de la enzima convertidora de angiotensina (IECA), iniciado de inmediato ante la sospecha clínica, ya que ha demostrado mejorar significativamente el pronóstico de esta complicación potencialmente fatal",
      B: "La hipertensión y el deterioro renal en este contexto no tienen ninguna relación reconocida con la esclerosis sistémica subyacente",
      C: "Los IECA están contraindicados en la crisis renal esclerodérmica y deben evitarse en todos los casos",
      D: "La crisis renal esclerodérmica se maneja exclusivamente con diálisis, sin ningún rol para el tratamiento farmacológico antihipertensivo específico",
      E: "El deterioro renal agudo en la esclerosis sistémica siempre se debe a una causa no relacionada con la enfermedad de base y no requiere consideración de la crisis renal esclerodérmica",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La combinación de hipertensión arterial de inicio súbito y deterioro agudo de la función renal en un paciente con esclerosis sistémica (particularmente la forma difusa) es característica de la crisis renal esclerodérmica, una complicación grave y potencialmente fatal. El tratamiento de elección son los inhibidores de la enzima convertidora de angiotensina, que deben iniciarse de inmediato ante la sospecha clínica (sin esperar confirmación diagnóstica completa), ya que han demostrado mejorar dramáticamente el pronóstico de esta complicación desde su introducción como tratamiento estándar.",
    justificacionDistractores: {
      B: "La crisis renal esclerodérmica es una complicación directamente relacionada con la esclerosis sistémica subyacente, particularmente en la forma difusa de la enfermedad, con una asociación fisiopatológica bien establecida.",
      C: "Los IECA no están contraindicados; son precisamente el tratamiento de elección y han transformado el pronóstico de la crisis renal esclerodérmica desde una condición casi universalmente fatal a una con mejor pronóstico cuando se tratan oportunamente.",
      D: "El tratamiento farmacológico con IECA es el pilar central del manejo de la crisis renal esclerodérmica; la diálisis puede ser necesaria como medida de soporte en casos de falla renal severa, pero no reemplaza al tratamiento antihipertensivo específico con IECA.",
      E: "En un paciente con esclerosis sistémica que desarrolla este cuadro clínico característico, la crisis renal esclerodérmica debe considerarse activamente como diagnóstico probable, no descartarse de entrada sin evaluación apropiada.",
    },
    pearls: [
      "A diferencia de la mayoría de los contextos de lesión renal aguda donde los IECA se evitan o suspenden, en la crisis renal esclerodérmica específicamente se inician de forma urgente, siendo una notable excepción a la práctica general.",
    ],
    referencias: [
      { guia: "EULAR Recommendations for the Treatment of Systemic Sclerosis: 2023 Update", anio: 2024, organizacion: "EULAR" },
    ],
  },
  {
    id: "REUMA-0009",
    especialidad: "Reumatología",
    tema: "Fibromialgia",
    nivel: "Básico",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente presenta dolor musculoesquelético generalizado y crónico (más de 3 meses), fatiga, alteración del sueño, y dificultades cognitivas ('niebla mental'), sin hallazgos anormales en el examen físico articular ni elevación de reactantes de fase aguda. ¿Cuál es el diagnóstico más probable, y qué caracteriza el abordaje diagnóstico actual de esta condición?",
    opciones: {
      A: "Fibromialgia; el diagnóstico actual se basa en criterios clínicos (dolor generalizado, síntomas asociados como fatiga y alteración cognitiva) más que en la palpación de puntos dolorosos específicos como se hacía en criterios más antiguos, y es en gran medida un diagnóstico de exclusión de otras condiciones que expliquen mejor el cuadro",
      B: "La ausencia de elevación de reactantes de fase aguda descarta cualquier posibilidad de fibromialgia como diagnóstico",
      C: "El diagnóstico de fibromialgia requiere obligatoriamente la presencia de al menos 11 de 18 puntos dolorosos específicos en la exploración física según los criterios actuales vigentes",
      D: "La fibromialgia se diagnostica mediante un estudio de laboratorio específico y definitivo",
      E: "Los síntomas cognitivos y la fatiga no tienen ninguna relevancia en la evaluación diagnóstica de la fibromialgia",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El cuadro de dolor musculoesquelético generalizado crónico, junto con síntomas asociados característicos (fatiga, alteración del sueño, dificultades cognitivas), sin hallazgos objetivos de inflamación articular ni elevación de reactantes de fase aguda, es sugestivo de fibromialgia. Los criterios diagnósticos actuales se basan en una evaluación clínica que incluye el índice de dolor generalizado y la escala de severidad de síntomas, sin requerir obligatoriamente la palpación de los 18 puntos dolorosos específicos de los criterios más antiguos (1990), y es en gran medida un diagnóstico que requiere excluir razonablemente otras condiciones que puedan explicar mejor el cuadro clínico.",
    justificacionDistractores: {
      B: "La ausencia de elevación de reactantes de fase aguda es consistente con (no descarta) el diagnóstico de fibromialgia, ya que esta condición no se caracteriza por inflamación sistémica objetivable en los marcadores de laboratorio habituales.",
      C: "Los criterios diagnósticos actuales (a diferencia de los criterios de 1990) ya no requieren obligatoriamente la palpación de un número específico de puntos dolorosos; se basan más en la evaluación clínica integral de los síntomas mediante índices validados.",
      D: "No existe un estudio de laboratorio específico y definitivo para diagnosticar fibromialgia; el diagnóstico es clínico, basado en la historia y la exclusión razonable de otras condiciones.",
      E: "Los síntomas cognitivos y la fatiga son componentes centrales y relevantes de la evaluación diagnóstica de la fibromialgia, formando parte de los criterios de severidad de síntomas utilizados en la evaluación actual.",
    },
    pearls: [
      "El manejo de la fibromialgia es multimodal, combinando frecuentemente ejercicio físico gradual, terapia cognitivo-conductual, y en algunos casos tratamiento farmacológico dirigido a los síntomas (como ciertos antidepresivos o anticonvulsivantes con evidencia específica para el dolor de esta condición).",
    ],
    referencias: [
      { guia: "2016 Revisions to the 2010/2011 Fibromyalgia Diagnostic Criteria", anio: 2016, organizacion: "American College of Rheumatology" },
    ],
  },
  {
    id: "REUMA-0010",
    especialidad: "Reumatología",
    tema: "Arteritis de Takayasu",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado:
      "Mujer joven (menor de 40 años) presenta claudicación de miembros superiores, asimetría marcada de la presión arterial entre ambos brazos, y ausencia de pulso radial en una extremidad. ¿Cuál es el diagnóstico más probable, dado el grupo etario y sexo característicos, y qué estudio de imagen es útil para su evaluación?",
    opciones: {
      A: "Arteritis de Takayasu, una vasculitis de grandes vasos que afecta característicamente a mujeres jóvenes, comprometiendo la aorta y sus ramas principales; la angiografía (por tomografía, resonancia magnética, o angiografía convencional) es útil para evaluar la extensión y el patrón de afectación vascular",
      B: "La arteritis de Takayasu es una enfermedad exclusiva de hombres de edad avanzada, con un patrón epidemiológico opuesto al descrito en este caso",
      C: "Los hallazgos descritos (asimetría de presión arterial, ausencia de pulso) no tienen ninguna relevancia diagnóstica en la evaluación de vasculitis de grandes vasos",
      D: "El diagnóstico de arteritis de Takayasu se basa exclusivamente en hallazgos de laboratorio, sin ningún rol para los estudios de imagen vascular",
      E: "La arteritis de Takayasu y la arteritis de células gigantes son idénticas en su epidemiología, presentación, y grupo etario afectado, sin ninguna diferencia relevante entre ambas",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La arteritis de Takayasu es una vasculitis de grandes vasos que afecta característicamente a mujeres jóvenes (típicamente menores de 40 años), comprometiendo la aorta y sus ramas principales, lo que puede manifestarse con claudicación de extremidades, asimetría de presión arterial, y disminución o ausencia de pulsos periféricos (de ahí el término histórico 'enfermedad sin pulso'). Los estudios de imagen vascular (angiografía por tomografía o resonancia magnética, o angiografía convencional) son fundamentales para evaluar la extensión y el patrón específico de afectación arterial.",
    justificacionDistractores: {
      B: "Es precisamente lo contrario: la arteritis de Takayasu afecta característicamente a mujeres jóvenes (típicamente antes de los 40 años), a diferencia de la arteritis de células gigantes, que afecta predominantemente a personas mayores de 50 años.",
      C: "La asimetría de presión arterial entre extremidades y la ausencia de pulso son hallazgos clínicos clásicos y de alto valor diagnóstico en la evaluación de vasculitis de grandes vasos como la arteritis de Takayasu.",
      D: "Los estudios de imagen vascular tienen un rol central y fundamental en el diagnóstico y la caracterización de la extensión de la arteritis de Takayasu, complementando (no siendo reemplazados por) los hallazgos clínicos y de laboratorio.",
      E: "Aunque ambas son vasculitis de grandes vasos con algunas similitudes histopatológicas, tienen epidemiología claramente distinta: la arteritis de Takayasu afecta predominantemente a mujeres jóvenes, mientras que la arteritis de células gigantes afecta a personas mayores de 50 años, con patrones de afectación vascular también distintos.",
    },
    pearls: [
      "El término histórico 'enfermedad sin pulso' refleja el hallazgo clásico de disminución o ausencia de pulsos periféricos en la arteritis de Takayasu, debido al estrechamiento progresivo de las arterias afectadas por la inflamación crónica de la pared vascular.",
    ],
    referencias: [
      { guia: "EULAR Recommendations for the Use of Imaging in Large Vessel Vasculitis in Clinical Practice: 2023 Update", anio: 2023, organizacion: "EULAR" },
    ],
  },
  {
    id: "REUMA-0011",
    especialidad: "Reumatología",
    tema: "Osteoartritis",
    nivel: "Básico",
    tipo: "Tratamiento",
    enunciado:
      "Paciente de 65 años con dolor de rodilla relacionado con el uso, que mejora con el reposo, sin signos marcados de inflamación sistémica, con hallazgos radiográficos de disminución del espacio articular y osteofitos. ¿Cuál es el diagnóstico más probable, y cuál es el pilar inicial no farmacológico del tratamiento?",
    opciones: {
      A: "Osteoartritis; el pilar inicial no farmacológico incluye ejercicio dirigido a fortalecer la musculatura periarticular, control de peso en pacientes con sobrepeso u obesidad, y educación del paciente sobre la naturaleza de la condición, siendo estas medidas fundamentales independientemente del uso posterior de tratamiento farmacológico",
      B: "El diagnóstico más probable es artritis reumatoide, dado que cualquier dolor articular crónico en un adulto mayor debe atribuirse a esa entidad por defecto",
      C: "El ejercicio está contraindicado en la osteoartritis y debe evitarse completamente para prevenir el empeoramiento del dolor articular",
      D: "El tratamiento de la osteoartritis es exclusivamente quirúrgico desde el momento del diagnóstico, sin ningún rol para medidas no farmacológicas o farmacológicas conservadoras",
      E: "La pérdida de peso no tiene ningún impacto en los síntomas de la osteoartritis de rodilla en pacientes con sobrepeso",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El cuadro de dolor articular relacionado con el uso (que mejora con el reposo, patrón mecánico), sin signos marcados de inflamación sistémica, junto con los hallazgos radiográficos característicos (disminución del espacio articular, osteofitos), es característico de osteoartritis. El pilar inicial no farmacológico del tratamiento incluye ejercicio dirigido a fortalecer la musculatura periarticular (que mejora la estabilidad y reduce la carga sobre la articulación), control de peso en pacientes con sobrepeso u obesidad (reduciendo la carga mecánica), y educación del paciente, siendo estas medidas fundamentales independientemente de si se agrega tratamiento farmacológico posteriormente.",
    justificacionDistractores: {
      B: "El patrón de dolor mecánico (relacionado con el uso, que mejora con el reposo) sin signos de inflamación sistémica marcada, junto con los hallazgos radiográficos descritos, es característico de osteoartritis, no de artritis reumatoide, que típicamente presenta un patrón inflamatorio distinto (rigidez matutina prolongada, mejora con el movimiento, afectación simétrica de pequeñas articulaciones).",
      C: "El ejercicio (particularmente el fortalecimiento muscular y el ejercicio aeróbico de bajo impacto) es precisamente una recomendación central del tratamiento de la osteoartritis, no está contraindicado; de hecho, la inactividad puede empeorar el desacondicionamiento y los síntomas.",
      D: "El tratamiento de la osteoartritis sigue un enfoque escalonado que inicia con medidas no farmacológicas y farmacológicas conservadoras, reservando la cirugía (como el reemplazo articular) para casos avanzados con falla del tratamiento conservador y compromiso funcional significativo.",
      E: "La pérdida de peso en pacientes con sobrepeso u obesidad ha demostrado un impacto significativo en la reducción de síntomas de la osteoartritis de rodilla, al disminuir la carga mecánica sobre la articulación afectada.",
    },
    pearls: [
      "El ejercicio de fortalecimiento del cuádriceps es particularmente beneficioso en la osteoartritis de rodilla, ya que una musculatura periarticular más fuerte ayuda a estabilizar la articulación y reducir la carga directa sobre el cartílago afectado.",
    ],
    referencias: [
      { guia: "OARSI Guidelines for the Non-Surgical Management of Knee, Hip, and Polyarticular Osteoarthritis", anio: 2019, organizacion: "Osteoarthritis Research Society International" },
    ],
  },
];

MedIntBankLoader.registrarLote(PREGUNTAS_REUMATOLOGIA);
