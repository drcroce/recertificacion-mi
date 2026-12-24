/**
 * data/questions/acido-base.js
 * Principios de fisiología ácido-base ampliamente establecidos.
  * Revisión de contenido: diciembre de 2026.
 */

const PREGUNTAS_ACIDO_BASE = [
  {
    id: "ACIBASE-0001",
    especialidad: "Ácido-base",
    tema: "Alcalosis respiratoria",
    nivel: "Intermedio",
    tipo: "Interpretación",
    enunciado: "Paciente con ansiedad aguda e hiperventilación presenta gasometría arterial: pH 7.52, PaCO2 26 mmHg, bicarbonato 21 mEq/L. ¿Cuál es el trastorno ácido-base primario?",
    opciones: {
      A: "Acidosis metabólica compensada",
      B: "Alcalosis respiratoria aguda, con la compensación esperada",
      C: "Alcalosis metabólica primaria",
      D: "Acidosis respiratoria descompensada",
      E: "Trastorno mixto que no puede determinarse con los datos disponibles",
    },
    respuestaCorrecta: "B",
    explicacion: "El pH de 7.52 indica alcalemia, y la PaCO2 de 26 mmHg señala que el origen es respiratorio: hiperventilación por ansiedad. En la fase aguda el bicarbonato baja unos 2 mEq/L por cada 10 mmHg que cae la PaCO2, por amortiguación química celular y plasmática. Lo esperado es 24 − 2.8 = 21 mEq/L, justo el valor medido, así que no hay otro trastorno. El riñón tarda 2 o 3 días en excretar bicarbonato: en la fase crónica el descenso sería de 4-5 mEq/L por cada 10 mmHg.",
    justificacionDistractores: {
      A: "El pH está elevado (alcalótico), no disminuido; una acidosis metabólica cursaría con pH bajo, no con el patrón alcalótico descrito.",
      C: "En la alcalosis metabólica primaria, el bicarbonato estaría elevado (no reducido como en este caso) y la PaCO2 elevada como compensación respiratoria, un patrón opuesto al descrito.",
      D: "La PaCO2 está baja (26 mmHg), no elevada; la acidosis respiratoria se caracteriza por PaCO2 elevada con pH bajo, exactamente lo opuesto al patrón de este caso.",
      E: "Los datos son consistentes con un único trastorno primario (alcalosis respiratoria) con su respuesta compensatoria metabólica esperada, sin necesidad de invocar un segundo trastorno independiente.",
    },
    pearls: [
      "La hiperventilación por ansiedad es una causa común de alcalosis respiratoria aguda; otras causas incluyen dolor, hipoxemia, embolia pulmonar, y estimulación directa del centro respiratorio (por ejemplo, salicilatos, embarazo, altitud).",
      "Antes de atribuirla a ansiedad, descarte embolia pulmonar, sepsis, intoxicación por salicilatos y embarazo. No haga respirar en una bolsa: puede causar hipoxemia.",
    ],
    referencias: [
      {
        guia: "Physiological Approach to Assessment of Acid-Base Disturbances",
        anio: 2014,
        organizacion: "New England Journal of Medicine",
      },
    ],
  },
  {
    id: "ACIBASE-0002",
    especialidad: "Ácido-base",
    tema: "Trastornos mixtos",
    nivel: "Avanzado",
    tipo: "Interpretación",
    enunciado: "Paciente con vómitos persistentes y uso crónico de diuréticos ingresa con neumonía. Gasometría: pH 7.60, bicarbonato 36 mEq/L, PaCO2 38 mmHg. ¿Cómo se interpreta?",
    opciones: {
      A: "Alcalosis metabólica con compensación adecuada",
      B: "Alcalosis metabólica más alcalosis respiratoria",
      C: "Alcalosis metabólica más acidosis respiratoria",
      D: "Alcalosis respiratoria con compensación renal",
      E: "Alcalosis metabólica más acidosis metabólica",
    },
    respuestaCorrecta: "B",
    explicacion: "El bicarbonato de 36 mEq/L con alcalemia indica una alcalosis metabólica por vómitos y diuréticos. La compensación normal es hipoventilar: la PaCO2 sube 0.7 mmHg por cada 1 mEq/L de aumento del bicarbonato, así que se espera 40 + 0.7 × 12 = 48 ± 2 mmHg. El paciente tiene 38, un valor que parece normal pero es demasiado bajo para su bicarbonato. Significa que hiperventila y que hay una segunda alteración, una alcalosis respiratoria, aquí por la neumonía. La suma de dos alcalosis explica un pH tan alto.",
    justificacionDistractores: {
      A: "La PaCO2 esperada es de unos 48 mmHg. Con 38 está muy por debajo.",
      C: "Ese trastorno mixto exige una PaCO2 mayor que la esperada.",
      D: "En la alcalosis respiratoria el bicarbonato baja; aquí está alto.",
      E: "El pH de 7.60 va en contra, y haría falta un anion gap elevado para sospecharla.",
    },
    pearls: [
      "Una PaCO2 de 40 en una alcalosis metabólica no es normal: indica alcalosis respiratoria añadida.",
      "PaCO2 menor que la esperada: alcalosis respiratoria sobreañadida. PaCO2 mayor que la esperada: acidosis respiratoria sobreañadida. La regla vale para acidosis y alcalosis metabólicas.",
      "Un pH mayor de 7.55 se asocia a arritmias, convulsiones y mayor mortalidad. Reponga cloro y potasio, y trate la causa de la hiperventilación.",
    ],
    referencias: [
      {
        guia: "Physiological Approach to Assessment of Acid-Base Disturbances",
        anio: 2014,
        organizacion: "New England Journal of Medicine",
      },
    ],
  },
  {
    id: "ACIBASE-0003",
    especialidad: "Ácido-base",
    tema: "Acidosis tubular renal",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado: "Paciente presenta acidosis metabólica hiperclorémica (anion gap normal) persistente, con pH urinario inapropiadamente elevado (mayor a 5.5) pese a la acidosis sistémica, junto con hipopotasemia. ¿Qué condición debe sospecharse, y qué defecto fisiopatológico específico caracteriza a este subtipo?",
    opciones: {
      A: "Acidosis tubular renal distal (tipo 1); no secreta hidrogeniones",
      B: "Acidosis tubular proximal (tipo 2); no reabsorbe bicarbonato",
      C: "Acidosis tubular tipo 4; déficit de aldosterona",
      D: "Diarrea crónica; pérdida intestinal de bicarbonato",
      E: "Acidosis urémica; retención de aniones",
    },
    respuestaCorrecta: "A",
    explicacion: "El cuadro de acidosis metabólica hiperclorémica (anion gap normal) con pH urinario inapropiadamente elevado (mayor a 5.5) pese a la acidosis sistémica, junto con hipopotasemia, es característico de la acidosis tubular renal tipo 1 (distal), que se caracteriza por un defecto específico en la capacidad de las células del túbulo distal para secretar hidrogeniones hacia la luz tubular, resultando en la incapacidad de acidificar apropiadamente la orina incluso en presencia de acidosis sistémica significativa, a diferencia de la respuesta renal normal esperada de excretar orina ácida ante una acidemia sistémica.",
    justificacionDistractores: {
      B: "En fase estable la orina llega a menos de 5.5. Suele acompañarse de glucosuria y fosfaturia.",
      C: "Cursa con hiperpotasemia y pH urinario menor de 5.5.",
      D: "El riñón responde bien: el anion gap urinario es negativo por amonio alto.",
      E: "Eleva el anion gap.",
    },
    pearls: [
      "La acidosis tubular renal tipo 1 (distal) se asocia a un riesgo aumentado de nefrolitiasis y nefrocalcinosis, debido a la combinación de orina persistentemente alcalina (que favorece la precipitación de fosfato de calcio) y otros factores metabólicos asociados a esta condición.",
      "Anion gap urinario (Na + K − Cl): positivo en la acidosis tubular distal y negativo en la diarrea. Causas a buscar: Sjögren, lupus, anfotericina y topiramato.",
      "Revisiones recientes usan 5.3 como corte de pH urinario; el 5.5 es el clásico.",
    ],
    referencias: [
      {
        guia: "Physiological Approach to Assessment of Acid-Base Disturbances",
        anio: 2014,
        organizacion: "New England Journal of Medicine",
      },
    ],
  },
  {
    id: "ACIBASE-0004",
    especialidad: "Ácido-base",
    tema: "Alcalosis metabólica",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado: "Paciente con vómitos prolongados presenta alcalosis metabólica (pH elevado, bicarbonato elevado). Se mide el cloro urinario, resultando en un valor bajo (menor a 20 mEq/L). ¿Qué información aporta este hallazgo respecto a la causa y la respuesta esperada al tratamiento?",
    opciones: {
      A: "Alcalosis sensible a cloro; responde a solución salina",
      B: "El cloro urinario no tiene ninguna utilidad para diferenciar los distintos mecanismos de alcalosis metabólica",
      C: "Un cloro urinario bajo indica que la alcalosis metabólica es 'resistente a cloro' y no responderá a la reposición de volumen con solución salina",
      D: "Los vómitos prolongados no tienen ninguna relación reconocida con el desarrollo de alcalosis metabólica",
      E: "Exceso de mineralocorticoides; responde a espironolactona",
    },
    respuestaCorrecta: "A",
    explicacion: "Un cloro urinario bajo (menor a 20 mEq/L) en el contexto de alcalosis metabólica sugiere una causa 'sensible a cloro' o asociada a contracción de volumen, como ocurre típicamente con los vómitos prolongados (por pérdida de ácido clorhídrico gástrico junto con la depleción de volumen asociada). En este escenario, la reposición de volumen con solución salina (que aporta cloro) es efectiva para corregir la alcalosis, ya que permite al riñón excretar el exceso de bicarbonato una vez que se corrige la depleción de volumen que estaba perpetuando su reabsorción.",
    justificacionDistractores: {
      B: "El cloro urinario es precisamente una herramienta útil y ampliamente utilizada para diferenciar entre las causas 'sensibles a cloro' (cloro urinario bajo) y 'resistentes a cloro' (cloro urinario elevado) de alcalosis metabólica, orientando el enfoque terapéutico apropiado.",
      C: "Es precisamente lo contrario: un cloro urinario bajo indica una alcalosis 'sensible a cloro', que SÍ responde favorablemente a la reposición de volumen con solución salina, a diferencia de las causas 'resistentes a cloro' (como el hiperaldosteronismo primario) donde el cloro urinario está elevado y la solución salina no es efectiva para corregir la alcalosis.",
      D: "Los vómitos prolongados tienen una relación bien reconocida y fisiopatológicamente explicada con el desarrollo de alcalosis metabólica, por la pérdida de ácido clorhídrico gástrico combinada con la contracción de volumen asociada.",
      E: "El hiperaldosteronismo cursa con cloro urinario alto, mayor de 20 mEq/L.",
    },
    pearls: [
      "Las causas 'resistentes a cloro' de alcalosis metabólica (cloro urinario elevado, generalmente mayor a 20 mEq/L) incluyen condiciones como el hiperaldosteronismo primario y el síndrome de Cushing, donde el mecanismo de la alcalosis no depende de la contracción de volumen y por tanto no responde a la reposición con solución salina.",
      "Si el paciente tomó diuréticos en las últimas horas, el cloro urinario puede estar alto aunque haya depleción. Reponga también potasio como cloruro.",
    ],
    referencias: [
      {
        guia: "Physiological Approach to Assessment of Acid-Base Disturbances",
        anio: 2014,
        organizacion: "New England Journal of Medicine",
      },
    ],
  },
  {
    id: "ACIBASE-0005",
    especialidad: "Ácido-base",
    tema: "Acidosis respiratoria crónica",
    nivel: "Avanzado",
    tipo: "Interpretación",
    enunciado: "Paciente con EPOC severo presenta gasometría arterial: pH 7.36, PaCO2 68 mmHg, bicarbonato 37 mEq/L. ¿Cómo se interpreta este patrón, y qué indica el grado de elevación del bicarbonato respecto al mecanismo compensatorio involucrado?",
    opciones: {
      A: "Acidosis respiratoria crónica compensada, por retención renal de bicarbonato",
      B: "Acidosis respiratoria aguda, por amortiguación celular",
      C: "Alcalosis metabólica, con hipoventilación compensadora",
      D: "Acidosis respiratoria crónica más acidosis metabólica",
      E: "Acidosis metabólica, con hiperventilación compensadora",
    },
    respuestaCorrecta: "A",
    explicacion: "El patrón de PaCO2 marcadamente elevada (68 mmHg) con un pH cercano a lo normal (7.36, ligeramente ácido) y bicarbonato significativamente elevado (37 mEq/L) es característico de acidosis respiratoria crónica con compensación metabólica renal casi completa, típica de pacientes con retención crónica de CO2 como ocurre en la EPOC severa avanzada. La elevación marcada del bicarbonato refleja la retención renal compensatoria sostenida de este ion en respuesta a la hipercapnia crónica, un proceso compensatorio que se desarrolla gradualmente a lo largo de días (a diferencia de la compensación aguda, que es considerablemente menor y ocurre en minutos-horas mediante amortiguación intracelular), permitiendo que el pH se acerque más a valores normales pese a la PaCO2 muy elevada.",
    justificacionDistractores: {
      B: "En la fase aguda el bicarbonato sube 1 por cada 10 mmHg: sería de 27, no de 37.",
      C: "El pH es ligeramente ácido, y la compensación no lleva la PaCO2 por encima de 55.",
      D: "El bicarbonato sería menor que el esperado (34-36).",
      E: "El bicarbonato está alto, no bajo.",
    },
    pearls: [
      "La magnitud de la elevación del bicarbonato en respuesta a la hipercapnia crónica sigue fórmulas de compensación esperada específicas; una elevación mucho mayor o menor a la esperada según esas fórmulas debe hacer sospechar un trastorno ácido-base mixto adicional superpuesto.",
      "Regla de 1-2-4-5. Bicarbonato por cada 10 mmHg de cambio en la PaCO2: acidosis respiratoria, sube 1 (aguda) o 4 (crónica); alcalosis respiratoria, baja 2 (aguda) o 5 (crónica). Aquí se espera 24 + 2.8 × 4 = 35.",
    ],
    referencias: [
      {
        guia: "Physiological Approach to Assessment of Acid-Base Disturbances",
        anio: 2014,
        organizacion: "New England Journal of Medicine",
      },
    ],
  },
];

MedIntBankLoader.registrarLote(PREGUNTAS_ACIDO_BASE);
