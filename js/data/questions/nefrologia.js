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
 */

const PREGUNTAS_NEFROLOGIA = [
  {
    id: "NEFR-0001",
    especialidad: "Nefrología",
    tema: "Lesión renal aguda",
    nivel: "Básico",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente hospitalizado con creatinina basal de 0.9 mg/dL que asciende a 1.5 mg/dL en 48 horas, con diuresis de 0.4 mL/kg/h en las últimas 8 horas. ¿Cómo se clasifica este cuadro según los criterios KDIGO de lesión renal aguda?",
    opciones: {
      A: "No cumple criterios de lesión renal aguda, ya que la creatinina sigue dentro de rango de referencia normal",
      B: "Lesión renal aguda estadio 1, por el incremento de creatinina ≥0.3 mg/dL en 48 horas y/o el criterio de diuresis reducida",
      C: "Lesión renal aguda estadio 3, por definición al tratarse de un paciente hospitalizado",
      D: "Enfermedad renal crónica agudizada, sin poder clasificarse por criterios KDIGO de AKI",
      E: "No puede clasificarse sin conocer la tasa de filtración glomerular estimada",
    },
    respuestaCorrecta: "B",
    explicacion:
      "Los criterios KDIGO definen lesión renal aguda (AKI) estadio 1 como un incremento de creatinina sérica ≥0.3 mg/dL en 48 horas, o ≥1.5 veces el valor basal en 7 días, o diuresis <0.5 mL/kg/h durante 6-12 horas. Este paciente cumple ambos criterios (incremento de 0.6 mg/dL en 48 horas y oliguria), por lo que se clasifica como AKI estadio 1, independientemente de que la creatinina absoluta aún esté dentro del rango de referencia poblacional.",
    justificacionDistractores: {
      A: "El diagnóstico de AKI se basa en el cambio relativo o absoluto respecto al valor basal del paciente, no en un valor de corte poblacional fijo; un valor 'normal' en términos absolutos puede representar ya una lesión renal aguda significativa.",
      C: "El estadio 3 requiere un incremento mucho mayor (≥3 veces el basal, o creatinina ≥4 mg/dL, o inicio de terapia de reemplazo renal, o diuresis <0.3 mL/kg/h por ≥24h/anuria 12h); la hospitalización por sí sola no define el estadio.",
      D: "Los criterios KDIGO de AKI aplican directamente sobre cambios agudos de la función renal independientemente de si coexiste o no enfermedad renal crónica de base.",
      E: "Los criterios diagnósticos de AKI se basan en creatinina sérica y diuresis, no requieren TFG estimada para la clasificación inicial.",
    },
    pearls: [
      "Regla práctica: AKI estadio 1 = creatinina x1.5-1.9 del basal, o incremento ≥0.3 mg/dL en 48h, o diuresis <0.5 mL/kg/h por 6-12h.",
    ],
    referencias: [
      { guia: "KDIGO Clinical Practice Guideline for Acute Kidney Injury", anio: 2012, organizacion: "KDIGO" },
    ],
  },
  {
    id: "NEFR-0002",
    especialidad: "Nefrología",
    tema: "Lesión renal aguda",
    nivel: "Intermedio",
    tipo: "Interpretación",
    enunciado:
      "Paciente con lesión renal aguda tras un cuadro de deshidratación por vómitos y diarrea. Fracción excretada de sodio (FeNa) calculada en 0.8%, sodio urinario bajo, osmolaridad urinaria elevada. ¿Cuál es la categoría fisiopatológica más probable de esta lesión renal aguda?",
    opciones: {
      A: "AKI prerrenal (hipoperfusión renal con función tubular conservada)",
      B: "AKI renal intrínseca por necrosis tubular aguda",
      C: "AKI posrenal por obstrucción",
      D: "Glomerulonefritis rápidamente progresiva",
      E: "La FeNa no aporta información útil en este contexto clínico",
    },
    respuestaCorrecta: "A",
    explicacion:
      "Una FeNa menor a 1% en el contexto de lesión renal aguda oligúrica sugiere una causa prerrenal, donde los túbulos renales conservan su capacidad de reabsorber sodio de forma apropiada en respuesta a la hipoperfusión (por ejemplo, por depleción de volumen). Esto contrasta con la necrosis tubular aguda, donde el daño tubular impide la reabsorción adecuada de sodio, generando FeNa habitualmente >2%.",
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
      { guia: "KDIGO Clinical Practice Guideline for Acute Kidney Injury", anio: 2012, organizacion: "KDIGO" },
    ],
  },
  {
    id: "NEFR-0003",
    especialidad: "Nefrología",
    tema: "Enfermedad renal crónica",
    nivel: "Básico",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con TFG estimada de 42 mL/min/1.73m² sostenida por más de 3 meses, y relación albúmina/creatinina urinaria de 250 mg/g. Según la clasificación KDIGO por categorías CGA (Causa-TFG-Albuminuria), ¿cómo se clasifica la categoría de TFG y de albuminuria de este paciente?",
    opciones: {
      A: "TFG categoría G2, albuminuria categoría A1 (riesgo bajo)",
      B: "TFG categoría G3b, albuminuria categoría A2 (riesgo alto)",
      C: "TFG categoría G4, albuminuria categoría A2 (riesgo moderado)",
      D: "TFG categoría G1, albuminuria categoría A3",
      E: "No puede clasificarse sin una segunda medición confirmatoria en al menos 3 meses",
    },
    respuestaCorrecta: "B",
    explicacion:
      "Con TFG de 42 mL/min/1.73m², el paciente se ubica en la categoría G3b (TFG 30-44 mL/min/1.73m²). Con relación albúmina/creatinina de 250 mg/g, dentro del rango 30-300 mg/g, corresponde a la categoría A2 (albuminuria moderadamente aumentada). La clasificación completa es G3b/A2, que en el mapa de riesgo KDIGO por colores corresponde a riesgo alto (naranja) de progresión renal y eventos cardiovasculares.",
    justificacionDistractores: {
      A: "G2 corresponde a TFG 60-89 mL/min/1.73m², muy por encima del valor de este paciente (42); A1 corresponde a albuminuria <30 mg/g, muy por debajo del valor reportado (250 mg/g).",
      C: "G4 corresponde a TFG 15-29 mL/min/1.73m², inferior al valor de este paciente; aunque A2 sí es la categoría de albuminuria correcta, la categoría de TFG asignada aquí es incorrecta.",
      D: "G1 corresponde a TFG ≥90 mL/min/1.73m² con daño renal, muy alejado del valor de 42; A3 (>300 mg/g) tampoco corresponde al valor de 250 mg/g reportado.",
      E: "Aunque la definición de ERC requiere cronicidad de al menos 3 meses (que el enunciado ya especifica que se cumple), la clasificación CGA se aplica una vez confirmada la cronicidad, no requiere una tercera medición adicional para clasificar.",
    },
    pearls: [
      "El sistema CGA (Causa-TFG-Albuminuria) de KDIGO reemplaza la clasificación antigua basada solo en TFG; el riesgo de progresión y eventos cardiovasculares depende de la combinación de ambos ejes, no de la TFG aislada.",
    ],
    referencias: [
      { guia: "KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease", anio: 2024, organizacion: "KDIGO" },
    ],
  },
  {
    id: "NEFR-0004",
    especialidad: "Nefrología",
    tema: "Enfermedad renal crónica",
    nivel: "Intermedio",
    tipo: "Tratamiento",
    enunciado:
      "Paciente con enfermedad renal crónica (TFG 55 mL/min/1.73m²), diabetes tipo 2, y albuminuria de 450 mg/g, ya en tratamiento con un IECA a dosis máxima tolerada. ¿Cuál es la clase farmacológica adicional con recomendación fuerte para reducir progresión de la ERC y riesgo cardiovascular en este perfil?",
    opciones: {
      A: "Inhibidor de SGLT2, dado su beneficio demostrado en reducir progresión de ERC y eventos cardiovasculares en este contexto, con o sin diabetes",
      B: "Doble bloqueo del sistema renina-angiotensina, agregando un ARB al IECA ya indicado",
      C: "Antiinflamatorio no esteroideo a dosis bajas para reducir la proteinuria",
      D: "Suspender el IECA por el riesgo de hiperkalemia en ERC",
      E: "Diurético de asa en dosis alta como estrategia principal de nefroprotección",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La guía KDIGO 2024 recomienda el uso de inhibidores de SGLT2 en pacientes con ERC y proteinuria significativa, con o sin diabetes, dado el beneficio demostrado en reducir la progresión de la enfermedad renal, los eventos cardiovasculares y la mortalidad, siempre que la TFG esté dentro del rango de indicación. En pacientes con albuminuria elevada pese a IECA/ARB en dosis máxima, la finerenona (antagonista no esteroideo del receptor de mineralocorticoides) es otra opción con evidencia específica en diabetes.",
    justificacionDistractores: {
      B: "El doble bloqueo IECA + ARB está contraindicado por evidencia de mayor riesgo de hiperkalemia y deterioro renal agudo sin beneficio adicional comprobado; no es una estrategia recomendada.",
      C: "Los AINE están relativamente contraindicados en ERC por su potencial nefrotóxico y de retención de sodio; no se usan como estrategia de reducción de proteinuria.",
      D: "El IECA es parte del pilar terapéutico en ERC con albuminuria; se debe monitorizar el potasio, pero suspenderlo de rutina por 'riesgo de hiperkalemia' sin evidencia de hiperkalemia real no está indicado.",
      E: "Los diuréticos de asa manejan la sobrecarga de volumen sintomática pero no son la estrategia principal de nefroprotección farmacológica en este contexto.",
    },
    pearls: [
      "El pilar actual de nefroprotección en ERC con albuminuria significativa incluye: IECA/ARB (no ambos), iSGLT2, y en diabetes con albuminuria persistente pese a lo anterior, considerar finerenona.",
    ],
    referencias: [
      { guia: "KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease", anio: 2024, organizacion: "KDIGO" },
    ],
  },
  {
    id: "NEFR-0005",
    especialidad: "Nefrología",
    tema: "Síndrome nefrótico y nefrítico",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con edema periorbitario y de miembros inferiores, proteinuria de 5.2 g/día, albúmina sérica de 2.1 g/dL, e hiperlipidemia. Sin hematuria significativa ni hipertensión marcada. ¿Qué síndrome clínico corresponde a esta presentación?",
    opciones: {
      A: "Síndrome nefrítico agudo",
      B: "Síndrome nefrótico",
      C: "Lesión renal aguda prerrenal",
      D: "Pielonefritis aguda",
      E: "Nefrolitiasis complicada",
    },
    respuestaCorrecta: "B",
    explicacion:
      "La tétrada de proteinuria masiva (>3.5 g/día), hipoalbuminemia, edema e hiperlipidemia define el síndrome nefrótico, sin las características típicas del síndrome nefrítico (hematuria, hipertensión, oliguria, insuficiencia renal aguda con sedimento activo).",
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
      { guia: "KDIGO 2021 Clinical Practice Guideline for the Management of Glomerular Diseases", anio: 2021, organizacion: "KDIGO" },
    ],
  },
  {
    id: "NEFR-0006",
    especialidad: "Nefrología",
    tema: "Nefrolitiasis",
    nivel: "Básico",
    tipo: "Urgencias",
    enunciado:
      "Paciente con dolor cólico intenso en flanco derecho irradiado a ingle, náuseas y hematuria microscópica. TAC sin contraste confirma litiasis ureteral de 4 mm sin signos de infección ni obstrucción severa. ¿Cuál es el manejo inicial más apropiado?",
    opciones: {
      A: "Manejo conservador con analgesia (AINE de primera línea), hidratación adecuada y terapia expulsiva médica (por ejemplo, tamsulosina), dado el tamaño pequeño del cálculo",
      B: "Litotricia extracorpórea inmediata sin período de manejo expectante",
      C: "Ureteroscopia de urgencia independientemente del tamaño del cálculo",
      D: "Nefrostomía percutánea de urgencia",
      E: "Antibióticos empíricos de amplio espectro como tratamiento principal, sin manejo analgésico dirigido",
    },
    respuestaCorrecta: "A",
    explicacion:
      "Los cálculos ureterales pequeños (generalmente ≤10 mm, con mayor probabilidad de expulsión espontánea cuanto menor el tamaño) sin signos de infección, obstrucción severa o deterioro de la función renal se manejan inicialmente de forma conservadora: analgesia (los AINE son de primera línea salvo contraindicación), hidratación, y terapia expulsiva médica con un alfa-bloqueante como tamsulosina, que facilita el paso del cálculo.",
    justificacionDistractores: {
      B: "La litotricia u otros procedimientos intervencionistas se reservan para cálculos que no progresan con manejo conservador, son de mayor tamaño, o generan complicaciones; no son la primera línea para un cálculo pequeño no complicado.",
      C: "La ureteroscopia de urgencia se reserva para casos con obstrucción significativa, infección asociada (urosepsis obstructiva, una emergencia urológica), o fracaso del manejo conservador, no para todo cálculo independientemente de su tamaño.",
      D: "La nefrostomía percutánea de urgencia se indica en obstrucción severa con infección (pionefrosis) que requiere derivación urinaria urgente; no hay datos de infección en este caso.",
      E: "No hay evidencia de infección urinaria en el caso descrito (no se mencionan fiebre, piuria, ni datos de sepsis); los antibióticos empíricos no son el manejo principal de una litiasis no complicada.",
    },
    pearls: [
      "La probabilidad de expulsión espontánea disminuye significativamente con cálculos mayores a 6-7 mm; la presencia de fiebre o signos de infección con obstrucción convierte el cuadro en una urgencia urológica que requiere derivación urgente.",
    ],
    referencias: [
      { guia: "EAU Guidelines on Urolithiasis", anio: 2024, organizacion: "European Association of Urology" },
    ],
  },
  {
    id: "NEFR-0007",
    especialidad: "Nefrología",
    tema: "Trastornos ácido-base",
    nivel: "Avanzado",
    tipo: "Interpretación",
    enunciado:
      "Paciente con diarrea profusa de varios días presenta gasometría arterial: pH 7.28, PaCO2 30 mmHg, bicarbonato 14 mEq/L. Sodio sérico 138 mEq/L, cloro 112 mEq/L. ¿Cuál es el trastorno ácido-base primario y el anion gap calculado?",
    opciones: {
      A: "Acidosis metabólica con anion gap elevado, sugestiva de cetoacidosis",
      B: "Acidosis metabólica con anion gap normal (hiperclorémica), consistente con pérdida gastrointestinal de bicarbonato",
      C: "Alcalosis metabólica compensada",
      D: "Acidosis respiratoria primaria con compensación metabólica",
      E: "Trastorno mixto que no puede determinarse con los datos proporcionados",
    },
    respuestaCorrecta: "B",
    explicacion:
      "El anion gap se calcula como Na⁺ - (Cl⁻ + HCO3⁻) = 138 - (112 + 14) = 12, dentro del rango normal (8-12 aproximadamente). Esto define una acidosis metabólica con anion gap normal (hiperclorémica), consistente con la pérdida de bicarbonato por vía gastrointestinal (diarrea), donde el organismo retiene cloro para mantener la electroneutralidad, a diferencia de la acidosis con anion gap elevado donde se acumulan aniones no medidos.",
    justificacionDistractores: {
      A: "La cetoacidosis y otras causas de acidosis con anion gap elevado (láctico, tóxicos, uremia) muestran un anion gap aumentado (>12-14), no el valor normal calculado en este caso.",
      C: "El pH de 7.28 confirma acidosis, no alcalosis; el bicarbonato bajo (14 mEq/L) es primario, consistente con acidosis metabólica, no una compensación de un trastorno alcalótico.",
      D: "La PaCO2 está baja (30 mmHg), lo cual es la respuesta compensatoria esperada (hiperventilación) ante una acidosis metabólica primaria, no el trastorno primario en sí mismo.",
      E: "Los datos proporcionados son suficientes para calcular el anion gap y determinar el trastorno primario; no hay elementos que sugieran un segundo trastorno independiente superpuesto.",
    },
    pearls: [
      "Regla mnemotécnica de causas de acidosis metabólica hiperclorémica (anion gap normal): diarrea, acidosis tubular renal, uso de acetazolamida, entre otras — mientras que 'MUDPILES' agrupa las causas clásicas de anion gap elevado.",
    ],
    referencias: [
      { guia: "Physiological Approach to Assessment of Acid-Base Disturbances", anio: 2014, organizacion: "New England Journal of Medicine" },
    ],
  },
  {
    id: "NEFR-0008",
    especialidad: "Nefrología",
    tema: "Trastornos hidroelectrolíticos",
    nivel: "Avanzado",
    tipo: "Urgencias",
    enunciado:
      "Paciente con sodio sérico de 108 mEq/L, confusión y una convulsión reciente. Se decide corrección con solución salina hipertónica. ¿Cuál es la velocidad máxima de corrección recomendada para evitar el síndrome de desmielinización osmótica?",
    opciones: {
      A: "Corregir tan rápido como sea posible hasta normalizar el sodio en las primeras 6 horas",
      B: "Limitar la corrección a un máximo de aproximadamente 8-10 mEq/L en las primeras 24 horas (con límites más estrictos en pacientes de alto riesgo)",
      C: "No corregir el sodio de forma activa; solo restricción hídrica, incluso con síntomas neurológicos graves",
      D: "Corregir al menos 20 mEq/L en las primeras 24 horas para revertir rápidamente los síntomas",
      E: "La velocidad de corrección no influye en el riesgo de complicaciones neurológicas",
    },
    respuestaCorrecta: "B",
    explicacion:
      "En hiponatremia severa sintomática, aunque se requiere corrección inicial activa (con solución salina hipertónica) para revertir los síntomas neurológicos agudos, la velocidad total de corrección debe limitarse a aproximadamente 8-10 mEq/L en las primeras 24 horas (con límites aún más estrictos en pacientes con factores de riesgo adicionales como alcoholismo, malnutrición o hepatopatía), para evitar el síndrome de desmielinización osmótica, una complicación neurológica grave y potencialmente irreversible asociada a corrección demasiado rápida de hiponatremia crónica.",
    justificacionDistractores: {
      A: "Corregir tan rápido como sea posible hasta normalizar el sodio expone a un riesgo alto de síndrome de desmielinización osmótica; el objetivo es revertir los síntomas agudos con un bolo inicial controlado, no normalizar completamente en horas.",
      C: "Con síntomas neurológicos graves (convulsión, confusión marcada), la sola restricción hídrica es insuficiente y peligrosamente lenta; se requiere corrección activa inicial con solución hipertónica.",
      D: "Una corrección de 20 mEq/L o más en 24 horas excede ampliamente el límite de seguridad recomendado y aumenta significativamente el riesgo de desmielinización osmótica.",
      E: "La velocidad de corrección es precisamente el factor determinante del riesgo de síndrome de desmielinización osmótica; una corrección excesivamente rápida es la causa principal reconocida de esta complicación.",
    },
    pearls: [
      "En hiponatremia sintomática grave, se usan bolos de solución salina hipertónica al 3% para lograr un aumento inicial rápido pero acotado del sodio (por ejemplo, 4-6 mEq/L) suficiente para revertir síntomas agudos, sin exceder el límite de 24 horas.",
    ],
    referencias: [
      { guia: "Clinical Practice Guideline on Diagnosis and Treatment of Hyponatraemia", anio: 2014, organizacion: "European Society of Endocrinology / ESICM / ERA-EDTA" },
    ],
  },
  {
    id: "NEFR-0009",
    especialidad: "Nefrología",
    tema: "Glomerulonefritis postestreptocócica",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Niño/adulto joven presenta, 2 semanas después de un cuadro de faringitis, edema periorbitario, hipertensión, hematuria macroscópica (orina 'color té' o 'coca-cola'), y disminución del complemento C3. ¿Cuál es el diagnóstico más probable y su evolución esperada?",
    opciones: {
      A: "Glomerulonefritis postestreptocócica; generalmente tiene un curso autolimitado con buen pronóstico en la mayoría de los casos, particularmente en niños, con normalización del complemento C3 en aproximadamente 6-8 semanas",
      B: "Síndrome nefrótico de cambios mínimos, que característicamente no se asocia a hipocomplementemia ni al antecedente de faringitis reciente",
      C: "El intervalo de 2 semanas entre la faringitis y los síntomas renales descarta cualquier relación causal entre ambos eventos",
      D: "La glomerulonefritis postestreptocócica requiere tratamiento con inmunosupresión agresiva de por vida en todos los casos",
      E: "La hematuria macroscópica en este contexto siempre indica progresión inevitable a enfermedad renal terminal",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El cuadro de síndrome nefrítico (edema, hipertensión, hematuria macroscópica) que aparece aproximadamente 1-3 semanas después de una infección estreptocócica (faringitis o, en otros casos, impétigo), junto con hipocomplementemia (C3 bajo), es característico de la glomerulonefritis postestreptocócica. En la mayoría de los casos, particularmente en niños, tiene un curso autolimitado con buen pronóstico, y el complemento C3 típicamente se normaliza en 6-8 semanas, lo cual es un dato útil para el seguimiento.",
    justificacionDistractores: {
      B: "El síndrome de cambios mínimos se presenta típicamente como síndrome nefrótico (proteinuria masiva) sin las características de síndrome nefrítico ni el patrón de hipocomplementemia asociado a infección previa descritos en este caso.",
      C: "El intervalo de 1-3 semanas entre la infección estreptocócica (particularmente faríngea) y la aparición de los síntomas renales es precisamente el patrón temporal característico y esperado de la glomerulonefritis postestreptocócica, reflejando el tiempo necesario para la formación y depósito de inmunocomplejos.",
      D: "La mayoría de los casos de glomerulonefritis postestreptocócica, especialmente en niños, se manejan con tratamiento de soporte (control de la presión arterial y el edema) sin requerir inmunosupresión agresiva; esta última se reserva para casos con curso atípico o progresión hacia glomerulonefritis rápidamente progresiva.",
      E: "La mayoría de los casos, especialmente en la población pediátrica, tienen un pronóstico favorable con recuperación completa de la función renal, sin progresión a enfermedad renal terminal; el pronóstico es menos favorable en adultos, pero no es la evolución 'inevitable' descrita.",
    },
    pearls: [
      "La persistencia de hipocomplementemia más allá de 8 semanas debe hacer reconsiderar el diagnóstico y evaluar otras causas de glomerulonefritis asociadas a hipocomplementemia persistente, como la nefropatía por depósito de C3 o el lupus.",
    ],
    referencias: [
      { guia: "KDIGO 2021 Clinical Practice Guideline for the Management of Glomerular Diseases", anio: 2021, organizacion: "KDIGO" },
    ],
  },
  {
    id: "NEFR-0010",
    especialidad: "Nefrología",
    tema: "Enfermedad renal poliquística",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente de 35 años con antecedente familiar de enfermedad renal poliquística e hipertensión de reciente diagnóstico. La ecografía muestra múltiples quistes bilaterales en ambos riñones. ¿Cuál es el patrón de herencia más común de esta enfermedad, y qué manifestación extrarrenal debe investigarse activamente dado su potencial gravedad?",
    opciones: {
      A: "Herencia autosómica dominante (la forma más común en adultos); deben investigarse los aneurismas intracraneales, particularmente en pacientes con antecedente familiar de aneurisma o hemorragia subaracnoidea, dado el riesgo aumentado de esta complicación potencialmente catastrófica",
      B: "Herencia autosómica recesiva exclusivamente, sin ninguna otra forma de presentación posible en adultos",
      C: "La enfermedad renal poliquística nunca tiene manifestaciones extrarrenales relevantes que ameriten investigación adicional",
      D: "El control de la presión arterial no tiene ninguna relevancia en el manejo de esta enfermedad",
      E: "El diagnóstico de enfermedad renal poliquística descarta por completo la posibilidad de progresión a enfermedad renal terminal",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La enfermedad renal poliquística autosómica dominante (ADPKD) es la forma más común de presentación en adultos y una de las causas hereditarias más frecuentes de enfermedad renal crónica. Según la guía KDIGO 2025 (la primera guía específica de esta sociedad sobre el tema), debe investigarse activamente la presencia de aneurismas intracraneales mediante estudios de imagen, particularmente en pacientes con antecedente familiar de aneurisma cerebral o hemorragia subaracnoidea, dado el riesgo aumentado de esta manifestación extrarrenal potencialmente catastrófica.",
    justificacionDistractores: {
      B: "Aunque existe una forma autosómica recesiva de la enfermedad (que típicamente se presenta en la infancia con un curso más grave), la forma autosómica dominante es la más común en la presentación en adultos, como en este caso.",
      C: "La enfermedad renal poliquística sí tiene manifestaciones extrarrenales relevantes bien documentadas, incluyendo quistes hepáticos, aneurismas intracraneales, y anomalías valvulares cardiacas, entre otras, que ameritan consideración en el manejo integral del paciente.",
      D: "El control estricto de la presión arterial es un componente fundamental del manejo en la enfermedad renal poliquística, ya que la hipertensión contribuye a la progresión del daño renal y al riesgo cardiovascular asociado.",
      E: "La enfermedad renal poliquística autosómica dominante es una causa reconocida de progresión a enfermedad renal terminal en un porcentaje significativo de pacientes a lo largo de su vida, no descarta esa posibilidad.",
    },
    pearls: [
      "El score PROPKD permite estratificar el riesgo de progresión a enfermedad renal terminal en pacientes con ADPKD, útil para individualizar el seguimiento y la consideración de tratamientos específicos que retrasan la progresión (como el tolvaptán en pacientes seleccionados de alto riesgo).",
    ],
    referencias: [
      { guia: "KDIGO 2025 Clinical Practice Guideline for the Evaluation, Management, and Treatment of Autosomal Dominant Polycystic Kidney Disease (ADPKD)", anio: 2025, organizacion: "KDIGO" },
    ],
  },
  {
    id: "NEFR-0011",
    especialidad: "Nefrología",
    tema: "Nefropatía inducida por contraste",
    nivel: "Intermedio",
    tipo: "Prevención",
    enunciado:
      "Paciente con enfermedad renal crónica (TFG 35 mL/min/1.73m²) requiere una tomografía computarizada con contraste intravenoso para evaluación de una sospecha de patología abdominal. ¿Cuál es la medida preventiva más consistentemente respaldada para reducir el riesgo de nefropatía inducida por contraste en este paciente?",
    opciones: {
      A: "Hidratación intravenosa periprocedimiento (habitualmente con solución salina isotónica, iniciada varias horas antes y continuada después del procedimiento), que sigue siendo la medida preventiva individual más efectiva y consistentemente respaldada",
      B: "Administrar el doble de la dosis habitual de contraste para 'diluir' el efecto nefrotóxico, lo cual reduciría el riesgo",
      C: "No existe ninguna medida preventiva efectiva contra la nefropatía inducida por contraste en pacientes con enfermedad renal crónica",
      D: "Los estudios con contraste están absolutamente contraindicados en todo paciente con cualquier grado de enfermedad renal crónica, sin excepción",
      E: "La administración de dosis altas de un diurético de asa antes del procedimiento es la medida preventiva más efectiva y respaldada",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La hidratación intravenosa periprocedimiento (típicamente con solución salina isotónica, iniciada antes del procedimiento y continuada después) sigue siendo la medida preventiva individual más efectiva y consistentemente respaldada para reducir el riesgo de nefropatía inducida por contraste en pacientes con función renal disminuida que requieren estudios con contraste yodado intravenoso.",
    justificacionDistractores: {
      B: "Aumentar la dosis de contraste no reduce el riesgo de nefrotoxicidad; de hecho, un mayor volumen de contraste se asocia a mayor riesgo de nefropatía inducida por contraste, no a un efecto protector por dilución.",
      C: "La hidratación adecuada sí ha demostrado consistentemente reducir el riesgo de nefropatía inducida por contraste; no es correcto afirmar que no existe ninguna medida preventiva efectiva.",
      D: "Los estudios con contraste no están absolutamente contraindicados en todo paciente con ERC; la decisión debe individualizarse considerando el beneficio diagnóstico frente al riesgo, implementando medidas preventivas apropiadas cuando el estudio es necesario.",
      E: "Los diuréticos de asa en dosis altas antes del procedimiento no han demostrado ser una medida preventiva efectiva contra la nefropatía por contraste, y de hecho podrían ser contraproducentes al causar depleción de volumen.",
    },
    pearls: [
      "Usar el menor volumen posible de contraste necesario para obtener un estudio diagnóstico adecuado es otro principio importante en la prevención de nefropatía inducida por contraste, junto con la hidratación adecuada.",
    ],
    referencias: [
      { guia: "KDIGO Clinical Practice Guideline for Acute Kidney Injury", anio: 2012, organizacion: "KDIGO" },
    ],
  },
  {
    id: "NEFR-0012",
    especialidad: "Nefrología",
    tema: "Síndrome hepatorrenal",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con cirrosis hepática avanzada y ascitis desarrolla deterioro progresivo de la función renal sin otra causa identificable (sin nefrotoxinas, sin obstrucción, sedimento urinario sin datos de daño estructural), que no mejora tras la expansión de volumen con albúmina y suspensión de diuréticos. ¿Cuál es el diagnóstico más probable, y cuál es el tratamiento farmacológico de primera línea?",
    opciones: {
      A: "Síndrome hepatorrenal; el tratamiento de primera línea combina un vasoconstrictor (como terlipresina, cuando esté disponible, u otras alternativas como midodrina combinada con octreotide) junto con albúmina intravenosa, mientras se evalúa a la brevedad la posibilidad de trasplante hepático como tratamiento definitivo",
      B: "Necrosis tubular aguda por nefrotoxinas, que se descarta automáticamente por la ausencia de exposición a nefrotoxinas conocidas, sin necesidad de otros criterios diagnósticos",
      C: "El síndrome hepatorrenal se diagnostica exclusivamente por biopsia renal en todos los casos",
      D: "La diálisis es el único tratamiento posible del síndrome hepatorrenal, sin ningún rol para el tratamiento farmacológico",
      E: "El síndrome hepatorrenal no tiene ninguna relación con la severidad de la enfermedad hepática subyacente",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El síndrome hepatorrenal es un diagnóstico de exclusión en un paciente con cirrosis avanzada y ascitis, que presenta deterioro de la función renal sin otra causa identificable (nefrotoxinas, obstrucción, enfermedad renal parenquimatosa intrínseca) y que no mejora con la expansión de volumen. El tratamiento farmacológico de primera línea combina un vasoconstrictor esplácnico (terlipresina cuando está disponible, o alternativas como midodrina con octreotide) junto con albúmina intravenosa, mientras se evalúa la posibilidad de trasplante hepático, que es el tratamiento definitivo.",
    justificacionDistractores: {
      B: "El diagnóstico de síndrome hepatorrenal requiere cumplir criterios específicos de exclusión (no solo ausencia de nefrotoxinas), incluyendo la falta de mejoría tras la expansión de volumen con albúmina y la ausencia de otras causas identificables de daño renal, como ya se describe en el caso.",
      C: "El diagnóstico de síndrome hepatorrenal es clínico, basado en criterios establecidos (deterioro renal progresivo, ausencia de otras causas, falta de respuesta a expansión de volumen), no requiere biopsia renal de rutina para su confirmación.",
      D: "Existe tratamiento farmacológico específico de primera línea (vasoconstrictores más albúmina) para el síndrome hepatorrenal antes de considerar diálisis, que se reserva como medida de soporte en casos refractarios o como puente a trasplante.",
      E: "El síndrome hepatorrenal está directamente relacionado con la severidad de la disfunción hepática subyacente y la hipertensión portal, siendo una complicación de la cirrosis avanzada con ascitis, reflejando el grado de disfunción circulatoria asociada.",
    },
    pearls: [
      "El síndrome hepatorrenal refleja una disfunción circulatoria (vasodilatación esplácnica con vasoconstricción renal compensatoria) más que un daño estructural primario del riñón, lo que explica por qué puede ser reversible con el tratamiento vasoconstrictor apropiado o con el trasplante hepático.",
    ],
    referencias: [
      { guia: "AASLD Practice Guidance: Diagnosis, Evaluation, and Management of Ascites, Spontaneous Bacterial Peritonitis and Hepatorenal Syndrome", anio: 2021, organizacion: "AASLD" },
    ],
  },
];

MedIntBankLoader.registrarLote(PREGUNTAS_NEFROLOGIA);
