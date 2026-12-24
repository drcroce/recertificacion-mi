/**
 * data/questions/endocrinologia.js
 * ------------------------------------------------------------------
 * Lote 1 de Endocrinología — 15 preguntas.
 * Temas seleccionados por relevancia en exámenes de recertificación
 * internacionales: diabetes (diagnóstico, metas, urgencias),
 * patología tiroidea, patología suprarrenal, metabolismo óseo y
 * mineral — consistentemente el núcleo de los blueprints de Medicina
 * Interna en ABIM, MRCP y boards regionales.
 *
 * Referencias vigentes al momento de escribir este lote (julio 2026):
 * ADA Standards of Care in Diabetes 2026, ATA (nódulo tiroideo 2015,
 * hipertiroidismo 2016), Endocrine Society (insuficiencia suprarrenal
 * 2016, Cushing 2021, osteoporosis 2020), Fourth International
 * Workshop on Primary Hyperparathyroidism 2022.
 * ------------------------------------------------------------------
  * Revisión de contenido: diciembre de 2026.
 */

const PREGUNTAS_ENDOCRINOLOGIA = [
  {
    id: "ENDO-0001",
    especialidad: "Endocrinología",
    tema: "Diabetes mellitus tipo 2",
    nivel: "Básico",
    tipo: "Tratamiento",
    enunciado: "Paciente de 60 años con diabetes tipo 2 recién diagnosticada, sin enfermedad cardiovascular ni renal conocida, HbA1c de 7.8%. ¿Cuál es la meta general de HbA1c recomendada para la mayoría de los adultos no gestantes con diabetes, según el enfoque individualizado actual?",
    opciones: {
      A: "Menor a 6.0%, de forma estricta en todos los pacientes",
      B: "Menor a 7.0%, individualizada según edad, comorbilidades y riesgo de hipoglucemia",
      C: "Menor a 9.0% en todos los casos, para minimizar riesgo de hipoglucemia",
      D: "No existe una meta de HbA1c; solo se controla la glucemia capilar",
      E: "Menor a 8.5% de forma universal para todos los adultos",
    },
    respuestaCorrecta: "B",
    explicacion: "La meta general de HbA1c para la mayoría de los adultos no gestantes es menor a 7.0%, pero debe individualizarse: una meta menor de 6.5% puede ser apropiada en personas con buena salud y bajo riesgo con el tratamiento, y se acepta hasta 8% cuando la salud es compleja o la expectativa de vida es limitada.",
    justificacionDistractores: {
      A: "Una meta tan estricta (<6.0%) de forma universal aumenta significativamente el riesgo de hipoglucemia sin beneficio adicional claro para la mayoría de los pacientes.",
      C: "Una meta tan laxa (<9.0%) para todos los pacientes no refleja el enfoque individualizado y expone a mayor riesgo de complicaciones microvasculares en pacientes que podrían tolerar un control más estricto.",
      D: "La HbA1c sigue siendo el estándar para evaluar control glucémico a mediano plazo; no se reemplaza por la glucemia capilar aislada, aunque el monitoreo continuo de glucosa aporta información complementaria.",
      E: "La ADA no propone 8.5% como meta. En adultos mayores con salud compleja usa menos de 8.0%.",
    },
    pearls: [
      "La individualización de metas de HbA1c considera: duración de la diabetes, expectativa de vida, comorbilidades, riesgo de hipoglucemia y preferencias del paciente.",
      "Adultos mayores, ADA 2027: sanos, menor de 7.0-7.5%; salud compleja, menor de 8.0%; salud muy deteriorada, no guiarse por la HbA1c y evitar hipoglucemia e hiperglucemia sintomática.",
    ],
    referencias: [
      {
        guia: "Standards of Care in Diabetes—2027",
        anio: 2027,
        organizacion: "ADA",
        comentario: "Publicados el 14 de diciembre de 2026.",
      },
    ],
  },
  {
    id: "ENDO-0002",
    especialidad: "Endocrinología",
    tema: "Diabetes mellitus tipo 2",
    nivel: "Intermedio",
    tipo: "Farmacología",
    enunciado: "Paciente de 64 años con diabetes tipo 2 y enfermedad cardiovascular aterosclerótica establecida (infarto previo). Actualmente en metformina con control glucémico subóptimo. ¿Cuál es la clase de fármaco a agregar con mayor evidencia de beneficio cardiovascular en este contexto?",
    opciones: {
      A: "Sulfonilurea",
      B: "Inhibidor de DPP-4",
      C: "Agonista de GLP-1 o inhibidor de SGLT2 con beneficio cardiovascular demostrado",
      D: "Tiazolidinediona",
      E: "Insulina basal como primera opción independientemente del perfil cardiovascular",
    },
    respuestaCorrecta: "C",
    explicacion: "En pacientes con diabetes tipo 2 y enfermedad cardiovascular aterosclerótica establecida, la guía ADA recomienda agregar un agonista del receptor de GLP-1 o un inhibidor de SGLT2 con beneficio cardiovascular comprobado, independientemente del nivel de HbA1c, porque estas clases han demostrado reducción de eventos cardiovasculares mayores y, en el caso de los iSGLT2, también de hospitalización por insuficiencia cardiaca y progresión de enfermedad renal.",
    justificacionDistractores: {
      A: "Las sulfonilureas no han demostrado beneficio cardiovascular y se asocian a mayor riesgo de hipoglucemia; no son la opción de mayor evidencia en este contexto.",
      B: "Los inhibidores de DPP-4 son neutros desde el punto de vista cardiovascular (no reducen eventos), a diferencia de los GLP-1 RA y algunos iSGLT2.",
      D: "Las tiazolidinedionas pueden empeorar la insuficiencia cardiaca por retención de líquidos, lo cual es particularmente problemático en un paciente con enfermedad cardiovascular establecida.",
      E: "La insulina no es la primera opción para agregar en este perfil específico; las clases con beneficio cardiovascular comprobado se priorizan antes de intensificar con insulina, salvo necesidad de control glucémico urgente.",
    },
    pearls: [
      "En diabetes tipo 2 con ECV establecida, la elección del segundo fármaco se guía por el perfil de riesgo del paciente (cardiovascular, renal, insuficiencia cardiaca) y no solo por la HbA1c.",
    ],
    referencias: [
      {
        guia: "Standards of Care in Diabetes—2027",
        anio: 2027,
        organizacion: "ADA",
        comentario: "Publicados el 14 de diciembre de 2026.",
      },
    ],
  },
  {
    id: "ENDO-0003",
    especialidad: "Endocrinología",
    tema: "Cetoacidosis diabética",
    nivel: "Avanzado",
    tipo: "Urgencias",
    enunciado: "Paciente con diabetes tipo 1 acude con glucemia de 480 mg/dL, pH arterial 7.15, bicarbonato de 10 mEq/L y cetonas positivas en orina. Potasio sérico inicial: 3.2 mEq/L. ¿Cuál es el primer paso en el manejo, antes de iniciar insulina intravenosa?",
    opciones: {
      A: "Iniciar insulina intravenosa en bolo de inmediato, sin importar el potasio sérico",
      B: "Hidratar y reponer potasio, y retrasar la insulina hasta que el potasio llegue a 3.5 mEq/L",
      C: "Administrar bicarbonato de sodio intravenoso para corregir la acidosis antes de cualquier otra medida",
      D: "Iniciar diálisis de urgencia",
      E: "No requiere reposición de potasio porque el nivel sérico reportado está dentro de rango considerado normal-bajo",
    },
    respuestaCorrecta: "B",
    explicacion: "En cetoacidosis diabética, la insulina disminuye aún más el potasio sérico al favorecer su entrada a la célula. Con un potasio inicial de 3.2 mEq/L (ya bajo), iniciar insulina sin corregir primero el potasio puede precipitar hipopotasemia severa con riesgo de arritmias. La conducta correcta es iniciar hidratación y reposición de potasio, retrasando la insulina hasta que el potasio sea al menos 3.5 mEq/L.",
    justificacionDistractores: {
      A: "Iniciar insulina con un potasio de 3.2 mEq/L sin reposición previa puede causar hipopotasemia severa y arritmias potencialmente letales.",
      C: "El bicarbonato solo se considera con pH menor de 7.0. Aquí el pH es 7.15, y además bajaría más el potasio.",
      D: "La diálisis no es parte del manejo estándar de la CAD; se reserva para complicaciones renales específicas, no como primera medida.",
      E: "Un potasio de 3.2 mEq/L ya está por debajo del rango normal y, considerando que la insulina lo hará descender más, sí requiere reposición antes de iniciar el tratamiento con insulina.",
    },
    pearls: [
      "Consenso ADA/EASD 2024 para CAD: con potasio <3.5 mEq/L, reponer a 10 mEq/h y no iniciar insulina hasta superar 3.5. Por debajo de 5.0, añadir potasio a los líquidos; a la mayoría le bastan 20-30 mEq por litro para mantenerlo entre 4 y 5. Medirlo a las 2 horas de iniciar la insulina y luego cada 4.",
      "El umbral de 3.3 mEq/L y el rango 3.3-5.3 son del consenso de 2009. El actual usa 3.5 y 5.0.",
      "El bicarbonato se reserva para pH menor de 7.0.",
    ],
    referencias: [
      {
        guia: "Hyperglycemic Crises in Adults With Diabetes: A Consensus Report",
        organizacion: "ADA/EASD/JBDS/AACE/DTS",
        anio: 2024,
        comentario: "Actualiza los umbrales de potasio y los criterios de resolución.",
      },
      {
        guia: "Standards of Care in Diabetes—2027",
        organizacion: "ADA",
        anio: 2027,
      },
    ],
  },
  {
    id: "ENDO-0004",
    especialidad: "Endocrinología",
    tema: "Estado hiperosmolar hiperglucémico",
    nivel: "Avanzado",
    tipo: "Urgencias",
    enunciado: "Paciente de 78 años con diabetes tipo 2, encontrado confuso, con glucemia de 850 mg/dL, osmolalidad sérica calculada de 340 mOsm/kg, pH 7.32 y cetonas negativas. ¿Cuál es el diagnóstico más probable y el pilar inicial del tratamiento?",
    opciones: {
      A: "Cetoacidosis diabética; el pilar inicial es la insulina intravenosa en bolo",
      B: "Estado hiperosmolar hiperglucémico; reposición de volumen con cristaloides y corrección gradual de la osmolalidad",
      C: "Hipoglucemia severa; administrar glucosa intravenosa de inmediato",
      D: "Acidosis láctica; iniciar bicarbonato de sodio en infusión continua",
      E: "Insuficiencia suprarrenal aguda; administrar hidrocortisona intravenosa como primera medida",
    },
    respuestaCorrecta: "B",
    explicacion: "El cuadro (hiperglucemia extrema, osmolaridad muy elevada, pH cercano a normal, cetonas negativas) es característico del estado hiperosmolar hiperglucémico (EHH), típico en adultos mayores con diabetes tipo 2. A diferencia de la CAD, el pilar inicial del tratamiento es la reposición agresiva de volumen (el déficit de líquidos suele ser mayor que en CAD), con corrección gradual de la osmolaridad para evitar edema cerebral; la insulina se inicia después de haber comenzado la hidratación.",
    justificacionDistractores: {
      A: "El pH cercano a normal y las cetonas negativas descartan cetoacidosis diabética como diagnóstico principal; además, en EHH la insulina no es el primer paso, sino la hidratación.",
      C: "La glucemia extremadamente elevada (850 mg/dL) es incompatible con hipoglucemia; el cuadro es exactamente el opuesto.",
      D: "No hay datos que sugieran acidosis láctica como causa primaria (el pH está solo levemente disminuido y el cuadro se explica completamente por la hiperosmolaridad hiperglucémica).",
      E: "No hay hallazgos sugestivos de insuficiencia suprarrenal (hiperpigmentación, hiponatremia con hiperkalemia, hipotensión refractaria); el cuadro clínico es característico de EHH.",
    },
    pearls: [
      "El EHH típicamente afecta a adultos mayores con diabetes tipo 2, con un déficit de volumen mayor que en la CAD (hasta 8-10 litros), y mayor mortalidad si no se trata oportunamente.",
      "Criterios del consenso 2024: glucosa ≥600 mg/dL, osmolalidad efectiva >300 mOsm/kg (o total >320), cetonas <3 mmol/L, pH ≥7.3 y bicarbonato ≥15 mEq/L.",
      "Baje la osmolalidad de 3 a 8 mOsm/kg por hora, la glucosa no más de 90-120 mg/dL por hora y el sodio no más de 10 mEq/L en 24 horas. Sin cetonemia importante, la insulina va a 0.05 unidades/kg/h.",
    ],
    referencias: [
      {
        guia: "Hyperglycemic Crises in Adults With Diabetes: A Consensus Report",
        organizacion: "ADA/EASD/JBDS/AACE/DTS",
        anio: 2024,
        comentario: "Criterios diagnósticos vigentes de CAD y EHH.",
      },
    ],
  },
  {
    id: "ENDO-0005",
    especialidad: "Endocrinología",
    tema: "Hipoglucemia",
    nivel: "Básico",
    tipo: "Urgencias",
    enunciado: "Paciente diabético consciente y capaz de deglutir presenta glucemia capilar de 58 mg/dL con síntomas de temblor y sudoración. ¿Cuál es la conducta inicial más apropiada?",
    opciones: {
      A: "Dar 15-20 g de carbohidratos de absorción rápida por vía oral y repetir la glucemia en 15 minutos",
      B: "Administrar glucagón intramuscular de inmediato como primera opción",
      C: "Observar sin intervenir, ya que el paciente está consciente",
      D: "Administrar insulina adicional para prevenir hiperglucemia de rebote",
      E: "Solicitar hospitalización inmediata independientemente de la respuesta al tratamiento inicial",
    },
    respuestaCorrecta: "A",
    explicacion: "En un paciente consciente y capaz de deglutir con hipoglucemia sintomática, la conducta inicial recomendada es la 'regla de los 15': administrar 15-20 gramos de carbohidratos de absorción rápida por vía oral, y reevaluar la glucemia capilar en 15 minutos, repitiendo el tratamiento si persiste por debajo de 70 mg/dL.",
    justificacionDistractores: {
      B: "El glucagón se reserva para pacientes que no pueden deglutir de forma segura (alteración de conciencia) o no tienen acceso oral; no es la primera opción en un paciente consciente que puede tragar.",
      C: "La hipoglucemia sintomática requiere tratamiento activo; no observar sin intervenir expone al paciente a progresión hacia hipoglucemia más severa.",
      D: "Administrar insulina adicional durante un episodio de hipoglucemia es contraproducente y peligroso; empeoraría directamente el cuadro.",
      E: "La mayoría de los episodios de hipoglucemia leve-moderada en pacientes conscientes se resuelven con tratamiento oral ambulatorio y no requieren hospitalización de rutina.",
    },
    pearls: [
      "La 'regla de los 15': 15 gramos de carbohidratos, esperar 15 minutos, reevaluar; repetir si la glucemia sigue por debajo de 70 mg/dL.",
      "Con sistemas automatizados de insulina suelen bastar 5-10 g. En hipoglucemia grave, si la persona no puede tragar, dé glucagón, de preferencia en presentación lista para usar.",
    ],
    referencias: [
      {
        guia: "Standards of Care in Diabetes—2027",
        anio: 2027,
        organizacion: "ADA",
        comentario: "Publicados el 14 de diciembre de 2026.",
      },
    ],
  },
  {
    id: "ENDO-0006",
    especialidad: "Endocrinología",
    tema: "Nódulo tiroideo",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado: "Paciente con nódulo tiroideo palpable de 2 cm, hallado incidentalmente. TSH normal. Ecografía muestra un nódulo sólido, hipoecoico, con márgenes irregulares y microcalcificaciones. ¿Cuál es el siguiente paso más apropiado?",
    opciones: {
      A: "Repetir ecografía en 12 meses sin biopsia, dado que la TSH es normal",
      B: "Punción con aguja fina guiada por ecografía, por el patrón de alta sospecha",
      C: "Iniciar levotiroxina para suprimir el crecimiento del nódulo",
      D: "Indicar tiroidectomía total de inmediato sin biopsia previa",
      E: "Solicitar gammagrafía tiroidea como primer estudio, independientemente del valor de TSH",
    },
    respuestaCorrecta: "B",
    explicacion: "Un nódulo tiroideo con características ecográficas de alto riesgo (hipoecoico, márgenes irregulares, microcalcificaciones) tiene indicación de punción-aspiración con aguja fina (PAAF) guiada por ecografía para descartar malignidad, independientemente del tamaño exacto una vez supera el umbral de indicación (habitualmente ≥1 cm en patrones de alta sospecha). La TSH normal no descarta malignidad; el patrón ecográfico es el que determina la necesidad de biopsia.",
    justificacionDistractores: {
      A: "Un patrón ecográfico de alta sospecha no debe manejarse solo con seguimiento pasivo; requiere biopsia para descartar malignidad antes de decidir observación.",
      C: "La supresión con levotiroxina para reducir nódulos no es una práctica recomendada actualmente por su limitada eficacia y riesgos asociados (efectos óseos y cardiacos del hipertiroidismo subclínico inducido).",
      D: "La tiroidectomía sin biopsia previa no está justificada; el manejo estándar es confirmar la naturaleza citológica del nódulo antes de decidir cirugía.",
      E: "La gammagrafía tiroidea se reserva para cuando la TSH está suprimida (sospecha de nódulo autónomo/hiperfuncionante), no como estudio inicial con TSH normal.",
    },
    pearls: [
      "La indicación de PAAF depende del tamaño del nódulo y del patrón ecográfico de riesgo (sistema TI-RADS), no solo del tamaño aislado.",
    ],
    referencias: [
      {
        guia: "2015 American Thyroid Association Management Guidelines for Adult Patients with Thyroid Nodules and Differentiated Thyroid Cancer",
        anio: 2015,
        organizacion: "ATA",
      },
    ],
  },
  {
    id: "ENDO-0007",
    especialidad: "Endocrinología",
    tema: "Hipertiroidismo",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado: "Mujer de 34 años con pérdida de peso, palpitaciones, temblor fino, intolerancia al calor y exoftalmos bilateral. TSH suprimida, T4 libre elevada. ¿Cuál es el diagnóstico más probable y el estudio confirmatorio más específico?",
    opciones: {
      A: "Tiroiditis subaguda; velocidad de sedimentación elevada",
      B: "Enfermedad de Graves; anticuerpos contra el receptor de TSH (TRAb)",
      C: "Bocio multinodular tóxico; gammagrafía con múltiples áreas de captación focal",
      D: "Adenoma tóxico único; nódulo caliente único en gammagrafía",
      E: "Tirotoxicosis facticia; captación de yodo radiactivo elevada",
    },
    respuestaCorrecta: "B",
    explicacion: "La combinación de hipertiroidismo con oftalmopatía (exoftalmos) es altamente sugestiva de enfermedad de Graves, la causa más común de hipertiroidismo. El estudio confirmatorio más específico es la determinación de anticuerpos contra el receptor de TSH (TRAb), que están presentes en la gran mayoría de los pacientes con Graves y explican tanto la hiperfunción tiroidea como, en parte, la oftalmopatía asociada.",
    justificacionDistractores: {
      A: "La tiroiditis subaguda cursa típicamente con dolor tiroideo y un curso autolimitado, no con oftalmopatía; el cuadro descrito no es compatible.",
      C: "El bocio multinodular tóxico no se asocia a oftalmopatía; esta es una característica distintiva de la enfermedad de Graves por su mecanismo autoinmune específico.",
      D: "El adenoma tóxico único tampoco cursa con exoftalmos; ese hallazgo es específico del proceso autoinmune de Graves.",
      E: "En la tirotoxicosis facticia la captación está suprimida y la tiroglobulina es baja. Tampoco causa oftalmopatía.",
    },
    pearls: [
      "El exoftalmos/oftalmopatía es un hallazgo distintivo de la enfermedad de Graves frente a otras causas de hipertiroidismo, y no siempre se correlaciona con la gravedad de la disfunción tiroidea.",
    ],
    referencias: [
      {
        guia: "2016 American Thyroid Association Guidelines for Diagnosis and Management of Hyperthyroidism and Other Causes of Thyrotoxicosis",
        anio: 2016,
        organizacion: "ATA/AACE",
      },
    ],
  },
  {
    id: "ENDO-0008",
    especialidad: "Endocrinología",
    tema: "Hipotiroidismo",
    nivel: "Básico",
    tipo: "Tratamiento",
    enunciado: "Paciente de 45 años con hipotiroidismo primario confirmado (TSH elevada, T4 libre baja), sin comorbilidades cardiacas. ¿Cuál es el tratamiento de elección y el objetivo del seguimiento inicial?",
    opciones: {
      A: "Levotiroxina oral a dosis plena según el peso, con control de TSH a las 6-8 semanas",
      B: "Liotironina (T3) como monoterapia de primera línea",
      C: "Yodo radiactivo para reducir el tamaño de la glándula",
      D: "No requiere tratamiento farmacológico si el paciente está asintomático",
      E: "Levotiroxina solo si la TSH supera 20 mUI/L, independientemente de los síntomas",
    },
    respuestaCorrecta: "A",
    explicacion: "El tratamiento de elección del hipotiroidismo primario es la levotiroxina oral. En pacientes sin comorbilidad cardiaca, se puede iniciar a dosis plena calculada según el peso corporal, con reevaluación de TSH a las 6-8 semanas (tiempo necesario para alcanzar el estado estable) para ajustar la dosis según respuesta.",
    justificacionDistractores: {
      B: "La liotironina (T3) sola no es el tratamiento de primera línea debido a su vida media corta y perfil farmacocinético menos estable; la levotiroxina (T4) es el estándar.",
      C: "El yodo radiactivo se usa para tratar hipertiroidismo (ablación tiroidea), no hipotiroidismo; sería contraproducente en este contexto.",
      D: "El hipotiroidismo primario confirmado bioquímicamente requiere tratamiento con levotiroxina incluso si los síntomas son leves o ausentes, para prevenir complicaciones a largo plazo.",
      E: "El umbral de tratamiento no depende únicamente de un valor arbitrario de TSH como 20 mUI/L; el hipotiroidismo primario franco (TSH elevada con T4 libre baja) se trata independientemente del valor exacto de TSH.",
    },
    pearls: [
      "En pacientes con cardiopatía isquémica o adultos mayores frágiles, la levotiroxina se inicia a dosis bajas con titulación gradual para evitar precipitar isquemia o arritmias.",
    ],
    referencias: [
      {
        guia: "2014 American Thyroid Association Guidelines for Hypothyroidism",
        anio: 2014,
        organizacion: "ATA",
      },
    ],
  },
  {
    id: "ENDO-0009",
    especialidad: "Endocrinología",
    tema: "Insuficiencia suprarrenal",
    nivel: "Avanzado",
    tipo: "Urgencias",
    enunciado: "Paciente con antecedente de insuficiencia suprarrenal crónica en tratamiento con hidrocortisona presenta, durante un cuadro de gastroenteritis aguda, hipotensión severa, náuseas intensas y confusión. ¿Cuál es el diagnóstico más probable y la conducta inmediata?",
    opciones: {
      A: "Crisis suprarrenal; hidrocortisona IV en dosis de estrés y solución salina de inmediato",
      B: "Deshidratación simple por gastroenteritis; solo requiere hidratación oral",
      C: "Sepsis; iniciar antibióticos de amplio espectro como única prioridad",
      D: "Hipoglucemia aislada; solo requiere administración de glucosa sin corticoides",
      E: "Efecto adverso de la hidrocortisona; suspender el tratamiento de inmediato",
    },
    respuestaCorrecta: "A",
    explicacion: "En un paciente con insuficiencia suprarrenal conocida, un evento intercurrente (como gastroenteritis) que genera estrés fisiológico sin el ajuste correspondiente de la dosis de corticoide puede precipitar una crisis addisoniana, potencialmente letal. La conducta inmediata es la administración de hidrocortisona intravenosa en dosis de estrés y reposición agresiva de volumen con solución salina, sin esperar confirmación bioquímica si la sospecha clínica es alta.",
    justificacionDistractores: {
      B: "Tratar solo como deshidratación simple ignora el riesgo vital de una crisis addisoniana en un paciente con insuficiencia suprarrenal conocida sometido a estrés fisiológico agudo.",
      C: "Aunque debe descartarse infección concomitante, la prioridad inmediata en este contexto es la sospecha y tratamiento de la crisis addisoniana, que puede ser rápidamente letal si no se trata.",
      D: "Si bien puede coexistir hipoglucemia, el problema central es el déficit relativo de cortisol en un momento de estrés fisiológico; tratar solo la glucosa sin corticoides no resuelve la crisis suprarrenal.",
      E: "La hidrocortisona debe aumentarse (dosis de estrés), no suspenderse, durante una enfermedad intercurrente en un paciente con insuficiencia suprarrenal.",
    },
    pearls: [
      "Todo paciente con insuficiencia suprarrenal conocida debe recibir educación sobre 'reglas de días de enfermedad': duplicar o triplicar la dosis oral de hidrocortisona durante enfermedades intercurrentes, y saber cuándo acudir a urgencias para tratamiento parenteral.",
      "Dosis habitual en adultos: hidrocortisona 100 mg IV en bolo, y luego 200 mg en 24 horas en infusión o dividida cada 6 horas.",
    ],
    referencias: [
      {
        guia: "Diagnosis and Treatment of Primary Adrenal Insufficiency: An Endocrine Society Clinical Practice Guideline",
        anio: 2016,
        organizacion: "Endocrine Society",
      },
    ],
  },
  {
    id: "ENDO-0010",
    especialidad: "Endocrinología",
    tema: "Síndrome de Cushing",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado: "Paciente con obesidad centrípeta, estrías violáceas anchas, debilidad muscular proximal e hipertensión de reciente inicio. Se sospecha síndrome de Cushing. ¿Cuál es el estudio más apropiado para el cribado inicial?",
    opciones: {
      A: "Cortisol sérico matutino aislado, sin prueba dinámica",
      B: "Cortisol libre urinario de 24 horas, cortisol salival nocturno o supresión con 1 mg de dexametasona",
      C: "ACTH plasmática aislada como único estudio de cribado",
      D: "Tomografía de abdomen como primer estudio, antes de cualquier prueba bioquímica",
      E: "Prueba de estimulación con ACTH (cosintropina) como cribado inicial",
    },
    respuestaCorrecta: "B",
    explicacion: "El cribado inicial de síndrome de Cushing se realiza con una de tres pruebas de primera línea, elegida según disponibilidad y características del paciente: cortisol libre urinario de 24 horas (al menos dos determinaciones), cortisol salival nocturno (al menos dos determinaciones), o la prueba de supresión con 1 mg de dexametasona nocturna. Un cortisol sérico matutino aislado no es útil para el diagnóstico por la variabilidad del ritmo circadiano y la unión a proteínas transportadoras.",
    justificacionDistractores: {
      A: "El cortisol sérico matutino aislado tiene alta variabilidad individual y no distingue adecuadamente entre Cushing y estados de estrés fisiológico o variación normal; no es una prueba de cribado válida.",
      C: "La ACTH plasmática es útil para diferenciar Cushing ACTH-dependiente de ACTH-independiente una vez confirmado el hipercortisolismo, no como prueba de cribado inicial para establecer el diagnóstico de síndrome de Cushing.",
      D: "Los estudios de imagen deben realizarse solo después de confirmar bioquímicamente el hipercortisolismo; hacerlos primero puede llevar a hallazgos incidentales que generan confusión diagnóstica.",
      E: "La prueba de estimulación con cosintropina se usa para evaluar insuficiencia suprarrenal (lo opuesto al Cushing), no para el cribado de exceso de cortisol.",
    },
    pearls: [
      "Se recomienda repetir al menos una de las pruebas de cribado (o combinar dos distintas) antes de establecer el diagnóstico bioquímico de síndrome de Cushing, dada la posibilidad de resultados falsos positivos o negativos.",
      "Antes de cualquier prueba, descarte el uso de corticoides exógenos: orales, inhalados, tópicos, infiltraciones y productos 'naturales' adulterados.",
    ],
    referencias: [
      {
        guia: "The Diagnosis of Cushing's Syndrome: An Endocrine Society Clinical Practice Guideline",
        organizacion: "Endocrine Society",
        anio: 2008,
        comentario: "Guía de diagnóstico; la de 2015 trata el tratamiento.",
      },
      {
        guia: "Consensus on diagnosis and management of Cushing's disease: a guideline update",
        organizacion: "Pituitary Society",
        anio: 2021,
        comentario: "Lancet Diabetes Endocrinol.",
      },
    ],
  },
  {
    id: "ENDO-0011",
    especialidad: "Endocrinología",
    tema: "Hiperparatiroidismo primario",
    nivel: "Intermedio",
    tipo: "Tratamiento",
    enunciado: "Mujer de 58 años con hiperparatiroidismo primario asintomático, calcio sérico 10.9 mg/dL (levemente elevado), densitometría ósea con T-score de -2.7 en columna lumbar, función renal normal. ¿Cuál es la conducta más apropiada?",
    opciones: {
      A: "Solo seguimiento clínico sin indicación quirúrgica, dado que está asintomática",
      B: "Paratiroidectomía, porque el T-score de -2.7 cumple criterio quirúrgico",
      C: "Iniciar bifosfonatos como alternativa definitiva a la cirugía en todos los casos",
      D: "Repetir calcio sérico en 5 años sin ninguna otra evaluación",
      E: "Indicar cinacalcet como tratamiento de primera línea en lugar de evaluar cirugía",
    },
    respuestaCorrecta: "B",
    explicacion: "Aunque la paciente esté asintomática desde el punto de vista clásico (sin litiasis renal ni fracturas), la paratiroidectomía está indicada en hiperparatiroidismo primario cuando existen criterios específicos, incluyendo densidad mineral ósea con T-score ≤-2.5 (o fractura por fragilidad), edad menor a 50 años, calcio sérico significativamente elevado, o deterioro de la función renal. Un T-score de -2.7 en columna cumple criterio de intervención quirúrgica.",
    justificacionDistractores: {
      A: "El hiperparatiroidismo 'asintomático' no significa ausencia de criterios de intervención; la afectación ósea significativa (T-score ≤-2.5) es en sí misma un criterio establecido para cirugía.",
      C: "Los bifosfonatos pueden usarse para proteger el hueso en pacientes que no son candidatos a cirugía o la rechazan, pero no son la alternativa definitiva de primera línea cuando existe indicación quirúrgica clara.",
      D: "Diferir la evaluación 5 años sin seguimiento activo no es apropiado ante criterios de intervención ya presentes; el paciente requiere una decisión terapéutica más temprana.",
      E: "El cinacalcet se reserva para pacientes no candidatos a cirugía (por ejemplo, alto riesgo quirúrgico) para controlar el calcio, pero no sustituye a la paratiroidectomía como tratamiento de elección cuando hay indicación quirúrgica.",
    },
    pearls: [
      "La paratiroidectomía es el único tratamiento curativo del hiperparatiroidismo primario; los criterios de intervención en pacientes 'asintomáticos' incluyen edad <50 años, calcio >1 mg/dL sobre el límite superior normal, T-score ≤-2.5, fractura vertebral, o deterioro de la función renal (TFG <60 mL/min) o litiasis/nefrocalcinosis.",
    ],
    referencias: [
      {
        guia: "Evaluation and Management of Primary Hyperparathyroidism: Summary Statement and Guidelines from the Fifth International Workshop",
        organizacion: "J Bone Miner Res",
        anio: 2022,
        comentario: "El quinto taller sustituye al cuarto, de 2014.",
      },
    ],
  },
  {
    id: "ENDO-0012",
    especialidad: "Endocrinología",
    tema: "Osteoporosis",
    nivel: "Intermedio",
    tipo: "Tratamiento",
    enunciado: "Mujer postmenopáusica de 68 años con T-score de -3.2 en cadera y antecedente de fractura vertebral por fragilidad. ¿Cuál es la clase de tratamiento farmacológico de primera línea más apropiada dado su riesgo de fractura muy alto?",
    opciones: {
      A: "Suplementación aislada de calcio y vitamina D, sin terapia farmacológica adicional",
      B: "Un osteoformador (teriparatida o romosozumab) seguido de un antirresortivo",
      C: "Terapia de reemplazo hormonal con estrógenos como primera línea en todos los casos",
      D: "Calcitonina como tratamiento de elección por su perfil de seguridad superior a otras opciones",
      E: "No se recomienda tratamiento farmacológico específico hasta que ocurra una segunda fractura",
    },
    respuestaCorrecta: "B",
    explicacion: "En pacientes con osteoporosis y riesgo muy alto de fractura (fractura vertebral previa combinada con T-score muy bajo), las guías recomiendan considerar como primera línea un agente osteoformador (teriparatida o romosozumab) seguido de un antirresortivo, con un antirresortivo potente (ácido zoledrónico o denosumab) como alternativa si el osteoformador no está disponible, en lugar de reservar los osteoformadores solo para fallo de tratamiento previo.",
    justificacionDistractores: {
      A: "El calcio y la vitamina D son la base de cualquier tratamiento pero son insuficientes como monoterapia en una paciente con fractura previa y densidad ósea muy baja; requiere tratamiento farmacológico específico para fractura.",
      C: "La terapia hormonal con estrógenos no es la primera línea recomendada para tratamiento de la osteoporosis establecida en la mayoría de las guías actuales, dado su perfil de riesgo-beneficio; se reserva para contextos específicos.",
      D: "La calcitonina tiene eficacia antifractura limitada comparada con otras opciones y ya no se considera de primera línea.",
      E: "Esperar una segunda fractura antes de tratar contradice el principio de prevención secundaria; una fractura vertebral por fragilidad ya establece indicación de tratamiento activo.",
    },
    pearls: [
      "En pacientes de muy alto riesgo de fractura, iniciar con un agente osteoformador y luego secuenciar a un antirresortivo puede lograr mayor ganancia de densidad ósea que el orden inverso.",
      "El romosozumab no se usa si hubo infarto o ictus en el último año. El denosumab no debe suspenderse sin pasar a un bifosfonato, por el riesgo de fracturas vertebrales múltiples.",
    ],
    referencias: [
      {
        guia: "Pharmacological Management of Osteoporosis in Postmenopausal Women: An Endocrine Society Guideline Update",
        anio: 2020,
        organizacion: "Endocrine Society",
      },
    ],
  },
  {
    id: "ENDO-0013",
    especialidad: "Endocrinología",
    tema: "Obesidad",
    nivel: "Intermedio",
    tipo: "Farmacología",
    enunciado: "Paciente con diabetes tipo 1 y obesidad (IMC 33 kg/m²), con buen control glucémico mediante bomba de insulina. ¿Qué opciones contempla la ADA para tratar la obesidad en este contexto?",
    opciones: {
      A: "Agonistas de GLP-1 y cirugía metabólica, igual que en personas sin diabetes tipo 1",
      B: "Inhibidor de SGLT2 a dosis plena",
      C: "Pramlintida como tratamiento de elección",
      D: "Metformina en dosis máxima",
      E: "Fentermina a largo plazo",
    },
    respuestaCorrecta: "A",
    explicacion: "Las actualizaciones recientes de las guías de diabetes han incorporado, por primera vez, el respaldo a la terapia basada en GLP-1 y/o la cirugía metabólica como opciones para el manejo de la obesidad en personas con diabetes tipo 1 con IMC elevado, ampliando las herramientas disponibles más allá del manejo exclusivo de la dosis de insulina.",
    justificacionDistractores: {
      B: "Reduce el peso, pero en diabetes tipo 1 aumenta mucho el riesgo de cetoacidosis y no está recomendado para tratar la obesidad.",
      C: "Produce una pérdida de peso modesta y obliga a varias inyecciones al día. No es la opción preferida para tratar la obesidad.",
      D: "El efecto sobre el peso en diabetes tipo 1 es pequeño y no se considera tratamiento de la obesidad.",
      E: "Está pensada para periodos cortos y eleva la presión y la frecuencia cardiaca. No tiene respaldo específico en este contexto.",
    },
    pearls: [
      "El manejo de la obesidad en diabetes tipo 1 ha evolucionado: ya no se limita a ajuste de insulina y estilo de vida, sino que ahora incluye consideración de terapias basadas en GLP-1 y cirugía metabólica en casos seleccionados.",
      "Al iniciar un agonista de GLP-1 en diabetes tipo 1 hay que ajustar la insulina sin reducirla en exceso: comer menos y bajar demasiado la dosis puede desencadenar cetosis.",
    ],
    referencias: [
      {
        guia: "Standards of Care in Diabetes—2027",
        anio: 2027,
        organizacion: "ADA",
        comentario: "Publicados el 14 de diciembre de 2026.",
      },
    ],
  },
  {
    id: "ENDO-0014",
    especialidad: "Endocrinología",
    tema: "Incidentaloma suprarrenal",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado: "Se detecta de forma incidental una masa suprarrenal de 2.5 cm en una tomografía solicitada por otro motivo. El paciente está asintomático. ¿Cuál es el primer paso en la evaluación de este incidentaloma?",
    opciones: {
      A: "Biopsia por aguja fina de la masa suprarrenal como primer estudio",
      B: "Evaluación hormonal (cortisol, metanefrinas, y aldosterona/renina si hay hipertensión) y caracterización por imagen",
      C: "Suprarrenalectomía inmediata dado el tamaño mayor a 2 cm",
      D: "No requiere ninguna evaluación adicional si el paciente está asintomático",
      E: "Solo repetir tomografía en 1 año sin evaluación hormonal",
    },
    respuestaCorrecta: "B",
    explicacion: "Todo incidentaloma suprarrenal requiere una evaluación sistemática que incluye: descartar funcionalidad hormonal (exceso de cortisol autónomo, feocromocitoma mediante metanefrinas, e hiperaldosteronismo si hay hipertensión) y caracterizar la imagen (tamaño, densidad en unidades Hounsfield, patrón de lavado de contraste) para estimar el riesgo de malignidad, independientemente de si el paciente es sintomático o no, ya que muchas masas funcionantes pueden ser subclínicas.",
    justificacionDistractores: {
      A: "La biopsia con aguja fina no se recomienda como primer paso y está contraindicada antes de descartar feocromocitoma (riesgo de crisis hipertensiva durante el procedimiento); primero debe completarse la evaluación hormonal y de imagen.",
      C: "La cirugía inmediata sin evaluación previa no está justificada por el tamaño aislado; se requiere primero determinar funcionalidad y características de imagen sugestivas de malignidad.",
      D: "La ausencia de síntomas no descarta funcionalidad hormonal subclínica (como el cortisol autónomo leve), que puede tener consecuencias metabólicas a largo plazo si no se identifica.",
      E: "Omitir la evaluación hormonal y limitarse a seguimiento de imagen deja sin diagnosticar posibles causas funcionantes que requieren manejo específico.",
    },
    pearls: [
      "Antes de cualquier procedimiento invasivo sobre una masa suprarrenal, siempre debe descartarse feocromocitoma bioquímicamente, dado el riesgo de crisis hipertensiva durante la manipulación de un tumor no diagnosticado.",
      "Una lesión homogénea de 10 UH o menos en la tomografía sin contraste es benigna y no necesita más imágenes. El corte de cortisol tras 1 mg de dexametasona es 1.8 µg/dL (50 nmol/L).",
    ],
    referencias: [
      {
        guia: "European Society of Endocrinology clinical practice guidelines on the management of adrenal incidentalomas",
        organizacion: "ESE/ENSAT",
        anio: 2023,
        comentario: "Actualiza la guía de 2016.",
      },
    ],
  },
  {
    id: "ENDO-0015",
    especialidad: "Endocrinología",
    tema: "Hiponatremia",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado: "Paciente con cáncer pulmonar de células pequeñas presenta sodio sérico de 118 mEq/L, osmolalidad sérica baja, osmolalidad urinaria elevada de forma inapropiada, sodio urinario alto, euvolemia clínica y función tiroidea y suprarrenal normales. ¿Cuál es el diagnóstico más probable?",
    opciones: {
      A: "Diabetes insípida central",
      B: "Síndrome de antidiuresis inapropiada (SIADH) paraneoplásico",
      C: "Insuficiencia suprarrenal primaria",
      D: "Hiponatremia dilucional por polidipsia psicógena exclusivamente",
      E: "Pseudohiponatremia por hiperlipidemia o hiperproteinemia severa",
    },
    respuestaCorrecta: "B",
    explicacion: "El cuadro (hiponatremia con osmolaridad sérica baja, osmolaridad urinaria inapropiadamente elevada para la osmolaridad plasmática, sodio urinario alto, euvolemia clínica, y función tiroidea/suprarrenal normales que descartan causas hormonales alternativas) es característico del SIADH. En el contexto de un cáncer pulmonar de células pequeñas, la causa más probable es la producción ectópica paraneoplásica de hormona antidiurética por el tumor.",
    justificacionDistractores: {
      A: "La diabetes insípida central causa hipernatremia por pérdida excesiva de agua libre, no hiponatremia; el cuadro descrito es opuesto a ese mecanismo.",
      C: "La función suprarrenal normal reportada en el enunciado descarta la insuficiencia suprarrenal como causa de esta hiponatremia; además, esta suele cursar con hiperkalemia asociada e hipovolemia, no euvolemia con natriuresis alta.",
      D: "La polidipsia psicógena causaría osmolaridad urinaria baja (orina diluida) por supresión adecuada de ADH ante la sobrecarga de agua, a diferencia de la osmolaridad urinaria inapropiadamente elevada descrita en este caso.",
      E: "La pseudohiponatremia se caracteriza por una osmolaridad sérica normal (no baja), ya que el sodio medido está artefactualmente reducido por interferencia analítica; aquí la osmolaridad sérica está genuinamente baja.",
    },
    pearls: [
      "El cáncer pulmonar de células pequeñas es la causa paraneoplásica clásica de SIADH; siempre debe buscarse una etiología subyacente (tumoral, farmacológica, pulmonar o del sistema nervioso central).",
    ],
    referencias: [
      {
        guia: "Clinical Practice Guideline on Diagnosis and Treatment of Hyponatraemia",
        anio: 2014,
        organizacion: "European Society of Endocrinology / ESICM / ERA-EDTA",
      },
    ],
  },
  {
    id: "ENDO-0016",
    especialidad: "Endocrinología",
    tema: "Diabetes mellitus tipo 1",
    nivel: "Intermedio",
    tipo: "Tratamiento",
    enunciado: "Paciente de 24 años con diabetes tipo 1 de reciente diagnóstico. ¿Cuál es el pilar del tratamiento y qué esquema de insulina refleja mejor la fisiología normal?",
    opciones: {
      A: "Insulina desde el diagnóstico, en esquema basal-bolo o con bomba de infusión",
      B: "Metformina como tratamiento único y suficiente, sin necesidad de insulina",
      C: "Los antidiabéticos orales de cualquier clase pueden sustituir completamente a la insulina en diabetes tipo 1",
      D: "Una sola dosis diaria de insulina de acción intermedia es el esquema óptimo para reflejar la fisiología normal",
      E: "El tratamiento con insulina se puede diferir varios años tras el diagnóstico en diabetes tipo 1",
    },
    respuestaCorrecta: "A",
    explicacion: "La diabetes tipo 1 se caracteriza por deficiencia absoluta de insulina por destrucción autoinmune de las células beta, por lo que la insulina es obligatoria desde el diagnóstico. El esquema basal-bolo (insulina basal para cubrir los requerimientos entre comidas y durante la noche, más insulina prandial de acción rápida antes de cada comida) o la infusión subcutánea continua mediante bomba de insulina son los que mejor reflejan el patrón fisiológico normal de secreción, en comparación con esquemas más rígidos de insulina premezclada.",
    justificacionDistractores: {
      B: "La metformina no reemplaza a la insulina en diabetes tipo 1, ya que el problema fundamental es la deficiencia absoluta de insulina, no la resistencia periférica; puede usarse como adyuvante en casos seleccionados con sobrepeso, pero nunca en monoterapia.",
      C: "Los antidiabéticos orales no sustituyen a la insulina en diabetes tipo 1; la ausencia de producción endógena de insulina hace que estos fármacos, diseñados principalmente para diabetes tipo 2, sean insuficientes como tratamiento único.",
      D: "Una sola dosis diaria de insulina de acción intermedia no cubre adecuadamente los picos glucémicos postprandiales ni reproduce el patrón fisiológico; el esquema basal-bolo o la bomba de insulina son superiores para ese objetivo.",
      E: "Diferir el inicio de insulina en diabetes tipo 1 expone al paciente a hiperglucemia sostenida y riesgo de cetoacidosis diabética; el tratamiento con insulina debe iniciarse inmediatamente al diagnóstico.",
    },
    pearls: [
      "El conteo de carbohidratos, combinado con una relación insulina-carbohidrato individualizada, permite ajustar la dosis de insulina prandial de forma más precisa que un esquema de dosis fija en pacientes con diabetes tipo 1.",
    ],
    referencias: [
      {
        guia: "Standards of Care in Diabetes—2027",
        anio: 2027,
        organizacion: "ADA",
        comentario: "Publicados el 14 de diciembre de 2026.",
      },
    ],
  },
  {
    id: "ENDO-0017",
    especialidad: "Endocrinología",
    tema: "Prolactinoma",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado: "Mujer de 28 años con amenorrea y galactorrea. Prolactina sérica marcadamente elevada. Resonancia magnética muestra un microadenoma hipofisario de 6 mm. ¿Cuál es el tratamiento de primera línea?",
    opciones: {
      A: "Agonista dopaminérgico, de preferencia cabergolina",
      B: "Cirugía transesfenoidal como primera línea en todos los prolactinomas, independientemente del tamaño",
      C: "Radioterapia hipofisaria como tratamiento inicial",
      D: "No requiere tratamiento si la paciente no desea fertilidad inmediata, independientemente de los síntomas",
      E: "Levotiroxina como tratamiento principal de la hiperprolactinemia",
    },
    respuestaCorrecta: "A",
    explicacion: "El tratamiento de primera línea de los prolactinomas es farmacológico con un agonista dopaminérgico, siendo la cabergolina preferida sobre la bromocriptina por su mayor eficacia en normalizar la prolactina y reducir el tamaño tumoral, con mejor perfil de tolerancia. La cirugía transesfenoidal se reserva para los casos de resistencia o intolerancia a los agonistas dopaminérgicos, o cuando hay compromiso visual agudo que requiere descompresión urgente.",
    justificacionDistractores: {
      B: "La cirugía no es la primera línea para prolactinomas (a diferencia de otros tumores hipofisarios funcionantes); el tratamiento médico con agonistas dopaminérgicos es altamente efectivo y se prefiere inicialmente en la gran mayoría de los casos.",
      C: "La radioterapia se reserva como tratamiento de tercera línea, para casos resistentes tanto a tratamiento médico como a cirugía, dado su inicio de acción lento y perfil de efectos adversos a largo plazo.",
      D: "La paciente tiene síntomas activos (amenorrea, galactorrea) que ameritan tratamiento independientemente del deseo de fertilidad inmediata; además, la hiperprolactinemia no tratada tiene consecuencias a largo plazo sobre la densidad ósea.",
      E: "La levotiroxina trata el hipotiroidismo, que puede ser una causa secundaria de hiperprolactinemia en casos de hipotiroidismo primario severo, pero no es el tratamiento del prolactinoma en sí; debe descartarse hipotiroidismo como causa antes de asumir un prolactinoma primario, pero el tratamiento del adenoma confirmado es el agonista dopaminérgico.",
    },
    pearls: [
      "Antes de diagnosticar un prolactinoma, siempre debe descartarse causas secundarias de hiperprolactinemia: embarazo, hipotiroidismo primario, fármacos (antipsicóticos, antieméticos), insuficiencia renal, y el efecto de tallo por compresión de otros tumores hipofisarios no funcionantes.",
    ],
    referencias: [
      {
        guia: "Diagnosis and Management of Prolactin-Secreting Pituitary Adenomas: A Pituitary Society International Consensus Statement",
        anio: 2023,
        organizacion: "Pituitary Society",
      },
    ],
  },
  {
    id: "ENDO-0018",
    especialidad: "Endocrinología",
    tema: "Cetoacidosis diabética euglucémica",
    nivel: "Avanzado",
    tipo: "Farmacología",
    enunciado: "Paciente con diabetes tipo 2 en tratamiento con un inhibidor de SGLT2, sometido recientemente a cirugía y con ingesta oral reducida, presenta náuseas, malestar general y acidosis metabólica con anion gap elevado y cetonas positivas, pero con glucemia de solo 180 mg/dL. ¿Cuál es el diagnóstico más probable y qué debe hacerse con el inhibidor de SGLT2?",
    opciones: {
      A: "Cetoacidosis euglucémica; suspender el inhibidor de SGLT2 y tratar como cetoacidosis",
      B: "Se descarta cetoacidosis diabética porque la glucemia no está marcadamente elevada",
      C: "Gastroenteritis simple; no se requiere ninguna investigación adicional ni suspender el fármaco",
      D: "El inhibidor de SGLT2 puede continuarse sin problema, ya que no está relacionado con el cuadro",
      E: "Acidosis láctica por metformina, sin relación con el inhibidor de SGLT2",
    },
    respuestaCorrecta: "A",
    explicacion: "Los inhibidores de SGLT2 se asocian a un riesgo reconocido de cetoacidosis diabética euglucémica (o con glucemia solo levemente elevada), particularmente en contextos de estrés fisiológico como cirugía reciente, ayuno prolongado o ingesta oral reducida. El cuadro de acidosis con anion gap elevado y cetonas positivas, pese a una glucemia no muy alta, es característico de esta entidad. El manejo requiere suspender inmediatamente el inhibidor de SGLT2 e iniciar el tratamiento estándar de cetoacidosis (insulina, hidratación, reposición de potasio según corresponda), sin dejarse guiar únicamente por el valor de glucemia.",
    justificacionDistractores: {
      B: "Es precisamente la advertencia clave sobre los inhibidores de SGLT2: pueden causar cetoacidosis con glucemia normal o solo levemente elevada, por lo que un valor de glucemia no muy alto no descarta el diagnóstico en un paciente con acidosis y cetonas positivas.",
      C: "Los síntomas gastrointestinales podrían ser parte del cuadro de cetoacidosis (que frecuentemente cursa con náuseas), no explican por sí solos la acidosis metabólica con anion gap elevado y cetonas positivas; se requiere investigar activamente la cetoacidosis euglucémica.",
      D: "El inhibidor de SGLT2 debe suspenderse de inmediato ante la sospecha de cetoacidosis euglucémica asociada a su uso, y generalmente se recomienda suspenderlo preventivamente antes de cirugías programadas o períodos de ayuno prolongado.",
      E: "Aunque la acidosis láctica por metformina es un diagnóstico diferencial a considerar, el patrón descrito (anion gap elevado con cetonas positivas específicamente) apunta a cetoacidosis, no a acidosis láctica; ambos mecanismos pueden coexistir pero el cuadro descrito es característico de cetoacidosis euglucémica por iSGLT2.",
    },
    pearls: [
      "Se recomienda suspender los inhibidores de SGLT2 varios días antes de cirugías programadas y durante enfermedades agudas graves o períodos de ayuno prolongado, precisamente para reducir el riesgo de cetoacidosis euglucémica.",
      "En la cetoacidosis euglucémica la dextrosa se añade desde el inicio, junto con la insulina, porque la glucemia ya está por debajo de 250 mg/dL y la insulina debe mantenerse hasta que desaparezca la cetosis.",
      "Antes de cirugía programada, la ficha de la FDA aconseja suspender canagliflozina, dapagliflozina y empagliflozina al menos 3 días, y ertugliflozina 4. La ADA 2027 deja el plazo único y pide individualizarlo según el riesgo de cetoacidosis.",
    ],
    referencias: [
      {
        guia: "Standards of Care in Diabetes—2027",
        anio: 2027,
        organizacion: "ADA",
        comentario: "Publicados el 14 de diciembre de 2026.",
      },
    ],
  },
  {
    id: "ENDO-0019",
    especialidad: "Endocrinología",
    tema: "Síndrome de ovario poliquístico",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado: "Mujer de 25 años con ciclos menstruales irregulares (menos de 8 al año), hirsutismo clínico, y testosterona total elevada. Ecografía pélvica muestra ovarios con morfología poliquística. ¿Cuántos de los criterios de Rotterdam cumple, y esto es suficiente para el diagnóstico de síndrome de ovario poliquístico?",
    opciones: {
      A: "Cumple los 3 criterios; bastan 2 de 3, tras excluir otras causas",
      B: "Se requieren los 3 criterios simultáneamente para establecer el diagnóstico, sin excepción",
      C: "El diagnóstico requiere obligatoriamente confirmación genética, independientemente de los hallazgos clínicos y de imagen",
      D: "La morfología ovárica poliquística por sí sola es diagnóstica, sin necesidad de otros criterios",
      E: "Los criterios de Rotterdam ya no se utilizan en la práctica clínica actual",
    },
    respuestaCorrecta: "A",
    explicacion: "Los criterios de Rotterdam para el diagnóstico de síndrome de ovario poliquístico requieren cumplir al menos 2 de los siguientes 3 criterios, tras excluir otras causas de hiperandrogenismo o anovulación: oligo/anovulación, hiperandrogenismo clínico (hirsutismo, acné) o bioquímico (testosterona elevada), y morfología ovárica poliquística en ecografía. Esta paciente cumple los 3 criterios, por lo que ampliamente satisface el umbral diagnóstico de 2 de 3.",
    justificacionDistractores: {
      B: "Los criterios de Rotterdam no exigen los 3 simultáneamente; basta con cumplir 2 de los 3 criterios (tras excluir otras causas) para establecer el diagnóstico.",
      C: "El diagnóstico de síndrome de ovario poliquístico es clínico y bioquímico según los criterios de Rotterdam; no requiere confirmación genética, ya que es un síndrome heterogéneo sin una única causa genética identificada.",
      D: "La morfología ovárica poliquística aislada, sin oligo/anovulación ni hiperandrogenismo, no es suficiente para el diagnóstico; de hecho, puede observarse en mujeres sin el síndrome, por lo que se requiere la combinación con al menos otro criterio.",
      E: "Los criterios de Rotterdam siguen siendo ampliamente utilizados como el estándar diagnóstico del síndrome de ovario poliquístico en la práctica clínica actual, con algunas guías más recientes recomendando ajustes en los criterios ecográficos según la tecnología de imagen disponible.",
    },
    pearls: [
      "Antes de diagnosticar síndrome de ovario poliquístico, siempre deben excluirse otras causas de hiperandrogenismo o irregularidad menstrual: hiperplasia suprarrenal congénita no clásica, hiperprolactinemia, disfunción tiroidea, y tumores secretores de andrógenos.",
      "La guía internacional de 2023 acepta la hormona antimülleriana como alternativa a la ecografía en adultas. Si hay ciclos irregulares e hiperandrogenismo, no hace falta ninguna de las dos.",
    ],
    referencias: [
      {
        guia: "International Evidence-Based Guideline for the Assessment and Management of Polycystic Ovary Syndrome",
        anio: 2023,
        organizacion: "ESHRE/ASRM",
      },
    ],
  },
  {
    id: "ENDO-0020",
    especialidad: "Endocrinología",
    tema: "Hipogonadismo masculino",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado: "Varón de 45 años con disfunción eréctil, disminución de la libido y fatiga. Testosterona total matutina en dos determinaciones separadas confirmada baja. ¿Cuál es el siguiente paso apropiado para diferenciar el origen del hipogonadismo?",
    opciones: {
      A: "Medir LH y FSH para distinguir hipogonadismo primario de secundario",
      B: "Iniciar tratamiento con testosterona exógena de inmediato, sin necesidad de estudios adicionales para determinar la causa",
      C: "El diagnóstico de hipogonadismo no requiere confirmación con una segunda determinación de testosterona",
      D: "Solicitar directamente una biopsia testicular como primer paso diagnóstico",
      E: "La edad del paciente descarta cualquier posibilidad de hipogonadismo, ya que se considera una condición exclusiva de hombres mayores de 65 años",
    },
    respuestaCorrecta: "A",
    explicacion: "Una vez confirmado el hipogonadismo bioquímico (testosterona baja en al menos dos determinaciones matutinas, dado el ritmo circadiano), el siguiente paso es medir las gonadotropinas (LH y FSH) para diferenciar el origen: hipogonadismo primario (testicular), donde las gonadotropinas están elevadas por pérdida de retroalimentación negativa, versus hipogonadismo secundario (hipotálamo-hipofisario), donde las gonadotropinas están bajas o inapropiadamente normales, lo que orienta a estudios adicionales de la región hipotálamo-hipofisaria (por ejemplo, resonancia magnética si se sospecha causa estructural).",
    justificacionDistractores: {
      B: "Iniciar tratamiento sin determinar la causa subyacente omite información importante: el hipogonadismo secundario puede deberse a una causa tratable o relevante (como un tumor hipofisario) que debe investigarse antes o en paralelo al inicio del tratamiento sintomático.",
      C: "Dado el ritmo circadiano de la testosterona (los niveles son más altos por la mañana) y la variabilidad biológica, se recomienda confirmar el diagnóstico con al menos dos determinaciones matutinas antes de establecer el diagnóstico definitivo de hipogonadismo.",
      D: "La biopsia testicular no es el estudio de primera línea para investigar la causa del hipogonadismo; la medición de gonadotropinas es el paso inicial no invasivo que orienta la evaluación posterior.",
      E: "El hipogonadismo masculino puede presentarse a cualquier edad adulta y no está limitado a hombres mayores de 65 años; a los 45 años, es apropiado investigar activamente la causa.",
    },
    pearls: [
      "En el hipogonadismo secundario de origen hipofisario, siempre debe considerarse la posibilidad de hiperprolactinemia (que suprime el eje hipotálamo-hipofisario-gonadal) o de un adenoma hipofisario no funcionante que comprima la producción de gonadotropinas.",
    ],
    referencias: [
      {
        guia: "Testosterone Therapy in Men with Hypogonadism: An Endocrine Society Clinical Practice Guideline",
        anio: 2018,
        organizacion: "Endocrine Society",
      },
    ],
  },
];

MedIntBankLoader.registrarLote(PREGUNTAS_ENDOCRINOLOGIA);
