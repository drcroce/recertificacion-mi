/**
 * data/questions/hepatologia.js
 * Referencias: AASLD guías de encefalopatía hepática 2014, ascitis
 * y peritonitis bacteriana espontánea 2021, profilaxis de hemorragia
 * variceal 2017 (guías AASLD/ACG vigentes sin actualización mayor
 * posterior identificada).
  * Revisión de contenido: diciembre de 2026.
 */

const PREGUNTAS_HEPATOLOGIA = [
  {
    id: "HEPATO-0001",
    especialidad: "Hepatología",
    tema: "Encefalopatía hepática",
    nivel: "Intermedio",
    tipo: "Tratamiento",
    enunciado: "Paciente con cirrosis hepática desarrolla confusión, asterixis y desorientación, sin evidencia de otra causa identificable tras evaluación inicial. ¿Cuál es el tratamiento de primera línea para la encefalopatía hepática?",
    opciones: {
      A: "Lactulosa, hasta lograr 2-3 deposiciones blandas al día",
      B: "Restricción proteica estricta y prolongada como pilar principal del tratamiento",
      C: "Antibióticos intravenosos de amplio espectro como primera línea, sin lactulosa",
      D: "Sedación con benzodiacepinas para controlar la agitación asociada",
      E: "Diálisis de urgencia como primera línea en todos los casos",
    },
    respuestaCorrecta: "A",
    explicacion: "El tratamiento de primera línea de la encefalopatía hepática es la lactulosa, un disacárido no absorbible que reduce la producción y absorción de amoníaco intestinal, titulada para lograr 2-3 deposiciones blandas al día. La rifaximina se agrega como terapia adicional en casos recurrentes o refractarios a lactulosa sola, pero no reemplaza a la lactulosa como primera línea.",
    justificacionDistractores: {
      B: "La restricción proteica estricta y prolongada ya no se recomienda, ya que puede empeorar el estado nutricional del paciente cirrótico sin beneficio claro sobre la encefalopatía; se prefiere mantener un aporte proteico adecuado.",
      C: "Los antibióticos no son el tratamiento de primera línea de la encefalopatía hepática en ausencia de una infección identificada como factor precipitante; la lactulosa es el pilar inicial del tratamiento específico.",
      D: "Las benzodiacepinas deben evitarse en pacientes con encefalopatía hepática, ya que pueden empeorar el estado de conciencia y precipitar o agravar el cuadro, dado el metabolismo hepático alterado de estos fármacos.",
      E: "La diálisis no es el tratamiento de primera línea de la encefalopatía hepática estándar; se reserva para situaciones específicas de falla renal asociada u otras indicaciones, no como manejo inicial habitual.",
    },
    pearls: [
      "Siempre debe buscarse un factor precipitante de la encefalopatía hepática (infección, sangrado gastrointestinal, deshidratación, estreñimiento, incumplimiento de lactulosa, uso de sedantes) además de iniciar el tratamiento específico.",
      "No restrinja proteínas: la meta es 1.2-1.5 g/kg al día. La rifaximina se añade tras el segundo episodio.",
    ],
    referencias: [
      {
        guia: "Hepatic Encephalopathy in Chronic Liver Disease: Practice Guideline by the AASLD and EASL",
        anio: 2014,
        organizacion: "AASLD/EASL",
      },
    ],
  },
  {
    id: "HEPATO-0002",
    especialidad: "Hepatología",
    tema: "Peritonitis bacteriana espontánea",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado: "Paciente con cirrosis y ascitis presenta fiebre y dolor abdominal. El recuento de neutrófilos en líquido ascítico es de 350 células/mm³. ¿Cuál es el diagnóstico más probable y la conducta apropiada?",
    opciones: {
      A: "No cumple criterio diagnóstico de peritonitis bacteriana espontánea, ya que el umbral de neutrófilos no está alcanzado",
      B: "Peritonitis bacteriana espontánea; antibiótico empírico inmediato",
      C: "Requiere cultivo positivo del líquido ascítico antes de poder iniciar cualquier tratamiento antibiótico",
      D: "El diagnóstico requiere laparotomía exploradora para confirmación",
      E: "Ascitis no complicada; no requiere ninguna intervención adicional",
    },
    respuestaCorrecta: "B",
    explicacion: "El diagnóstico de peritonitis bacteriana espontánea se establece con un recuento de neutrófilos en líquido ascítico ≥250 células/mm³, independientemente de si el cultivo es positivo o negativo (existe la entidad de 'ascitis neutrocítica con cultivo negativo', que se trata igual que la PBE con cultivo positivo). Con 350 células/mm³, este paciente cumple el criterio diagnóstico y debe iniciarse tratamiento antibiótico empírico de inmediato, sin esperar el resultado del cultivo.",
    justificacionDistractores: {
      A: "El umbral diagnóstico es ≥250 células/mm³; un valor de 350 supera claramente ese umbral y sí cumple el criterio diagnóstico.",
      C: "El tratamiento antibiótico empírico se inicia con el recuento de neutrófilos ≥250 células/mm³, sin necesidad de esperar el resultado del cultivo, que en muchos casos puede ser negativo pese a infección real (baja sensibilidad del cultivo estándar).",
      D: "El diagnóstico de PBE es bioquímico (recuento de neutrófilos en líquido ascítico obtenido por paracentesis diagnóstica), no requiere un procedimiento quirúrgico como laparotomía.",
      E: "Con un recuento de neutrófilos ≥250 células/mm³ y clínica compatible (fiebre, dolor abdominal), no se trata de ascitis no complicada; requiere tratamiento antibiótico activo por la sospecha de infección del líquido ascítico.",
    },
    pearls: [
      "Todo paciente cirrótico con ascitis que se hospitaliza, o que presenta deterioro clínico inexplicado, debe someterse a paracentesis diagnóstica para descartar peritonitis bacteriana espontánea, incluso sin síntomas abdominales floridos.",
      "Añada albúmina 1.5 g/kg el primer día y 1 g/kg el tercero: reduce la falla renal y la mortalidad. Después se indica profilaxis secundaria.",
    ],
    referencias: [
      {
        guia: "AASLD Practice Guidance: Diagnosis, Evaluation, and Management of Ascites, Spontaneous Bacterial Peritonitis and Hepatorenal Syndrome",
        anio: 2021,
        organizacion: "AASLD",
      },
    ],
  },
  {
    id: "HEPATO-0003",
    especialidad: "Hepatología",
    tema: "Profilaxis de hemorragia variceal",
    nivel: "Intermedio",
    tipo: "Prevención",
    enunciado: "Paciente con cirrosis hepática, en quien la endoscopia de tamizaje detecta várices esofágicas de mediano tamaño sin sangrado previo. ¿Cuál es la estrategia de profilaxis primaria más apropiada para prevenir el primer episodio de hemorragia variceal?",
    opciones: {
      A: "Carvedilol u otro betabloqueante no selectivo; ligadura con bandas si no se tolera",
      B: "Ligadura con bandas junto con octreótida mensual",
      C: "Escleroterapia endoscópica",
      D: "TIPS preventivo",
      E: "Mononitrato de isosorbida",
    },
    respuestaCorrecta: "A",
    explicacion: "Para la profilaxis primaria de hemorragia variceal en pacientes con várices de mediano-gran tamaño, las opciones recomendadas son un betabloqueante no selectivo (propranolol, nadolol, o carvedilol) o la ligadura endoscópica con bandas, eligiendo según las características del paciente, preferencias, y disponibilidad local, ya que ambas estrategias han demostrado reducir el riesgo de un primer sangrado.",
    justificacionDistractores: {
      B: "La octreótida se usa en el sangrado agudo.",
      C: "Tiene más complicaciones que la ligadura y no se recomienda en profilaxis primaria.",
      D: "No se indica antes del primer sangrado: aumenta la encefalopatía sin beneficio.",
      E: "No previene el sangrado en monoterapia y puede empeorar la función renal.",
    },
    pearls: [
      "Los antibióticos profilácticos (como norfloxacino o ceftriaxona) sí tienen un rol importante, pero en el contexto de un episodio agudo de hemorragia variceal ya ocurrido, no en la profilaxis primaria antes del primer sangrado.",
      "La actualización AASLD 2024 introdujo un cambio de paradigma relevante: recomienda iniciar betabloqueante no selectivo tempranamente ante evidencia de hipertensión portal clínicamente significativa, incluso antes de documentar várices en la endoscopia — no solo una vez que las várices ya están presentes.",
      "El carvedilol (6.25 a 12.5 mg al día) es el preferido porque baja más la presión portal. Se reduce o suspende si la sistólica es menor de 90 mmHg o hay lesión renal aguda.",
    ],
    referencias: [
      {
        guia: "AASLD Practice Guidance on Risk Stratification and Management of Portal Hypertension and Varices in Cirrhosis",
        anio: 2024,
        organizacion: "AASLD",
      },
    ],
  },
  {
    id: "HEPATO-0004",
    especialidad: "Hepatología",
    tema: "Hepatitis B crónica",
    nivel: "Intermedio",
    tipo: "Tratamiento",
    enunciado: "Paciente con hepatitis B crónica, HBeAg positivo, ALT elevada más de 2 veces el límite superior normal, y carga viral de HBV DNA significativamente elevada. ¿Cuáles son los antivirales de primera línea preferidos para el tratamiento, dado su alta barrera genética a la resistencia?",
    opciones: {
      A: "Entecavir o tenofovir (TDF o TAF)",
      B: "Lamivudina en monoterapia, dado su perfil superior de resistencia comparado con los antivirales más recientes",
      C: "No existe tratamiento antiviral efectivo disponible para la hepatitis B crónica",
      D: "El tratamiento antiviral está indicado en todos los pacientes con hepatitis B crónica independientemente de los niveles de ALT o la fase de la infección",
      E: "Los corticoides son el tratamiento de primera línea para la hepatitis B crónica activa",
    },
    respuestaCorrecta: "A",
    explicacion: "Para el tratamiento de la hepatitis B crónica en fase activa (como en este caso, con ALT elevada y carga viral significativa), los antivirales de primera línea preferidos son entecavir o tenofovir (en sus formulaciones de disoproxil fumarato o alafenamida), dado su alta barrera genética al desarrollo de resistencia y su perfil favorable de eficacia y seguridad para el tratamiento a largo plazo, que frecuentemente se requiere de forma prolongada o indefinida en esta enfermedad crónica.",
    justificacionDistractores: {
      B: "La lamivudina tiene una barrera genética baja a la resistencia, con desarrollo relativamente rápido de mutaciones de resistencia durante el tratamiento prolongado, por lo que ya no se recomienda como primera línea, siendo reemplazada por antivirales con perfiles superiores como entecavir y tenofovir.",
      C: "Sí existen tratamientos antivirales efectivos disponibles y ampliamente utilizados para la hepatitis B crónica, que logran supresión viral sostenida en la mayoría de los pacientes tratados apropiadamente.",
      D: "El tratamiento antiviral no está indicado en todas las fases de la infección por hepatitis B crónica; por ejemplo, en la fase inmunotolerante (con ALT normal pese a alta carga viral) generalmente no se recomienda tratamiento inmediato, difiriendo según criterios específicos de cada fase.",
      E: "Los corticoides no son el tratamiento de la hepatitis B crónica activa; de hecho, la inmunosupresión sin cobertura antiviral concomitante puede precipitar una reactivación grave de la hepatitis B en portadores conocidos.",
    },
    pearls: [
      "En pacientes que requerirán inmunosupresión (por ejemplo, quimioterapia o terapias biológicas) y tienen infección por hepatitis B (incluso en fase inactiva), se recomienda iniciar profilaxis antiviral para prevenir la reactivación, un fenómeno potencialmente grave.",
    ],
    referencias: [
      {
        guia: "AASLD/IDSA Practice Guideline on treatment of chronic hepatitis B",
        organizacion: "AASLD/IDSA",
        anio: 2026,
        comentario: "Actualiza la guía de 2018. DOI 10.1097/HEP.0000000000001549",
      },
    ],
  },
  {
    id: "HEPATO-0005",
    especialidad: "Hepatología",
    tema: "Hepatitis C crónica",
    nivel: "Intermedio",
    tipo: "Tratamiento",
    enunciado: "Paciente con infección crónica por hepatitis C confirmada. ¿Cuál es la recomendación actual respecto a la indicación de tratamiento antiviral, y qué clase de fármacos representa el estándar actual?",
    opciones: {
      A: "Antivirales de acción directa para casi todos los pacientes, 8-12 semanas",
      B: "El tratamiento con interferón en monoterapia sigue siendo el estándar actual para la hepatitis C crónica",
      C: "El tratamiento antiviral solo está indicado si el paciente ya ha desarrollado cirrosis establecida, no antes",
      D: "No existe ningún tratamiento curativo disponible actualmente para la hepatitis C crónica",
      E: "El tratamiento de la hepatitis C crónica requiere obligatoriamente más de un año de duración en todos los casos",
    },
    respuestaCorrecta: "A",
    explicacion: "Los antivirales de acción directa (DAA) representan el estándar actual de tratamiento para la hepatitis C crónica, recomendados para prácticamente todos los pacientes con esta infección (con pocas excepciones, como aquellos con expectativa de vida muy limitada por otras condiciones no relacionadas), logrando tasas de curación (respuesta virológica sostenida) superiores al 95% con regímenes generalmente de corta duración (8-12 semanas), representando un cambio radical respecto a los tratamientos basados en interferón utilizados anteriormente.",
    justificacionDistractores: {
      B: "El interferón ya no es el estándar de tratamiento; ha sido ampliamente reemplazado por los antivirales de acción directa, que ofrecen mayor eficacia, mejor tolerabilidad, y regímenes de tratamiento más cortos y simples.",
      C: "El tratamiento con DAA está recomendado para prácticamente todos los pacientes con hepatitis C crónica, independientemente del grado de fibrosis o si ya han desarrollado cirrosis; de hecho, se recomienda el tratamiento temprano para prevenir la progresión a cirrosis y sus complicaciones.",
      D: "Los antivirales de acción directa ofrecen tasas de curación muy altas (superiores al 95%), representando un tratamiento efectivamente curativo para la gran mayoría de los pacientes tratados.",
      E: "Los regímenes actuales con DAA típicamente duran entre 8 y 12 semanas (con algunas excepciones específicas de mayor duración en ciertos escenarios complejos), no requieren obligatoriamente más de un año de tratamiento en la mayoría de los casos.",
    },
    pearls: [
      "Los regímenes pangenotípicos (como sofosbuvir/velpatasvir o glecaprevir/pibrentasvir), efectivos contra todos los genotipos del virus de la hepatitis C, han simplificado considerablemente el tratamiento al eliminar la necesidad de genotipificación previa en muchos contextos clínicos.",
      "Antes de iniciar, compruebe HBsAg y anti-HBc: los antivirales de acción directa pueden reactivar la hepatitis B.",
    ],
    referencias: [
      {
        guia: "AASLD-IDSA Recommendations for Testing, Managing, and Treating Hepatitis C Virus Infection",
        anio: 2023,
        organizacion: "AASLD/IDSA",
      },
    ],
  },
  {
    id: "HEPATO-0006",
    especialidad: "Hepatología",
    tema: "Hepatitis autoinmune",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado: "Mujer joven presenta elevación marcada de transaminasas, hipergammaglobulinemia, y anticuerpos antinucleares y antimúsculo liso positivos. La biopsia hepática muestra hepatitis de interfase con infiltrado linfoplasmocitario. ¿Cuál es el diagnóstico más probable, y cuál es el tratamiento de primera línea?",
    opciones: {
      A: "Hepatitis autoinmune; corticoide con azatioprina",
      B: "Hepatitis autoinmune; ácido ursodesoxicólico",
      C: "Colangitis biliar primaria; ácido ursodesoxicólico",
      D: "Enfermedad de Wilson; penicilamina",
      E: "Hepatitis por fármacos; suspender y observar",
    },
    respuestaCorrecta: "A",
    explicacion: "El cuadro de elevación marcada de transaminasas, hipergammaglobulinemia, autoanticuerpos característicos (antinucleares, antimúsculo liso), junto con el hallazgo histopatológico de hepatitis de interfase con infiltrado linfoplasmocitario en la biopsia, es característico de hepatitis autoinmune. El tratamiento de primera línea son los corticoides, frecuentemente combinados con azatioprina como agente ahorrador de corticoide para el tratamiento de mantenimiento a largo plazo, con la mayoría de los pacientes respondiendo favorablemente a este esquema.",
    justificacionDistractores: {
      B: "Es el tratamiento de la colangitis biliar primaria.",
      C: "Tiene patrón colestásico y anticuerpos antimitocondriales.",
      D: "Se descarta con ceruloplasmina y cobre urinario. No explica los autoanticuerpos con hipergammaglobulinemia.",
      E: "Puede imitarla (nitrofurantoína, minociclina), pero sin exposición y con esta histología se trata como autoinmune.",
    },
    pearls: [
      "La respuesta favorable al tratamiento con corticoides puede usarse como criterio de apoyo diagnóstico en casos de hepatitis autoinmune con presentación atípica o incierta, aunque el diagnóstico idealmente se establece antes de iniciar el tratamiento cuando sea posible.",
      "Mida la actividad de TPMT antes de la azatioprina. La budesonida es una alternativa si no hay cirrosis.",
    ],
    referencias: [
      {
        guia: "AASLD Practice Guidance: Diagnosis and Management of Autoimmune Hepatitis",
        anio: 2019,
        organizacion: "AASLD",
      },
    ],
  },
  {
    id: "HEPATO-0007",
    especialidad: "Hepatología",
    tema: "Enfermedad hepática esteatósica metabólica (MASLD)",
    nivel: "Básico",
    tipo: "Diagnóstico",
    enunciado: "Paciente de 52 años con obesidad, diabetes tipo 2 y esteatosis hepática en una ecografía. No consume alcohol de forma significativa. ¿Cuál es el diagnóstico y el primer paso?",
    opciones: {
      A: "Enfermedad esteatósica metabólica (MASLD); calcular FIB-4 y bajar de peso",
      B: "MASLD; biopsia hepática para estadificar",
      C: "MASLD; ecografía de control en un año, sin más estudio",
      D: "Hepatitis alcohólica; abstinencia y prednisolona",
      E: "MASLD; suspender la estatina si la toma",
    },
    respuestaCorrecta: "A",
    explicacion: "La esteatosis con al menos un factor de riesgo cardiometabólico y sin consumo significativo de alcohol se llama enfermedad hepática esteatósica asociada a disfunción metabólica (MASLD). El nombre sustituyó en 2023 a 'hígado graso no alcohólico'. El primer paso es estimar la fibrosis con FIB-4: si es menor de 1.3, se controla en atención primaria; si es de 1.3 o más, se pide elastografía. La base del tratamiento es bajar de peso y controlar la diabetes, los lípidos y la presión.",
    justificacionDistractores: {
      B: "La fibrosis se evalúa primero con FIB-4 y elastografía. La biopsia se reserva para los casos dudosos.",
      C: "Lo que define el pronóstico es la fibrosis, y la ecografía no la mide.",
      D: "No hay consumo significativo ni cuadro clínico compatible.",
      E: "Las estatinas son seguras y reducen el riesgo cardiovascular, primera causa de muerte en estos pacientes.",
    },
    pearls: [
      "Metas de peso: 5% mejora la esteatosis, 7-10% la inflamación y 10% o más la fibrosis.",
      "En esteatohepatitis con fibrosis F2-F3, Estados Unidos aprobó resmetirom (2024) y semaglutida 2.4 mg (2025).",
      "FIB-4 = (edad × AST) / (plaquetas × √ALT). En mayores de 65 años el corte inferior es 2.0. Puede calcularlo en la sección Práctica.",
    ],
    referencias: [
      {
        guia: "AASLD Practice Guidance on the clinical assessment and management of nonalcoholic fatty liver disease",
        organizacion: "AASLD",
        anio: 2023,
      },
      {
        guia: "A multisociety Delphi consensus statement on new fatty liver disease nomenclature",
        organizacion: "AASLD/EASL/ALEH",
        anio: 2023,
      },
    ],
  },
  {
    id: "HEPATO-0008",
    especialidad: "Hepatología",
    tema: "Hemocromatosis hereditaria",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado: "Paciente presenta fatiga, artralgias, pigmentación cutánea aumentada, y hallazgos de laboratorio con saturación de transferrina marcadamente elevada y ferritina sérica elevada. ¿Cuál es el diagnóstico más probable, y cuál es el tratamiento de primera línea para reducir la sobrecarga de hierro?",
    opciones: {
      A: "Hemocromatosis hereditaria; flebotomías",
      B: "Hemocromatosis hereditaria; deferasirox",
      C: "Porfiria cutánea tarda; hidroxicloroquina en dosis baja",
      D: "Síndrome metabólico con hiperferritinemia; bajar de peso",
      E: "Enfermedad de Addison; hidrocortisona",
    },
    respuestaCorrecta: "A",
    explicacion: "El cuadro de fatiga, artralgias, pigmentación cutánea (a veces descrita como 'diabetes bronceada' cuando se asocia a diabetes), junto con saturación de transferrina marcadamente elevada y ferritina elevada, es característico de hemocromatosis hereditaria, una condición de sobrecarga de hierro de origen genético. El tratamiento de primera línea es la flebotomía terapéutica regular, un procedimiento simple y efectivo que reduce la sobrecarga de hierro corporal, pudiendo prevenir o incluso revertir parcialmente algunas complicaciones si el tratamiento se inicia antes de que se desarrolle daño orgánico irreversible significativo.",
    justificacionDistractores: {
      B: "Los quelantes se reservan para quien no tolera las flebotomías o tiene anemia.",
      C: "Da ampollas en zonas expuestas al sol. Puede coexistir con sobrecarga de hierro.",
      D: "La ferritina puede ser alta, pero la saturación de transferrina suele ser normal.",
      E: "Produce hiperpigmentación, pero no sobrecarga de hierro.",
    },
    pearls: [
      "El inicio temprano del tratamiento con flebotomía, antes del desarrollo de cirrosis, se asocia con una expectativa de vida comparable a la población general, subrayando la importancia del diagnóstico y tratamiento oportunos en esta condición.",
      "Se confirma con genotipo HFE (C282Y homocigoto). Meta de ferritina 50-100 ng/mL. Evite los mariscos crudos por el riesgo de sepsis por Vibrio vulnificus.",
    ],
    referencias: [
      {
        guia: "ACG Clinical Guideline: Hereditary Hemochromatosis",
        organizacion: "ACG",
        anio: 2019,
      },
      {
        guia: "EASL Clinical Practice Guidelines on haemochromatosis",
        organizacion: "EASL",
        anio: 2022,
      },
    ],
  },
  {
    id: "HEPATO-0009",
    especialidad: "Hepatología",
    tema: "Enfermedad de Wilson",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado: "Paciente joven presenta manifestaciones hepáticas (elevación de transaminasas) junto con síntomas neuropsiquiátricos (temblor, cambios de comportamiento), con ceruloplasmina sérica baja. ¿Cuál es el diagnóstico más probable, y qué hallazgo oftalmológico característico debe buscarse mediante examen con lámpara de hendidura?",
    opciones: {
      A: "Enfermedad de Wilson; anillos de Kayser-Fleischer",
      B: "Enfermedad de Wilson; cataratas subcapsulares posteriores",
      C: "Deficiencia de alfa-1 antitripsina; embriotoxon posterior",
      D: "Hepatitis autoinmune; uveítis anterior",
      E: "Enfermedad de Huntington; movimientos sacádicos lentos",
    },
    respuestaCorrecta: "A",
    explicacion: "El cuadro de manifestaciones hepáticas junto con síntomas neuropsiquiátricos en un paciente joven, con ceruloplasmina sérica baja, es sugestivo de enfermedad de Wilson, un trastorno hereditario del metabolismo del cobre. Deben buscarse los anillos de Kayser-Fleischer mediante examen oftalmológico con lámpara de hendidura, un hallazgo característico (depósito de cobre en la córnea) que está presente en la gran mayoría de los pacientes con manifestaciones neurológicas de la enfermedad, aunque su ausencia no descarta completamente el diagnóstico, particularmente en presentaciones predominantemente hepáticas.",
    justificacionDistractores: {
      B: "Las cataratas de Wilson son 'en girasol' y poco frecuentes. El hallazgo a buscar son los anillos.",
      C: "No causa síntomas neuropsiquiátricos. El embriotoxon es propio del síndrome de Alagille.",
      D: "No explica el temblor ni la ceruloplasmina baja.",
      E: "No afecta el hígado.",
    },
    pearls: [
      "La enfermedad de Wilson debe considerarse en el diagnóstico diferencial de cualquier paciente joven (generalmente menor de 40 años) con enfermedad hepática inexplicada, especialmente si se acompaña de manifestaciones neuropsiquiátricas, dado que es una causa tratable de enfermedad hepática que de otra forma podría progresar a falla hepática si no se reconoce oportunamente.",
    ],
    referencias: [
      {
        guia: "AASLD Practice Guidance: Diagnosis and Treatment of Wilson Disease",
        anio: 2022,
        organizacion: "AASLD",
      },
    ],
  },
  {
    id: "HEPATO-0010",
    especialidad: "Hepatología",
    tema: "Colangitis biliar primaria",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado: "Mujer de 52 años presenta prurito y fatiga crónicos, con elevación predominante de fosfatasa alcalina y gamma-glutamil transferasa (patrón colestásico), y anticuerpos antimitocondriales positivos. ¿Cuál es el diagnóstico más probable, y cuál es el tratamiento de primera línea?",
    opciones: {
      A: "Colangitis biliar primaria; ácido ursodesoxicólico 13-15 mg/kg al día",
      B: "Colangitis esclerosante primaria; ácido ursodesoxicólico en dosis altas",
      C: "Colangitis biliar primaria; prednisona",
      D: "Colestasis por coledocolitiasis; CPRE",
      E: "Hepatitis autoinmune; azatioprina",
    },
    respuestaCorrecta: "A",
    explicacion: "El cuadro de prurito y fatiga crónicos, con un patrón bioquímico colestásico (elevación predominante de fosfatasa alcalina y GGT) y anticuerpos antimitocondriales positivos, en una mujer de mediana edad, es característico de colangitis biliar primaria (anteriormente denominada cirrosis biliar primaria). El tratamiento de primera línea es el ácido ursodesoxicólico, que ha demostrado mejorar los parámetros bioquímicos hepáticos y, en una proporción significativa de pacientes, retrasar la progresión de la enfermedad hacia fibrosis avanzada.",
    justificacionDistractores: {
      B: "Se asocia a colitis ulcerosa y se ve en la colangiorresonancia. Las dosis altas resultaron dañinas.",
      C: "Los corticoides no son el tratamiento, salvo superposición con hepatitis autoinmune.",
      D: "No explica los anticuerpos antimitocondriales.",
      E: "Predomina la elevación de transaminasas, con antimúsculo liso.",
    },
    pearls: [
      "Si la respuesta al año es insuficiente, se añade elafibranor o seladelpar, o bezafibrato donde esté disponible.",
      "El ácido obeticólico se retiró del mercado de Estados Unidos en septiembre de 2025, y la Unión Europea ya había revocado su autorización. No debe figurar como segunda línea.",
    ],
    referencias: [
      {
        guia: "AASLD Practice Guidance for the Diagnosis and Treatment of Primary Biliary Cholangitis",
        anio: 2019,
        organizacion: "AASLD",
      },
    ],
  },
  {
    id: "HEPATO-0011",
    especialidad: "Hepatología",
    tema: "Hepatitis alcohólica",
    nivel: "Avanzado",
    tipo: "Tratamiento",
    enunciado: "Paciente con antecedente de consumo crónico de alcohol presenta ictericia de inicio reciente, fiebre, y deterioro de la función hepática, con MELD de 24 y función discriminante de Maddrey de 45. ¿Cuál es una consideración terapéutica específica en este contexto, más allá del manejo de soporte general y la abstinencia de alcohol?",
    opciones: {
      A: "Prednisolona 40 mg al día, si no hay contraindicación",
      B: "Pentoxifilina",
      C: "Infliximab",
      D: "Factor estimulante de colonias de granulocitos",
      E: "Antibiótico profiláctico de rutina",
    },
    respuestaCorrecta: "A",
    explicacion: "En pacientes con hepatitis alcohólica severa (definida frecuentemente por un score de Maddrey/función discriminante elevado), se considera el tratamiento con corticoides (como la prednisolona) en pacientes seleccionados sin contraindicaciones significativas (como infección activa no controlada, sangrado gastrointestinal activo, o falla renal significativa), ya que ha demostrado beneficio en la reducción de la mortalidad a corto plazo en este subgrupo específico de enfermedad severa, aunque el impacto en la supervivencia a más largo plazo es menos claro.",
    justificacionDistractores: {
      B: "STOPAH no mostró beneficio.",
      C: "Aumentó las infecciones graves y la mortalidad.",
      D: "Los resultados fueron contradictorios y los ensayos europeos negativos.",
      E: "La amoxicilina-clavulánico añadida a prednisolona no mejoró la supervivencia.",
    },
    pearls: [
      "La regla de Lille, calculada después de 7 días de tratamiento con corticoides, ayuda a identificar a los pacientes que no están respondiendo adecuadamente al tratamiento, permitiendo la suspensión temprana de los corticoides en los no respondedores para evitar exposición innecesaria a sus riesgos.",
      "La guía ACG 2024 prefiere el MELD (>20 indica gravedad) sobre el Maddrey (≥32). Modelo de Lille al día 7: si es mayor de 0.45, suspenda la prednisolona. La N-acetilcisteína IV puede añadirse.",
    ],
    referencias: [
      {
        guia: "ACG Clinical Guideline: Alcohol-Associated Liver Disease",
        organizacion: "ACG",
        anio: 2024,
        comentario: "Sustituye a la de 2018. DOI 10.14309/ajg.0000000000002572",
      },
    ],
  },
];

MedIntBankLoader.registrarLote(PREGUNTAS_HEPATOLOGIA);
