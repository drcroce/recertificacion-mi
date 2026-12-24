/**
 * data/questions/nefrologia.js
 * ------------------------------------------------------------------
 * Lote 1 de Nefrología — 8 preguntas.
 * Referencias vigentes verificadas (julio 2026): KDIGO 2012 (AKI —
 * la guía KDIGO 2026 de AKI/AKD estaba aún en borrador de revisión
 * pública al momento de escribir este lote, por lo que la referencia
 * vigente sigue siendo la de 2012), KDIGO 2024 (ERC), guía europea
 * 2014 de hiponatremia.
 * ------------------------------------------------------------------
  * Revisión de contenido: diciembre de 2026.
 */

const PREGUNTAS_NEFROLOGIA = [
  {
    id: "NEFR-0001",
    especialidad: "Nefrología",
    tema: "Lesión renal aguda",
    nivel: "Básico",
    tipo: "Diagnóstico",
    enunciado: "Paciente hospitalizado con creatinina basal de 0.9 mg/dL que asciende a 1.5 mg/dL en 48 horas, con diuresis de 0.4 mL/kg/h en las últimas 8 horas. ¿Cómo se clasifica este cuadro según los criterios KDIGO de lesión renal aguda?",
    opciones: {
      A: "No cumple criterios de lesión renal aguda, ya que la creatinina sigue dentro de rango de referencia normal",
      B: "Lesión renal aguda, estadio 1",
      C: "Lesión renal aguda estadio 3, por definición al tratarse de un paciente hospitalizado",
      D: "Enfermedad renal crónica agudizada, sin poder clasificarse por criterios KDIGO de AKI",
      E: "No puede clasificarse sin conocer la tasa de filtración glomerular estimada",
    },
    respuestaCorrecta: "B",
    explicacion: "Los criterios KDIGO definen lesión renal aguda (AKI) estadio 1 como un incremento de creatinina sérica ≥0.3 mg/dL en 48 horas, o ≥1.5 veces el valor basal en 7 días, o diuresis <0.5 mL/kg/h durante 6-12 horas. Este paciente cumple ambos criterios (incremento de 0.6 mg/dL en 48 horas y oliguria), por lo que se clasifica como AKI estadio 1, independientemente de que la creatinina absoluta aún esté dentro del rango de referencia poblacional.",
    justificacionDistractores: {
      A: "El diagnóstico de AKI se basa en el cambio relativo o absoluto respecto al valor basal del paciente, no en un valor de corte poblacional fijo; un valor 'normal' en términos absolutos puede representar ya una lesión renal aguda significativa.",
      C: "El estadio 3 requiere un incremento mucho mayor (≥3 veces el basal, o creatinina ≥4 mg/dL, o inicio de terapia de reemplazo renal, o diuresis <0.3 mL/kg/h por ≥24h/anuria 12h); la hospitalización por sí sola no define el estadio.",
      D: "Los criterios KDIGO de AKI aplican directamente sobre cambios agudos de la función renal independientemente de si coexiste o no enfermedad renal crónica de base.",
      E: "Los criterios diagnósticos de AKI se basan en creatinina sérica y diuresis, no requieren TFG estimada para la clasificación inicial.",
    },
    pearls: [
      "Regla práctica: AKI estadio 1 = creatinina x1.5-1.9 del basal, o incremento ≥0.3 mg/dL en 48h, o diuresis <0.5 mL/kg/h por 6-12h.",
      "El borrador KDIGO 2026 mantiene los umbrales de creatinina y diuresis. Añade la cistatina C (1.5 veces el basal o más en 7 días) como criterio alternativo y un eje de biomarcadores. Mientras no se publique, el examen se responde con 2012.",
    ],
    referencias: [
      {
        guia: "KDIGO Clinical Practice Guideline for Acute Kidney Injury",
        organizacion: "KDIGO",
        anio: 2012,
        comentario: "Versión vigente. El borrador de 2026 sobre lesión y enfermedad renal aguda seguía sin publicarse en diciembre de 2026.",
      },
    ],
  },
  {
    id: "NEFR-0002",
    especialidad: "Nefrología",
    tema: "Lesión renal aguda",
    nivel: "Intermedio",
    tipo: "Interpretación",
    enunciado: "Paciente con lesión renal aguda tras un cuadro de deshidratación por vómitos y diarrea. Fracción excretada de sodio (FeNa) calculada en 0.8%, sodio urinario bajo, osmolaridad urinaria elevada. ¿Cuál es la categoría fisiopatológica más probable de esta lesión renal aguda?",
    opciones: {
      A: "Prerrenal, por hipoperfusión con función tubular conservada",
      B: "AKI renal intrínseca por necrosis tubular aguda",
      C: "AKI posrenal por obstrucción",
      D: "Glomerulonefritis rápidamente progresiva",
      E: "La FeNa no aporta información útil en este contexto clínico",
    },
    respuestaCorrecta: "A",
    explicacion: "Una FeNa menor a 1% en el contexto de lesión renal aguda oligúrica sugiere una causa prerrenal, donde los túbulos renales conservan su capacidad de reabsorber sodio de forma apropiada en respuesta a la hipoperfusión (por ejemplo, por depleción de volumen). Esto contrasta con la necrosis tubular aguda, donde el daño tubular impide la reabsorción adecuada de sodio, generando FeNa habitualmente >2%.",
    justificacionDistractores: {
      B: "La necrosis tubular aguda típicamente se asocia a FeNa >2%, ya que el daño tubular impide la reabsorción normal de sodio filtrado; el patrón descrito es opuesto.",
      C: "No hay datos clínicos (síntomas obstructivos, hallazgos de imagen) que sugieran causa posrenal, y la FeNa baja no es el hallazgo típico esperado en obstrucción establecida.",
      D: "La glomerulonefritis rápidamente progresiva no se diagnostica con la FeNa; requeriría hallazgos de sedimento urinario activo (hematuria dismórfica, cilindros hemáticos) no descritos aquí.",
      E: "La FeNa es una herramienta útil (aunque no absoluta) para diferenciar AKI prerrenal de necrosis tubular aguda cuando se interpreta en el contexto clínico apropiado, particularmente en pacientes oligúricos sin uso reciente de diuréticos.",
    },
    pearls: [
      "La FeNa pierde utilidad diagnóstica en pacientes que reciben diuréticos recientemente; en esos casos, la fracción excretada de urea es una alternativa más confiable.",
    ],
    referencias: [
      {
        guia: "KDIGO Clinical Practice Guideline for Acute Kidney Injury",
        organizacion: "KDIGO",
        anio: 2012,
        comentario: "Versión vigente. El borrador de 2026 sobre lesión y enfermedad renal aguda seguía sin publicarse en diciembre de 2026.",
      },
    ],
  },
  {
    id: "NEFR-0003",
    especialidad: "Nefrología",
    tema: "Enfermedad renal crónica",
    nivel: "Básico",
    tipo: "Diagnóstico",
    enunciado: "Paciente con TFG estimada de 42 mL/min/1.73m² sostenida por más de 3 meses, y relación albúmina/creatinina urinaria de 250 mg/g. Según la clasificación KDIGO por categorías CGA (Causa-TFG-Albuminuria), ¿cómo se clasifica la categoría de TFG y de albuminuria de este paciente?",
    opciones: {
      A: "G3a, A2 (riesgo alto)",
      B: "G3b, A2 (riesgo muy alto)",
      C: "G4, A2 (riesgo muy alto)",
      D: "G3b, A3 (riesgo muy alto)",
      E: "G3b, A1 (riesgo alto)",
    },
    respuestaCorrecta: "B",
    explicacion: "Con TFG de 42 mL/min/1.73m², el paciente se ubica en la categoría G3b (TFG 30-44 mL/min/1.73m²). Con relación albúmina/creatinina de 250 mg/g, dentro del rango 30-300 mg/g, corresponde a la categoría A2 (albuminuria moderadamente aumentada). La clasificación completa es G3b/A2, que en el mapa de riesgo KDIGO corresponde a riesgo muy alto (rojo) de progresión renal y eventos cardiovasculares.",
    justificacionDistractores: {
      A: "G3a corresponde a 45-59 mL/min/1.73 m².",
      C: "G4 corresponde a 15-29 mL/min/1.73 m².",
      D: "A3 es una relación albúmina/creatinina mayor de 300 mg/g.",
      E: "A1 es menor de 30 mg/g.",
    },
    pearls: [
      "El sistema CGA (Causa-TFG-Albuminuria) de KDIGO reemplaza la clasificación antigua basada solo en TFG; el riesgo de progresión y eventos cardiovasculares depende de la combinación de ambos ejes, no de la TFG aislada.",
      "Mapa KDIGO en G3b: con A1 el riesgo es alto (naranja); con A2 o A3 es muy alto (rojo) y pide control unas 3 veces al año o más.",
    ],
    referencias: [
      {
        guia: "KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease",
        anio: 2024,
        organizacion: "KDIGO",
      },
    ],
  },
  {
    id: "NEFR-0004",
    especialidad: "Nefrología",
    tema: "Enfermedad renal crónica",
    nivel: "Intermedio",
    tipo: "Tratamiento",
    enunciado: "Paciente con enfermedad renal crónica (TFG 55 mL/min/1.73m²), diabetes tipo 2, y albuminuria de 450 mg/g, ya en tratamiento con un IECA a dosis máxima tolerada. ¿Cuál es la clase farmacológica adicional con recomendación fuerte para reducir progresión de la ERC y riesgo cardiovascular en este perfil?",
    opciones: {
      A: "Inhibidor de SGLT2",
      B: "Doble bloqueo del sistema renina-angiotensina, agregando un ARB al IECA ya indicado",
      C: "Antiinflamatorio no esteroideo a dosis bajas para reducir la proteinuria",
      D: "Suspender el IECA por el riesgo de hiperkalemia en ERC",
      E: "Diurético de asa en dosis alta como estrategia principal de nefroprotección",
    },
    respuestaCorrecta: "A",
    explicacion: "La guía KDIGO 2024 recomienda el uso de inhibidores de SGLT2 en pacientes con ERC y proteinuria significativa, con o sin diabetes, dado el beneficio demostrado en reducir la progresión de la enfermedad renal, los eventos cardiovasculares y la mortalidad, siempre que la TFG esté dentro del rango de indicación. En pacientes con albuminuria elevada pese a IECA/ARB en dosis máxima, la finerenona (antagonista no esteroideo del receptor de mineralocorticoides) es otra opción con evidencia específica en diabetes.",
    justificacionDistractores: {
      B: "El doble bloqueo IECA + ARB está contraindicado por evidencia de mayor riesgo de hiperkalemia y deterioro renal agudo sin beneficio adicional comprobado; no es una estrategia recomendada.",
      C: "Los AINE están relativamente contraindicados en ERC por su potencial nefrotóxico y de retención de sodio; no se usan como estrategia de reducción de proteinuria.",
      D: "El IECA es parte del pilar terapéutico en ERC con albuminuria; se debe monitorizar el potasio, pero suspenderlo de rutina por 'riesgo de hiperkalemia' sin evidencia de hiperkalemia real no está indicado.",
      E: "Los diuréticos de asa manejan la sobrecarga de volumen sintomática pero no son la estrategia principal de nefroprotección farmacológica en este contexto.",
    },
    pearls: [
      "El pilar actual de nefroprotección en ERC con albuminuria significativa incluye: IECA/ARB (no ambos), iSGLT2, y en diabetes con albuminuria persistente pese a lo anterior, considerar finerenona.",
      "Con diabetes tipo 2 y ERC, la semaglutida redujo la progresión renal y la mortalidad (ensayo FLOW). El tratamiento actual suma cuatro clases: IECA o ARA-II, inhibidor de SGLT2, finerenona y agonista de GLP-1.",
      "CONFIDENCE (2025): empezar finerenona y empagliflozina a la vez redujo la albuminuria cerca de 30% más que cada una por separado, en diabetes tipo 2 con ERC.",
    ],
    referencias: [
      {
        guia: "KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease",
        anio: 2024,
        organizacion: "KDIGO",
      },
      {
        guia: "Effects of Semaglutide on Chronic Kidney Disease in Patients with Type 2 Diabetes (FLOW)",
        organizacion: "N Engl J Med",
        anio: 2024,
        comentario: "DOI 10.1056/NEJMoa2403347",
      },
      {
        guia: "Finerenone with Empagliflozin in Chronic Kidney Disease and Type 2 Diabetes (CONFIDENCE)",
        organizacion: "N Engl J Med",
        anio: 2025,
        comentario: "DOI 10.1056/NEJMoa2410659",
      },
    ],
  },
  {
    id: "NEFR-0005",
    especialidad: "Nefrología",
    tema: "Síndrome nefrótico y nefrítico",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado: "Paciente con edema periorbitario y de miembros inferiores, proteinuria de 5.2 g/día, albúmina sérica de 2.1 g/dL, e hiperlipidemia. Sin hematuria significativa ni hipertensión marcada. ¿Qué síndrome clínico corresponde a esta presentación?",
    opciones: {
      A: "Síndrome nefrítico agudo",
      B: "Síndrome nefrótico",
      C: "Lesión renal aguda prerrenal",
      D: "Pielonefritis aguda",
      E: "Nefrolitiasis complicada",
    },
    respuestaCorrecta: "B",
    explicacion: "La tétrada de proteinuria masiva (>3.5 g/día), hipoalbuminemia, edema e hiperlipidemia define el síndrome nefrótico, sin las características típicas del síndrome nefrítico (hematuria, hipertensión, oliguria, insuficiencia renal aguda con sedimento activo).",
    justificacionDistractores: {
      A: "El síndrome nefrítico se caracteriza por hematuria (frecuentemente con cilindros hemáticos), hipertensión y disminución de la TFG, elementos ausentes o no destacados en este caso, donde predomina la proteinuria masiva.",
      C: "No hay datos que sugieran hipoperfusión renal como mecanismo (no se describe hipotensión, depleción de volumen); el cuadro se explica completamente por la fisiopatología nefrótica.",
      D: "No hay síntomas de infección urinaria alta (fiebre, dolor en flanco, piuria); la presentación es puramente de proteinuria masiva con hipoalbuminemia.",
      E: "No hay datos de dolor cólico ni hematuria macroscópica sugestivos de litiasis; la tétrada descrita es clásicamente nefrótica.",
    },
    pearls: [
      "El edema del síndrome nefrótico se debe tanto a la pérdida de presión oncótica (hipoalbuminemia) como a la retención renal primaria de sodio; la hiperlipidemia se debe al aumento compensatorio de síntesis hepática de lipoproteínas.",
    ],
    referencias: [
      {
        guia: "KDIGO 2021 Clinical Practice Guideline for the Management of Glomerular Diseases",
        anio: 2021,
        organizacion: "KDIGO",
      },
    ],
  },
  {
    id: "NEFR-0006",
    especialidad: "Nefrología",
    tema: "Nefrolitiasis",
    nivel: "Básico",
    tipo: "Urgencias",
    enunciado: "Paciente con dolor cólico intenso en flanco derecho irradiado a ingle, náuseas y hematuria microscópica. TAC sin contraste confirma litiasis ureteral de 4 mm sin signos de infección ni obstrucción severa. ¿Cuál es el manejo inicial más apropiado?",
    opciones: {
      A: "Analgesia con AINE y manejo expectante, con control por imagen",
      B: "Litotricia extracorpórea inmediata sin período de manejo expectante",
      C: "Ureteroscopia de urgencia independientemente del tamaño del cálculo",
      D: "Nefrostomía percutánea de urgencia",
      E: "Antibióticos empíricos de amplio espectro como tratamiento principal, sin manejo analgésico dirigido",
    },
    respuestaCorrecta: "A",
    explicacion: "Un cálculo ureteral de 4 mm sin infección, obstrucción grave ni deterioro renal se expulsa solo en la mayoría de los casos. El manejo es analgesia con AINE, que son superiores a los opioides en el cólico renal, y control por imagen. La terapia expulsiva con tamsulosina beneficia sobre todo a los cálculos distales mayores de 5 mm, por lo que aquí es opcional. Forzar la hidratación no acelera la expulsión.",
    justificacionDistractores: {
      B: "La litotricia u otros procedimientos intervencionistas se reservan para cálculos que no progresan con manejo conservador, son de mayor tamaño, o generan complicaciones; no son la primera línea para un cálculo pequeño no complicado.",
      C: "La ureteroscopia de urgencia se reserva para casos con obstrucción significativa, infección asociada (urosepsis obstructiva, una emergencia urológica), o fracaso del manejo conservador, no para todo cálculo independientemente de su tamaño.",
      D: "La nefrostomía percutánea de urgencia se indica en obstrucción severa con infección (pionefrosis) que requiere derivación urinaria urgente; no hay datos de infección en este caso.",
      E: "No hay evidencia de infección urinaria en el caso descrito (no se mencionan fiebre, piuria, ni datos de sepsis); los antibióticos empíricos no son el manejo principal de una litiasis no complicada.",
    },
    pearls: [
      "Cuanto menor y más distal es el cálculo, más probable es que se expulse solo: la mayoría de los menores de 5 mm lo hace.",
      "La tamsulosina se reserva para cálculos ureterales distales de 5 a 10 mm.",
      "Fiebre con obstrucción es una urgencia: antibiótico y derivación inmediata con catéter doble J o nefrostomía. El cálculo se trata después, cuando la infección esté resuelta.",
    ],
    referencias: [
      {
        guia: "EAU Guidelines on Urolithiasis",
        organizacion: "European Association of Urology",
        anio: 2026,
        comentario: "AINE como primera opción analgésica. Alfabloqueante como opción en cálculos distales de 5 a 10 mm (uso fuera de ficha técnica).",
      },
    ],
  },
  {
    id: "NEFR-0007",
    especialidad: "Nefrología",
    tema: "Trastornos ácido-base",
    nivel: "Avanzado",
    tipo: "Interpretación",
    enunciado: "Paciente con diarrea profusa de varios días presenta gasometría arterial: pH 7.28, PaCO2 30 mmHg, bicarbonato 14 mEq/L. Sodio sérico 138 mEq/L, cloro 112 mEq/L. ¿Cuál es el trastorno ácido-base primario y el anion gap calculado?",
    opciones: {
      A: "Acidosis metabólica con anion gap elevado, sugestiva de cetoacidosis",
      B: "Acidosis metabólica con anion gap normal, por pérdida digestiva de bicarbonato",
      C: "Alcalosis metabólica compensada",
      D: "Acidosis respiratoria primaria con compensación metabólica",
      E: "Trastorno mixto que no puede determinarse con los datos proporcionados",
    },
    respuestaCorrecta: "B",
    explicacion: "El anion gap se calcula como Na⁺ - (Cl⁻ + HCO3⁻) = 138 - (112 + 14) = 12, dentro del rango normal (8-12 aproximadamente). Esto define una acidosis metabólica con anion gap normal (hiperclorémica), consistente con la pérdida de bicarbonato por vía gastrointestinal (diarrea), donde el organismo retiene cloro para mantener la electroneutralidad, a diferencia de la acidosis con anion gap elevado donde se acumulan aniones no medidos.",
    justificacionDistractores: {
      A: "La cetoacidosis y otras causas de acidosis con anion gap elevado (láctico, tóxicos, uremia) muestran un anion gap aumentado (>12-14), no el valor normal calculado en este caso.",
      C: "El pH de 7.28 confirma acidosis, no alcalosis; el bicarbonato bajo (14 mEq/L) es primario, consistente con acidosis metabólica, no una compensación de un trastorno alcalótico.",
      D: "La PaCO2 está baja (30 mmHg), lo cual es la respuesta compensatoria esperada (hiperventilación) ante una acidosis metabólica primaria, no el trastorno primario en sí mismo.",
      E: "Los datos proporcionados son suficientes para calcular el anion gap y determinar el trastorno primario; no hay elementos que sugieran un segundo trastorno independiente superpuesto.",
    },
    pearls: [
      "Regla mnemotécnica de causas de acidosis metabólica hiperclorémica (anion gap normal): diarrea, acidosis tubular renal, uso de acetazolamida, entre otras — mientras que 'MUDPILES' agrupa las causas clásicas de anion gap elevado.",
      "Compruebe la compensación con Winter: 1.5 × 14 + 8 = 29 ± 2. La PaCO2 de 30 es la esperada, así que no hay un segundo trastorno. Corrija el anion gap si la albúmina es baja: súmele 2.5 por cada 1 g/dL por debajo de 4.",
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
    id: "NEFR-0008",
    especialidad: "Nefrología",
    tema: "Trastornos hidroelectrolíticos",
    nivel: "Avanzado",
    tipo: "Urgencias",
    enunciado: "Paciente con sodio sérico de 108 mEq/L, confusión y una convulsión reciente. Se decide corrección con solución salina hipertónica. ¿Cuál es la velocidad máxima de corrección recomendada para evitar el síndrome de desmielinización osmótica?",
    opciones: {
      A: "Corregir tan rápido como sea posible hasta normalizar el sodio en las primeras 6 horas",
      B: "Máximo 8-10 mEq/L en 24 horas, y 8 mEq/L si hay alto riesgo",
      C: "No corregir el sodio de forma activa; solo restricción hídrica, incluso con síntomas neurológicos graves",
      D: "Corregir al menos 20 mEq/L en las primeras 24 horas para revertir rápidamente los síntomas",
      E: "La velocidad de corrección no influye en el riesgo de complicaciones neurológicas",
    },
    respuestaCorrecta: "B",
    explicacion: "En hiponatremia severa sintomática, aunque se requiere corrección inicial activa (con solución salina hipertónica) para revertir los síntomas neurológicos agudos, la velocidad total de corrección debe limitarse a aproximadamente 8-10 mEq/L en las primeras 24 horas (con límites aún más estrictos en pacientes con factores de riesgo adicionales como alcoholismo, malnutrición o hepatopatía), para evitar el síndrome de desmielinización osmótica, una complicación neurológica grave y potencialmente irreversible asociada a corrección demasiado rápida de hiponatremia crónica.",
    justificacionDistractores: {
      A: "Corregir tan rápido como sea posible hasta normalizar el sodio expone a un riesgo alto de síndrome de desmielinización osmótica; el objetivo es revertir los síntomas agudos con un bolo inicial controlado, no normalizar completamente en horas.",
      C: "Con síntomas neurológicos graves (convulsión, confusión marcada), la sola restricción hídrica es insuficiente y peligrosamente lenta; se requiere corrección activa inicial con solución hipertónica.",
      D: "Una corrección de 20 mEq/L o más en 24 horas excede ampliamente el límite de seguridad recomendado y aumenta significativamente el riesgo de desmielinización osmótica.",
      E: "La velocidad de corrección es precisamente el factor determinante del riesgo de síndrome de desmielinización osmótica; una corrección excesivamente rápida es la causa principal reconocida de esta complicación.",
    },
    pearls: [
      "En hiponatremia sintomática grave, se usan bolos de solución salina hipertónica al 3% para lograr un aumento inicial rápido pero acotado del sodio (por ejemplo, 4-6 mEq/L) suficiente para revertir síntomas agudos, sin exceder el límite de 24 horas.",
      "Pauta de la guía europea: bolo de 150 mL de salino al 3% en 20 minutos, repetible hasta subir 5 mEq/L. Si se corrige demasiado, se baja de nuevo con dextrosa al 5% y desmopresina.",
      "El límite está en discusión. Un metaanálisis de 2025 asoció la corrección lenta con más mortalidad, pero con estudios observacionales. Un ensayo de 2026 no redujo muertes ni reingresos con una corrección dirigida. Las guías mantienen el límite, sobre todo con alcoholismo, desnutrición, hepatopatía o hipopotasemia.",
    ],
    referencias: [
      {
        guia: "Clinical Practice Guideline on Diagnosis and Treatment of Hyponatraemia",
        anio: 2014,
        organizacion: "European Society of Endocrinology / ESICM / ERA-EDTA",
      },
      {
        guia: "Correction Rates and Clinical Outcomes in Hospitalized Adults With Severe Hyponatremia: A Systematic Review and Meta-Analysis",
        organizacion: "JAMA Intern Med",
        anio: 2025,
        comentario: "DOI 10.1001/jamainternmed.2024.5981",
      },
      {
        guia: "A Randomized Trial of Targeted Hyponatremia Correction in Hospitalized Patients",
        organizacion: "NEJM Evid",
        anio: 2026,
        comentario: "DOI 10.1056/EVIDoa2500086",
      },
    ],
  },
  {
    id: "NEFR-0009",
    especialidad: "Nefrología",
    tema: "Glomerulonefritis postestreptocócica",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado: "Adolescente presenta, 2 semanas después de un cuadro de faringitis, edema periorbitario, hipertensión, hematuria macroscópica (orina 'color té' o 'coca-cola'), y disminución del complemento C3. ¿Cuál es el diagnóstico más probable y su evolución esperada?",
    opciones: {
      A: "Glomerulonefritis postestreptocócica; suele resolverse y el C3 se normaliza en 6-8 semanas",
      B: "Nefropatía por IgA; el C3 permanece bajo",
      C: "Glomerulonefritis postestreptocócica; suele progresar a diálisis",
      D: "Enfermedad de cambios mínimos; responde a corticoides",
      E: "Nefritis lúpica; exige inmunosupresión inmediata",
    },
    respuestaCorrecta: "A",
    explicacion: "El cuadro de síndrome nefrítico (edema, hipertensión, hematuria macroscópica) que aparece aproximadamente 1-3 semanas después de una infección estreptocócica (faringitis o, en otros casos, impétigo), junto con hipocomplementemia (C3 bajo), es característico de la glomerulonefritis postestreptocócica. En la mayoría de los casos, particularmente en niños, tiene un curso autolimitado con buen pronóstico, y el complemento C3 se normaliza en 6-8 semanas en cerca del 80% de los casos, lo cual es un dato útil para el seguimiento.",
    justificacionDistractores: {
      B: "La hematuria de la nefropatía por IgA aparece en los primeros días de la infección, y el complemento es normal.",
      C: "La mayoría se recupera, sobre todo los niños. En adultos el pronóstico es algo peor.",
      D: "Produce síndrome nefrótico sin hematuria macroscópica ni hipocomplementemia.",
      E: "Baja C3 y C4 y suele tener datos extrarrenales. En la postestreptocócica el C4 suele ser normal.",
    },
    pearls: [
      "La persistencia de hipocomplementemia más allá de 8 semanas debe hacer reconsiderar el diagnóstico y evaluar otras causas de glomerulonefritis asociadas a hipocomplementemia persistente, como la nefropatía por depósito de C3 o el lupus.",
    ],
    referencias: [
      {
        guia: "KDIGO 2021 Clinical Practice Guideline for the Management of Glomerular Diseases",
        anio: 2021,
        organizacion: "KDIGO",
      },
    ],
  },
  {
    id: "NEFR-0010",
    especialidad: "Nefrología",
    tema: "Enfermedad renal poliquística",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado: "Paciente de 35 años con antecedente familiar de enfermedad renal poliquística e hipertensión de reciente diagnóstico. La ecografía muestra múltiples quistes bilaterales en ambos riñones. ¿Cuál es el patrón de herencia más común de esta enfermedad, y qué manifestación extrarrenal debe investigarse activamente dado su potencial gravedad?",
    opciones: {
      A: "Autosómica dominante; aneurismas intracraneales",
      B: "Autosómica dominante; feocromocitoma",
      C: "Autosómica recesiva; fibrosis hepática congénita",
      D: "Ligada al X; hipoacusia neurosensorial",
      E: "Autosómica dominante; angiomiolipomas renales",
    },
    respuestaCorrecta: "A",
    explicacion: "La enfermedad renal poliquística autosómica dominante (ADPKD) es la forma más común de presentación en adultos y una de las causas hereditarias más frecuentes de enfermedad renal crónica. Según la guía KDIGO 2025 (la primera guía específica de esta sociedad sobre el tema), debe ofrecerse la búsqueda de aneurismas intracraneales con angiorresonancia, sobre todo a pacientes con antecedente familiar de aneurisma cerebral o hemorragia subaracnoidea, dado el riesgo aumentado de esta manifestación extrarrenal potencialmente catastrófica.",
    justificacionDistractores: {
      B: "El feocromocitoma se asocia a von Hippel-Lindau y a MEN 2.",
      C: "La forma recesiva se manifiesta en la infancia.",
      D: "Corresponde al síndrome de Alport.",
      E: "Son propios de la esclerosis tuberosa.",
    },
    pearls: [
      "El score PROPKD permite estratificar el riesgo de progresión a enfermedad renal terminal en pacientes con ADPKD, útil para individualizar el seguimiento y la consideración de tratamientos específicos que retrasan la progresión (como el tolvaptán en pacientes seleccionados de alto riesgo).",
    ],
    referencias: [
      {
        guia: "KDIGO 2025 Clinical Practice Guideline for the Evaluation, Management, and Treatment of Autosomal Dominant Polycystic Kidney Disease (ADPKD)",
        anio: 2025,
        organizacion: "KDIGO",
      },
    ],
  },
  {
    id: "NEFR-0011",
    especialidad: "Nefrología",
    tema: "Lesión renal asociada a contraste",
    nivel: "Intermedio",
    tipo: "Prevención",
    enunciado: "Paciente con enfermedad renal crónica (TFG estimada de 24 mL/min/1.73 m²), sin diálisis, euvolémico, necesita una tomografía con contraste intravenoso. ¿Cuál es la medida preventiva recomendada?",
    opciones: {
      A: "Hidratación con solución salina isotónica antes y después del estudio",
      B: "N-acetilcisteína oral el día previo",
      C: "Bicarbonato de sodio en lugar de solución salina",
      D: "Furosemida con hidratación forzada",
      E: "Hemodiálisis profiláctica tras el contraste",
    },
    respuestaCorrecta: "A",
    explicacion: "El consenso del American College of Radiology y la National Kidney Foundation indica profilaxis con solución salina isotónica cuando hay lesión renal aguda o la TFG es menor de 30 mL/min/1.73 m² sin diálisis. Entre 30 y 44 se decide caso por caso si hay otros factores de alto riesgo, y con 45 o más no hace falta. El mismo documento señala que el riesgo del contraste intravenoso se ha exagerado, así que no debe retrasarse un estudio que se necesita con urgencia.",
    justificacionDistractores: {
      B: "El ensayo PRESERVE no mostró beneficio.",
      C: "No es superior al salino isotónico (PRESERVE).",
      D: "Aumenta el riesgo de lesión renal por depleción de volumen.",
      E: "No previene la lesión renal y expone a riesgos innecesarios.",
    },
    pearls: [
      "Con TFG de 30 a 59, el ensayo AMACING no encontró ventaja de hidratar frente a no hacerlo.",
      "Suspenda AINE y otros nefrotóxicos y use el menor volumen de contraste posible.",
      "Metformina: se suspende al momento del estudio si la TFG es menor de 30 o hay lesión renal aguda, y se reinicia a las 48 horas si la función renal está estable.",
    ],
    referencias: [
      {
        guia: "Use of Intravenous Iodinated Contrast Media in Patients with Kidney Disease: Consensus Statements",
        organizacion: "ACR/National Kidney Foundation",
        anio: 2020,
        comentario: "DOI 10.1148/radiol.2019192094",
      },
    ],
  },
  {
    id: "NEFR-0012",
    especialidad: "Nefrología",
    tema: "Síndrome hepatorrenal",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado: "Paciente con cirrosis hepática avanzada y ascitis desarrolla deterioro progresivo de la función renal sin otra causa identificable (sin nefrotoxinas, sin obstrucción, sedimento urinario sin datos de daño estructural), que no mejora tras la expansión de volumen con albúmina y suspensión de diuréticos. ¿Cuál es el diagnóstico más probable, y cuál es el tratamiento farmacológico de primera línea?",
    opciones: {
      A: "Síndrome hepatorrenal; vasoconstrictor (terlipresina o norepinefrina) más albúmina",
      B: "Síndrome hepatorrenal; furosemida en infusión",
      C: "Necrosis tubular aguda; hemodiálisis precoz",
      D: "Lesión prerrenal; más cristaloides",
      E: "Síndrome hepatorrenal; TIPS de urgencia",
    },
    respuestaCorrecta: "A",
    explicacion: "El síndrome hepatorrenal es un diagnóstico de exclusión en un paciente con cirrosis avanzada y ascitis, que presenta deterioro de la función renal sin otra causa identificable (nefrotoxinas, obstrucción, enfermedad renal parenquimatosa intrínseca) y que no mejora con la expansión de volumen. El tratamiento farmacológico de primera línea combina un vasoconstrictor esplácnico (terlipresina cuando está disponible, o alternativas como midodrina con octreotide) junto con albúmina intravenosa, mientras se evalúa la posibilidad de trasplante hepático, que es el tratamiento definitivo.",
    justificacionDistractores: {
      B: "Los diuréticos empeoran la hipoperfusión renal y se suspenden.",
      C: "No hay choque ni nefrotóxicos y el sedimento es anodino. La diálisis se reserva para sus indicaciones habituales o como puente al trasplante.",
      D: "Ya no respondió a la expansión con albúmina.",
      E: "No es la primera línea, y suele estar contraindicado con bilirrubina alta o encefalopatía.",
    },
    pearls: [
      "El síndrome hepatorrenal refleja una disfunción circulatoria (vasodilatación esplácnica con vasoconstricción renal compensatoria) más que un daño estructural primario del riñón, lo que explica por qué puede ser reversible con el tratamiento vasoconstrictor apropiado o con el trasplante hepático.",
      "La terlipresina se evita si la saturación es menor de 90%, hay sobrecarga de volumen o falla hepática aguda sobre crónica grado 3, por riesgo de insuficiencia respiratoria. Midodrina con octreótida es la opción menos eficaz.",
      "Hay desacuerdo sobre la expansión previa. El consenso ADQI/ICA de 2024 valora la respuesta a las 24 horas. En un estudio posterior, cerca de un tercio de quienes no respondían a las 24 horas lo hizo a las 48, y varios expertos europeos siguen con 48 horas de albúmina.",
    ],
    referencias: [
      {
        guia: "AASLD Practice Guidance: Diagnosis, Evaluation, and Management of Ascites, Spontaneous Bacterial Peritonitis and Hepatorenal Syndrome",
        anio: 2021,
        organizacion: "AASLD",
      },
      {
        guia: "Acute kidney injury in patients with cirrhosis: ADQI and International Club of Ascites joint multidisciplinary consensus meeting",
        organizacion: "J Hepatol",
        anio: 2024,
        comentario: "DOI 10.1016/j.jhep.2024.03.031",
      },
    ],
  },
];

MedIntBankLoader.registrarLote(PREGUNTAS_NEFROLOGIA);
