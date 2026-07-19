/**
 * data/questions/acido-base.js
 * Principios de fisiología ácido-base ampliamente establecidos.
 */

const PREGUNTAS_ACIDO_BASE = [
  {
    id: "ACIBASE-0001",
    especialidad: "Ácido-base",
    tema: "Alcalosis respiratoria",
    nivel: "Intermedio",
    tipo: "Interpretación",
    enunciado:
      "Paciente con ansiedad aguda e hiperventilación presenta gasometría arterial: pH 7.52, PaCO2 26 mmHg, bicarbonato 21 mEq/L. ¿Cuál es el trastorno ácido-base primario?",
    opciones: {
      A: "Acidosis metabólica compensada",
      B: "Alcalosis respiratoria primaria, con compensación metabólica parcial esperada dado el tiempo de evolución",
      C: "Alcalosis metabólica primaria",
      D: "Acidosis respiratoria descompensada",
      E: "Trastorno mixto que no puede determinarse con los datos disponibles",
    },
    respuestaCorrecta: "B",
    explicacion:
      "El pH elevado (7.52, alcalosis) junto con una PaCO2 baja (26 mmHg) indica que la alteración primaria es una alcalosis respiratoria (por hiperventilación, en este caso asociada a ansiedad aguda), con el bicarbonato ligeramente reducido como respuesta compensatoria metabólica parcial (el riñón excreta bicarbonato para intentar normalizar el pH), consistente con el patrón esperado en alcalosis respiratoria aguda o subaguda.",
    justificacionDistractores: {
      A: "El pH está elevado (alcalótico), no disminuido; una acidosis metabólica cursaría con pH bajo, no con el patrón alcalótico descrito.",
      C: "En la alcalosis metabólica primaria, el bicarbonato estaría elevado (no reducido como en este caso) y la PaCO2 elevada como compensación respiratoria, un patrón opuesto al descrito.",
      D: "La PaCO2 está baja (26 mmHg), no elevada; la acidosis respiratoria se caracteriza por PaCO2 elevada con pH bajo, exactamente lo opuesto al patrón de este caso.",
      E: "Los datos son consistentes con un único trastorno primario (alcalosis respiratoria) con su respuesta compensatoria metabólica esperada, sin necesidad de invocar un segundo trastorno independiente.",
    },
    pearls: [
      "La hiperventilación por ansiedad es una causa común de alcalosis respiratoria aguda; otras causas incluyen dolor, hipoxemia, embolia pulmonar, y estimulación directa del centro respiratorio (por ejemplo, salicilatos, embarazo, altitud).",
    ],
    referencias: [
      { guia: "Physiological Approach to Assessment of Acid-Base Disturbances", anio: 2014, organizacion: "New England Journal of Medicine" },
    ],
  },
  {
    id: "ACIBASE-0002",
    especialidad: "Ácido-base",
    tema: "Trastornos mixtos",
    nivel: "Avanzado",
    tipo: "Interpretación",
    enunciado:
      "Paciente con vómitos persistentes y uso crónico de diuréticos presenta: pH 7.50, bicarbonato 32 mEq/L, PaCO2 42 mmHg (compensación respiratoria menor a la esperada para el grado de elevación del bicarbonato). ¿Qué debe sospecharse al encontrar una compensación respiratoria inferior a la esperada?",
    opciones: {
      A: "Que la compensación es completamente normal y no requiere mayor análisis",
      B: "La posibilidad de un trastorno mixto: además de la alcalosis metabólica primaria, podría coexistir un componente de acidosis respiratoria o una compensación respiratoria inadecuada que debe investigarse clínicamente (por ejemplo, patología pulmonar concomitante)",
      C: "Que los valores de laboratorio son erróneos y deben repetirse sin más consideración clínica",
      D: "Que se trata exclusivamente de una acidosis respiratoria simple",
      E: "Que no es posible evaluar la adecuación de la compensación en ningún trastorno ácido-base",
    },
    respuestaCorrecta: "B",
    explicacion:
      "Cuando la respuesta compensatoria (en este caso, la elevación esperada de PaCO2 en respuesta a la alcalosis metabólica) es menor a la predicha por las fórmulas de compensación esperada, debe sospecharse un trastorno ácido-base mixto: en este caso, podría coexistir un componente de acidosis respiratoria (que impide que la PaCO2 se eleve tanto como debería) o una limitación en la capacidad de hipoventilación compensatoria, lo cual amerita evaluación clínica adicional (por ejemplo, patología pulmonar subyacente que limite la retención de CO2).",
    justificacionDistractores: {
      A: "Una compensación menor a la esperada por las fórmulas estándar es precisamente la señal de alarma que indica que puede haber un segundo trastorno ácido-base superpuesto, no debe interpretarse como normal sin mayor análisis.",
      C: "Aunque siempre es razonable verificar la calidad de la muestra, el hallazgo de una compensación inadecuada tiene una interpretación fisiológica relevante (posible trastorno mixto) que no debe descartarse simplemente asumiendo error de laboratorio sin evaluación clínica.",
      D: "El pH está elevado (7.50, alcalótico), lo cual es incompatible con una acidosis respiratoria simple, que cursaría con pH bajo; el trastorno primario aquí es alcalótico, aunque la compensación sea inadecuada.",
      E: "Existen fórmulas de compensación esperada bien establecidas para cada trastorno ácido-base primario (metabólico o respiratorio), que permiten precisamente evaluar si la respuesta compensatoria es adecuada o sugiere un trastorno mixto.",
    },
    pearls: [
      "Las fórmulas de compensación esperada (por ejemplo, la regla de Winter para acidosis metabólica) son herramientas clave para detectar trastornos ácido-base mixtos: cuando la compensación observada se desvía significativamente de la esperada, debe sospecharse un segundo trastorno primario superpuesto.",
    ],
    referencias: [
      { guia: "Physiological Approach to Assessment of Acid-Base Disturbances", anio: 2014, organizacion: "New England Journal of Medicine" },
    ],
  },
  {
    id: "ACIBASE-0003",
    especialidad: "Ácido-base",
    tema: "Acidosis tubular renal",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente presenta acidosis metabólica hiperclorémica (anion gap normal) persistente, con pH urinario inapropiadamente elevado (mayor a 5.5) pese a la acidosis sistémica, junto con hipopotasemia. ¿Qué condición debe sospecharse, y qué defecto fisiopatológico específico caracteriza a este subtipo?",
    opciones: {
      A: "Acidosis tubular renal tipo 1 (distal); se caracteriza por un defecto en la capacidad de los túbulos distales para secretar hidrogeniones, resultando en la incapacidad de acidificar apropiadamente la orina (pH urinario inapropiadamente elevado) pese a la acidosis sistémica presente",
      B: "El pH urinario no tiene ninguna utilidad para la evaluación de trastornos ácido-base de origen renal",
      C: "La acidosis tubular renal siempre se asocia a hiperpotasemia, nunca a hipopotasemia",
      D: "Un pH urinario elevado en presencia de acidosis sistémica es un hallazgo esperado y normal, sin indicar ninguna disfunción tubular renal",
      E: "La acidosis tubular renal tipo 1 se caracteriza por anion gap elevado, no normal",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El cuadro de acidosis metabólica hiperclorémica (anion gap normal) con pH urinario inapropiadamente elevado (mayor a 5.5) pese a la acidosis sistémica, junto con hipopotasemia, es característico de la acidosis tubular renal tipo 1 (distal), que se caracteriza por un defecto específico en la capacidad de las células del túbulo distal para secretar hidrogeniones hacia la luz tubular, resultando en la incapacidad de acidificar apropiadamente la orina incluso en presencia de acidosis sistémica significativa, a diferencia de la respuesta renal normal esperada de excretar orina ácida ante una acidemia sistémica.",
    justificacionDistractores: {
      B: "El pH urinario tiene una utilidad diagnóstica importante en la evaluación de trastornos ácido-base de origen renal, particularmente para diferenciar los distintos subtipos de acidosis tubular renal según el patrón de respuesta renal a la acidosis sistémica.",
      C: "La acidosis tubular renal tipo 1 (distal) y tipo 2 (proximal) característicamente se asocian a hipopotasemia (por pérdida renal de potasio), mientras que la acidosis tubular renal tipo 4 se asocia típicamente a hiperpotasemia; no todas las formas se asocian exclusivamente a hiperpotasemia.",
      D: "Un pH urinario inapropiadamente elevado en presencia de acidosis sistémica NO es un hallazgo normal esperado; refleja precisamente una disfunción en la capacidad renal de acidificar la orina, siendo un hallazgo patológico característico de la acidosis tubular renal distal.",
      E: "La acidosis tubular renal (en todos sus subtipos, incluyendo el tipo 1) se caracteriza por anion gap NORMAL (acidosis hiperclorémica), no elevado, siendo esta precisamente una característica distintiva de este grupo de trastornos frente a las causas de acidosis metabólica con anion gap elevado.",
    },
    pearls: [
      "La acidosis tubular renal tipo 1 (distal) se asocia a un riesgo aumentado de nefrolitiasis y nefrocalcinosis, debido a la combinación de orina persistentemente alcalina (que favorece la precipitación de fosfato de calcio) y otros factores metabólicos asociados a esta condición.",
    ],
    referencias: [
      { guia: "Physiological Approach to Assessment of Acid-Base Disturbances", anio: 2014, organizacion: "New England Journal of Medicine" },
    ],
  },
  {
    id: "ACIBASE-0004",
    especialidad: "Ácido-base",
    tema: "Alcalosis metabólica",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con vómitos prolongados presenta alcalosis metabólica (pH elevado, bicarbonato elevado). Se mide el cloro urinario, resultando en un valor bajo (menor a 20 mEq/L). ¿Qué información aporta este hallazgo respecto a la causa y la respuesta esperada al tratamiento?",
    opciones: {
      A: "Un cloro urinario bajo sugiere una alcalosis metabólica 'sensible a cloro' o 'contracción de volumen', típica de causas como los vómitos, donde la reposición de volumen con solución salina (que aporta cloro) es efectiva para corregir la alcalosis",
      B: "El cloro urinario no tiene ninguna utilidad para diferenciar los distintos mecanismos de alcalosis metabólica",
      C: "Un cloro urinario bajo indica que la alcalosis metabólica es 'resistente a cloro' y no responderá a la reposición de volumen con solución salina",
      D: "Los vómitos prolongados no tienen ninguna relación reconocida con el desarrollo de alcalosis metabólica",
      E: "La medición de cloro urinario es equivalente y reemplazable por la medición de sodio urinario en la evaluación de la alcalosis metabólica",
    },
    respuestaCorrecta: "A",
    explicacion:
      "Un cloro urinario bajo (menor a 20 mEq/L) en el contexto de alcalosis metabólica sugiere una causa 'sensible a cloro' o asociada a contracción de volumen, como ocurre típicamente con los vómitos prolongados (por pérdida de ácido clorhídrico gástrico junto con la depleción de volumen asociada). En este escenario, la reposición de volumen con solución salina (que aporta cloro) es efectiva para corregir la alcalosis, ya que permite al riñón excretar el exceso de bicarbonato una vez que se corrige la depleción de volumen que estaba perpetuando su reabsorción.",
    justificacionDistractores: {
      B: "El cloro urinario es precisamente una herramienta útil y ampliamente utilizada para diferenciar entre las causas 'sensibles a cloro' (cloro urinario bajo) y 'resistentes a cloro' (cloro urinario elevado) de alcalosis metabólica, orientando el enfoque terapéutico apropiado.",
      C: "Es precisamente lo contrario: un cloro urinario bajo indica una alcalosis 'sensible a cloro', que SÍ responde favorablemente a la reposición de volumen con solución salina, a diferencia de las causas 'resistentes a cloro' (como el hiperaldosteronismo primario) donde el cloro urinario está elevado y la solución salina no es efectiva para corregir la alcalosis.",
      D: "Los vómitos prolongados tienen una relación bien reconocida y fisiopatológicamente explicada con el desarrollo de alcalosis metabólica, por la pérdida de ácido clorhídrico gástrico combinada con la contracción de volumen asociada.",
      E: "Aunque relacionados, el cloro urinario y el sodio urinario no son completamente equivalentes ni intercambiables en este contexto específico; el cloro urinario es preferido para evaluar el estado de volumen en la alcalosis metabólica, ya que el sodio urinario puede estar influenciado por otros factores como la pérdida obligada de sodio con el bicarbonato excretado.",
    },
    pearls: [
      "Las causas 'resistentes a cloro' de alcalosis metabólica (cloro urinario elevado, generalmente mayor a 20 mEq/L) incluyen condiciones como el hiperaldosteronismo primario y el síndrome de Cushing, donde el mecanismo de la alcalosis no depende de la contracción de volumen y por tanto no responde a la reposición con solución salina.",
    ],
    referencias: [
      { guia: "Physiological Approach to Assessment of Acid-Base Disturbances", anio: 2014, organizacion: "New England Journal of Medicine" },
    ],
  },
  {
    id: "ACIBASE-0005",
    especialidad: "Ácido-base",
    tema: "Acidosis respiratoria crónica",
    nivel: "Avanzado",
    tipo: "Interpretación",
    enunciado:
      "Paciente con EPOC severo presenta gasometría arterial: pH 7.36, PaCO2 68 mmHg, bicarbonato 37 mEq/L. ¿Cómo se interpreta este patrón, y qué indica el grado de elevación del bicarbonato respecto al mecanismo compensatorio involucrado?",
    opciones: {
      A: "Acidosis respiratoria crónica con compensación metabólica renal casi completa (el pH está cercano a lo normal pese a la PaCO2 marcadamente elevada); la elevación significativa del bicarbonato refleja la retención renal compensatoria sostenida de bicarbonato en respuesta a la hipercapnia crónica, un proceso que toma días en desarrollarse completamente, a diferencia de la compensación aguda que es mucho menor",
      B: "Este patrón representa una alcalosis metabólica primaria sin ningún componente respiratorio",
      C: "El bicarbonato elevado en este contexto no tiene relación con ningún mecanismo compensatorio, siendo un hallazgo incidental sin explicación fisiológica",
      D: "La compensación renal a la acidosis respiratoria ocurre de forma completa e inmediata dentro de las primeras horas, sin diferencia temporal respecto a la compensación aguda",
      E: "Un pH de 7.36 en este contexto indica que el paciente no tiene ningún trastorno ácido-base significativo",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El patrón de PaCO2 marcadamente elevada (68 mmHg) con un pH cercano a lo normal (7.36, ligeramente ácido) y bicarbonato significativamente elevado (37 mEq/L) es característico de acidosis respiratoria crónica con compensación metabólica renal casi completa, típica de pacientes con retención crónica de CO2 como ocurre en la EPOC severa avanzada. La elevación marcada del bicarbonato refleja la retención renal compensatoria sostenida de este ion en respuesta a la hipercapnia crónica, un proceso compensatorio que se desarrolla gradualmente a lo largo de días (a diferencia de la compensación aguda, que es considerablemente menor y ocurre en minutos-horas mediante amortiguación intracelular), permitiendo que el pH se acerque más a valores normales pese a la PaCO2 muy elevada.",
    justificacionDistractores: {
      B: "El trastorno primario en este caso es respiratorio (la PaCO2 marcadamente elevada indica retención de CO2, característica de la acidosis respiratoria), no una alcalosis metabólica primaria; el bicarbonato elevado representa la respuesta compensatoria secundaria, no el trastorno primario.",
      C: "El bicarbonato elevado tiene una explicación fisiológica clara y bien establecida: representa la compensación renal sostenida en respuesta a la retención crónica de CO2, un mecanismo compensatorio reconocido y esperado en la acidosis respiratoria crónica.",
      D: "La compensación renal a la acidosis respiratoria es un proceso gradual que toma días en desarrollarse completamente (a diferencia de la compensación respiratoria a trastornos metábolicos, que ocurre en minutos-horas), por lo que existe una diferencia temporal importante entre la compensación aguda (mínima) y la crónica (más completa) a la retención de CO2.",
      E: "Un pH de 7.36, aunque dentro del rango de referencia 'normal' estricto, en el contexto de una PaCO2 marcadamente elevada (68 mmHg) y bicarbonato muy elevado (37 mEq/L) sí refleja un trastorno ácido-base significativo (acidosis respiratoria crónica compensada), no la ausencia de patología.",
    },
    pearls: [
      "La magnitud de la elevación del bicarbonato en respuesta a la hipercapnia crónica sigue fórmulas de compensación esperada específicas; una elevación mucho mayor o menor a la esperada según esas fórmulas debe hacer sospechar un trastorno ácido-base mixto adicional superpuesto.",
    ],
    referencias: [
      { guia: "Physiological Approach to Assessment of Acid-Base Disturbances", anio: 2014, organizacion: "New England Journal of Medicine" },
    ],
  },
];

MedIntBankLoader.registrarLote(PREGUNTAS_ACIDO_BASE);
