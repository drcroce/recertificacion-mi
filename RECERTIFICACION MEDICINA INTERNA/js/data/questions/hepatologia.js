/**
 * data/questions/hepatologia.js
 * Referencias: AASLD guías de encefalopatía hepática 2014, ascitis
 * y peritonitis bacteriana espontánea 2021, profilaxis de hemorragia
 * variceal 2017 (guías AASLD/ACG vigentes sin actualización mayor
 * posterior identificada).
 */

const PREGUNTAS_HEPATOLOGIA = [
  {
    id: "HEPATO-0001",
    especialidad: "Hepatología",
    tema: "Encefalopatía hepática",
    nivel: "Intermedio",
    tipo: "Tratamiento",
    enunciado:
      "Paciente con cirrosis hepática desarrolla confusión, asterixis y desorientación, sin evidencia de otra causa identificable tras evaluación inicial. ¿Cuál es el tratamiento de primera línea para la encefalopatía hepática?",
    opciones: {
      A: "Lactulosa oral o por sonda, titulada para lograr 2-3 deposiciones blandas al día",
      B: "Restricción proteica estricta y prolongada como pilar principal del tratamiento",
      C: "Antibióticos intravenosos de amplio espectro como primera línea, sin lactulosa",
      D: "Sedación con benzodiacepinas para controlar la agitación asociada",
      E: "Diálisis de urgencia como primera línea en todos los casos",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El tratamiento de primera línea de la encefalopatía hepática es la lactulosa, un disacárido no absorbible que reduce la producción y absorción de amoníaco intestinal, titulada para lograr 2-3 deposiciones blandas al día. La rifaximina se agrega como terapia adicional en casos recurrentes o refractarios a lactulosa sola, pero no reemplaza a la lactulosa como primera línea.",
    justificacionDistractores: {
      B: "La restricción proteica estricta y prolongada ya no se recomienda, ya que puede empeorar el estado nutricional del paciente cirrótico sin beneficio claro sobre la encefalopatía; se prefiere mantener un aporte proteico adecuado.",
      C: "Los antibióticos no son el tratamiento de primera línea de la encefalopatía hepática en ausencia de una infección identificada como factor precipitante; la lactulosa es el pilar inicial del tratamiento específico.",
      D: "Las benzodiacepinas deben evitarse en pacientes con encefalopatía hepática, ya que pueden empeorar el estado de conciencia y precipitar o agravar el cuadro, dado el metabolismo hepático alterado de estos fármacos.",
      E: "La diálisis no es el tratamiento de primera línea de la encefalopatía hepática estándar; se reserva para situaciones específicas de falla renal asociada u otras indicaciones, no como manejo inicial habitual.",
    },
    pearls: [
      "Siempre debe buscarse un factor precipitante de la encefalopatía hepática (infección, sangrado gastrointestinal, deshidratación, estreñimiento, incumplimiento de lactulosa, uso de sedantes) además de iniciar el tratamiento específico.",
    ],
    referencias: [
      { guia: "Hepatic Encephalopathy in Chronic Liver Disease: Practice Guideline by the AASLD and EASL", anio: 2014, organizacion: "AASLD/EASL" },
    ],
  },
  {
    id: "HEPATO-0002",
    especialidad: "Hepatología",
    tema: "Peritonitis bacteriana espontánea",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con cirrosis y ascitis presenta fiebre y dolor abdominal. El recuento de neutrófilos en líquido ascítico es de 350 células/mm³. ¿Cuál es el diagnóstico más probable y la conducta apropiada?",
    opciones: {
      A: "No cumple criterio diagnóstico de peritonitis bacteriana espontánea, ya que el umbral de neutrófilos no está alcanzado",
      B: "Peritonitis bacteriana espontánea; se diagnostica con un recuento de neutrófilos en líquido ascítico ≥250 células/mm³, por lo que este paciente cumple el criterio y debe iniciarse antibiótico empírico de inmediato",
      C: "Requiere cultivo positivo del líquido ascítico antes de poder iniciar cualquier tratamiento antibiótico",
      D: "El diagnóstico requiere laparotomía exploradora para confirmación",
      E: "Ascitis no complicada; no requiere ninguna intervención adicional",
    },
    respuestaCorrecta: "B",
    explicacion:
      "El diagnóstico de peritonitis bacteriana espontánea se establece con un recuento de neutrófilos en líquido ascítico ≥250 células/mm³, independientemente de si el cultivo es positivo o negativo (existe la entidad de 'ascitis neutrocítica con cultivo negativo', que se trata igual que la PBE con cultivo positivo). Con 350 células/mm³, este paciente cumple el criterio diagnóstico y debe iniciarse tratamiento antibiótico empírico de inmediato, sin esperar el resultado del cultivo.",
    justificacionDistractores: {
      A: "El umbral diagnóstico es ≥250 células/mm³; un valor de 350 supera claramente ese umbral y sí cumple el criterio diagnóstico.",
      C: "El tratamiento antibiótico empírico se inicia con el recuento de neutrófilos ≥250 células/mm³, sin necesidad de esperar el resultado del cultivo, que en muchos casos puede ser negativo pese a infección real (baja sensibilidad del cultivo estándar).",
      D: "El diagnóstico de PBE es bioquímico (recuento de neutrófilos en líquido ascítico obtenido por paracentesis diagnóstica), no requiere un procedimiento quirúrgico como laparotomía.",
      E: "Con un recuento de neutrófilos ≥250 células/mm³ y clínica compatible (fiebre, dolor abdominal), no se trata de ascitis no complicada; requiere tratamiento antibiótico activo por la sospecha de infección del líquido ascítico.",
    },
    pearls: [
      "Todo paciente cirrótico con ascitis que se hospitaliza, o que presenta deterioro clínico inexplicado, debe someterse a paracentesis diagnóstica para descartar peritonitis bacteriana espontánea, incluso sin síntomas abdominales floridos.",
    ],
    referencias: [
      { guia: "AASLD Practice Guidance: Diagnosis, Evaluation, and Management of Ascites, Spontaneous Bacterial Peritonitis and Hepatorenal Syndrome", anio: 2021, organizacion: "AASLD" },
    ],
  },
  {
    id: "HEPATO-0003",
    especialidad: "Hepatología",
    tema: "Profilaxis de hemorragia variceal",
    nivel: "Intermedio",
    tipo: "Prevención",
    enunciado:
      "Paciente con cirrosis hepática, en quien la endoscopia de tamizaje detecta várices esofágicas de mediano tamaño sin sangrado previo. ¿Cuál es la estrategia de profilaxis primaria más apropiada para prevenir el primer episodio de hemorragia variceal?",
    opciones: {
      A: "Un betabloqueante no selectivo (como propranolol o carvedilol) o la ligadura endoscópica con bandas, según las características del paciente y disponibilidad",
      B: "Anticoagulación profiláctica con heparina de bajo peso molecular",
      C: "Cirugía de derivación portosistémica de forma profiláctica en todos los casos",
      D: "No se recomienda ninguna intervención hasta que ocurra el primer episodio de sangrado",
      E: "Antibióticos profilácticos continuos como única medida preventiva del sangrado variceal",
    },
    respuestaCorrecta: "A",
    explicacion:
      "Para la profilaxis primaria de hemorragia variceal en pacientes con várices de mediano-gran tamaño, las opciones recomendadas son un betabloqueante no selectivo (propranolol, nadolol, o carvedilol) o la ligadura endoscópica con bandas, eligiendo según las características del paciente, preferencias, y disponibilidad local, ya que ambas estrategias han demostrado reducir el riesgo de un primer sangrado.",
    justificacionDistractores: {
      B: "La anticoagulación no tiene un rol en la profilaxis de hemorragia variceal; de hecho, los pacientes cirróticos con várices tienen mayor riesgo de sangrado, por lo que la anticoagulación debe manejarse con precaución en este contexto, no usarse como medida preventiva del sangrado variceal.",
      C: "La cirugía de derivación portosistémica no es la primera línea de profilaxis primaria; se reserva para casos refractarios a tratamiento médico/endoscópico o situaciones específicas, no como estrategia profiláctica inicial en todos los casos.",
      D: "Esperar al primer episodio de sangrado sin profilaxis expone al paciente a un evento potencialmente mortal que podría prevenirse; la profilaxis primaria está indicada precisamente para evitar ese primer episodio en várices de riesgo significativo.",
      E: "Los antibióticos profilácticos se usan en el contexto de un sangrado variceal agudo activo (para prevenir infecciones bacterianas asociadas), no como estrategia de profilaxis primaria para prevenir el primer sangrado en un paciente que aún no ha sangrado.",
    },
    pearls: [
      "Los antibióticos profilácticos (como norfloxacino o ceftriaxona) sí tienen un rol importante, pero en el contexto de un episodio agudo de hemorragia variceal ya ocurrido, no en la profilaxis primaria antes del primer sangrado.",
      "La actualización AASLD 2024 introdujo un cambio de paradigma relevante: recomienda iniciar betabloqueante no selectivo tempranamente ante evidencia de hipertensión portal clínicamente significativa, incluso antes de documentar várices en la endoscopia — no solo una vez que las várices ya están presentes.",
    ],
    referencias: [
      { guia: "AASLD Practice Guidance on Risk Stratification and Management of Portal Hypertension and Varices in Cirrhosis", anio: 2024, organizacion: "AASLD" },
    ],
  },
  {
    id: "HEPATO-0004",
    especialidad: "Hepatología",
    tema: "Hepatitis B crónica",
    nivel: "Intermedio",
    tipo: "Tratamiento",
    enunciado:
      "Paciente con hepatitis B crónica, HBeAg positivo, ALT elevada más de 2 veces el límite superior normal, y carga viral de HBV DNA significativamente elevada. ¿Cuáles son los antivirales de primera línea preferidos para el tratamiento, dado su alta barrera genética a la resistencia?",
    opciones: {
      A: "Entecavir o tenofovir (en sus formulaciones disponibles, TDF o TAF), preferidos como primera línea por su alta barrera genética a la resistencia y perfil de eficacia y seguridad a largo plazo",
      B: "Lamivudina en monoterapia, dado su perfil superior de resistencia comparado con los antivirales más recientes",
      C: "No existe tratamiento antiviral efectivo disponible para la hepatitis B crónica",
      D: "El tratamiento antiviral está indicado en todos los pacientes con hepatitis B crónica independientemente de los niveles de ALT o la fase de la infección",
      E: "Los corticoides son el tratamiento de primera línea para la hepatitis B crónica activa",
    },
    respuestaCorrecta: "A",
    explicacion:
      "Para el tratamiento de la hepatitis B crónica en fase activa (como en este caso, con ALT elevada y carga viral significativa), los antivirales de primera línea preferidos son entecavir o tenofovir (en sus formulaciones de disoproxil fumarato o alafenamida), dado su alta barrera genética al desarrollo de resistencia y su perfil favorable de eficacia y seguridad para el tratamiento a largo plazo, que frecuentemente se requiere de forma prolongada o indefinida en esta enfermedad crónica.",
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
      { guia: "Update on Prevention, Diagnosis, and Treatment of Chronic Hepatitis B", anio: 2018, organizacion: "AASLD" },
    ],
  },
  {
    id: "HEPATO-0005",
    especialidad: "Hepatología",
    tema: "Hepatitis C crónica",
    nivel: "Intermedio",
    tipo: "Tratamiento",
    enunciado:
      "Paciente con infección crónica por hepatitis C confirmada. ¿Cuál es la recomendación actual respecto a la indicación de tratamiento antiviral, y qué clase de fármacos representa el estándar actual?",
    opciones: {
      A: "El tratamiento con antivirales de acción directa (DAA) está recomendado para prácticamente todos los pacientes con infección crónica por hepatitis C (salvo aquellos con expectativa de vida muy limitada por otras causas), logrando tasas de curación superiores al 95% con regímenes generalmente de 8-12 semanas",
      B: "El tratamiento con interferón en monoterapia sigue siendo el estándar actual para la hepatitis C crónica",
      C: "El tratamiento antiviral solo está indicado si el paciente ya ha desarrollado cirrosis establecida, no antes",
      D: "No existe ningún tratamiento curativo disponible actualmente para la hepatitis C crónica",
      E: "El tratamiento de la hepatitis C crónica requiere obligatoriamente más de un año de duración en todos los casos",
    },
    respuestaCorrecta: "A",
    explicacion:
      "Los antivirales de acción directa (DAA) representan el estándar actual de tratamiento para la hepatitis C crónica, recomendados para prácticamente todos los pacientes con esta infección (con pocas excepciones, como aquellos con expectativa de vida muy limitada por otras condiciones no relacionadas), logrando tasas de curación (respuesta virológica sostenida) superiores al 95% con regímenes generalmente de corta duración (8-12 semanas), representando un cambio radical respecto a los tratamientos basados en interferón utilizados anteriormente.",
    justificacionDistractores: {
      B: "El interferón ya no es el estándar de tratamiento; ha sido ampliamente reemplazado por los antivirales de acción directa, que ofrecen mayor eficacia, mejor tolerabilidad, y regímenes de tratamiento más cortos y simples.",
      C: "El tratamiento con DAA está recomendado para prácticamente todos los pacientes con hepatitis C crónica, independientemente del grado de fibrosis o si ya han desarrollado cirrosis; de hecho, se recomienda el tratamiento temprano para prevenir la progresión a cirrosis y sus complicaciones.",
      D: "Los antivirales de acción directa ofrecen tasas de curación muy altas (superiores al 95%), representando un tratamiento efectivamente curativo para la gran mayoría de los pacientes tratados.",
      E: "Los regímenes actuales con DAA típicamente duran entre 8 y 12 semanas (con algunas excepciones específicas de mayor duración en ciertos escenarios complejos), no requieren obligatoriamente más de un año de tratamiento en la mayoría de los casos.",
    },
    pearls: [
      "Los regímenes pangenotípicos (como sofosbuvir/velpatasvir o glecaprevir/pibrentasvir), efectivos contra todos los genotipos del virus de la hepatitis C, han simplificado considerablemente el tratamiento al eliminar la necesidad de genotipificación previa en muchos contextos clínicos.",
    ],
    referencias: [
      { guia: "AASLD-IDSA Recommendations for Testing, Managing, and Treating Hepatitis C Virus Infection", anio: 2023, organizacion: "AASLD/IDSA" },
    ],
  },
  {
    id: "HEPATO-0006",
    especialidad: "Hepatología",
    tema: "Hepatitis autoinmune",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Mujer joven presenta elevación marcada de transaminasas, hipergammaglobulinemia, y anticuerpos antinucleares y antimúsculo liso positivos. La biopsia hepática muestra hepatitis de interfase con infiltrado linfoplasmocitario. ¿Cuál es el diagnóstico más probable, y cuál es el tratamiento de primera línea?",
    opciones: {
      A: "Hepatitis autoinmune; el tratamiento de primera línea son los corticoides (frecuentemente combinados con azatioprina como agente ahorrador de corticoide para el mantenimiento a largo plazo), a los que la mayoría de los pacientes responden favorablemente",
      B: "Hepatitis viral aguda, que se descarta automáticamente sin necesidad de estudios serológicos virales específicos",
      C: "Los corticoides están contraindicados en el tratamiento de la hepatitis autoinmune",
      D: "El diagnóstico de hepatitis autoinmune no requiere biopsia hepática ni ningún estudio inmunológico, basándose únicamente en la elevación de transaminasas",
      E: "La hepatitis autoinmune no responde a ningún tratamiento inmunosupresor disponible",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El cuadro de elevación marcada de transaminasas, hipergammaglobulinemia, autoanticuerpos característicos (antinucleares, antimúsculo liso), junto con el hallazgo histopatológico de hepatitis de interfase con infiltrado linfoplasmocitario en la biopsia, es característico de hepatitis autoinmune. El tratamiento de primera línea son los corticoides, frecuentemente combinados con azatioprina como agente ahorrador de corticoide para el tratamiento de mantenimiento a largo plazo, con la mayoría de los pacientes respondiendo favorablemente a este esquema.",
    justificacionDistractores: {
      B: "Aunque debe descartarse hepatitis viral mediante serologías específicas como parte de la evaluación diagnóstica diferencial, el patrón descrito (autoanticuerpos, hipergammaglobulinemia, hallazgos histopatológicos específicos) apunta claramente hacia hepatitis autoinmune, no hacia una causa viral aguda.",
      C: "Los corticoides son precisamente el tratamiento de primera línea de la hepatitis autoinmune, con respuesta favorable en la mayoría de los pacientes tratados apropiadamente; no están contraindicados en esta condición.",
      D: "El diagnóstico de hepatitis autoinmune requiere una evaluación integral que incluye estudios serológicos (autoanticuerpos, niveles de inmunoglobulinas) y frecuentemente biopsia hepática para confirmar el patrón histopatológico característico, no se basa únicamente en la elevación de transaminasas.",
      E: "La hepatitis autoinmune responde favorablemente al tratamiento inmunosupresor (corticoides, con o sin azatioprina) en la mayoría de los casos, siendo esta respuesta terapéutica incluso parte de los criterios diagnósticos de apoyo en casos de incertidumbre.",
    },
    pearls: [
      "La respuesta favorable al tratamiento con corticoides puede usarse como criterio de apoyo diagnóstico en casos de hepatitis autoinmune con presentación atípica o incierta, aunque el diagnóstico idealmente se establece antes de iniciar el tratamiento cuando sea posible.",
    ],
    referencias: [
      { guia: "AASLD Practice Guidance: Diagnosis and Management of Autoimmune Hepatitis", anio: 2019, organizacion: "AASLD" },
    ],
  },
  {
    id: "HEPATO-0007",
    especialidad: "Hepatología",
    tema: "Enfermedad hepática grasa no alcohólica",
    nivel: "Básico",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con obesidad, diabetes tipo 2, y esteatosis hepática identificada incidentalmente por ecografía, sin consumo significativo de alcohol. ¿Cuál es el diagnóstico más probable, y cuál es el pilar fundamental del tratamiento inicial?",
    opciones: {
      A: "Enfermedad hepática grasa asociada a disfunción metabólica (anteriormente denominada enfermedad hepática grasa no alcohólica); el pilar fundamental del tratamiento inicial es la modificación del estilo de vida, incluyendo pérdida de peso gradual y sostenida, que ha demostrado mejorar tanto la esteatosis como, en grados suficientes de pérdida de peso, la inflamación y fibrosis asociadas",
      B: "Hepatitis alcohólica, que se diagnostica independientemente del antecedente de consumo de alcohol del paciente",
      C: "No existe ninguna intervención efectiva para modificar el curso de esta condición una vez diagnosticada",
      D: "El diagnóstico requiere obligatoriamente biopsia hepática en todos los casos antes de poder iniciar cualquier manejo",
      E: "La diabetes tipo 2 y la obesidad no tienen ninguna relación reconocida con el desarrollo de esteatosis hepática",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El cuadro de esteatosis hepática en el contexto de factores de riesgo metabólico (obesidad, diabetes tipo 2), sin consumo significativo de alcohol, es característico de la enfermedad hepática grasa asociada a disfunción metabólica (terminología actualizada de la anteriormente llamada enfermedad hepática grasa no alcohólica). El pilar fundamental del tratamiento inicial es la modificación del estilo de vida, particularmente la pérdida de peso gradual y sostenida (con mayores porcentajes de pérdida de peso asociados a mayor beneficio, incluyendo mejoría de la fibrosis en pérdidas más significativas), junto con el manejo de las comorbilidades metabólicas asociadas.",
    justificacionDistractores: {
      B: "El diagnóstico de hepatitis alcohólica requiere específicamente un antecedente de consumo significativo de alcohol; en este caso se especifica la ausencia de ese antecedente, orientando hacia una causa metabólica en lugar de alcohólica.",
      C: "Sí existen intervenciones efectivas, particularmente la modificación del estilo de vida (pérdida de peso, ejercicio, manejo de comorbilidades metabólicas), que pueden mejorar significativamente el curso de esta enfermedad, especialmente en etapas tempranas.",
      D: "La biopsia hepática no es obligatoria en todos los casos para iniciar el manejo inicial; se reserva frecuentemente para casos con incertidumbre diagnóstica o para evaluar el grado de fibrosis cuando esto es clínicamente relevante para las decisiones de manejo.",
      E: "La diabetes tipo 2 y la obesidad son factores de riesgo bien reconocidos y estrechamente asociados con el desarrollo de esteatosis hepática de origen metabólico, siendo parte del síndrome metabólico ampliamente relacionado con esta condición hepática.",
    },
    pearls: [
      "Una pérdida de peso de al menos el 7-10% del peso corporal se ha asociado con mejoría no solo de la esteatosis, sino también de la inflamación y, en algunos casos, de la fibrosis hepática en pacientes con esta condición.",
    ],
    referencias: [
      { guia: "AASLD Practice Guidance on the Clinical Assessment and Management of Nonalcoholic Fatty Liver Disease", anio: 2023, organizacion: "AASLD" },
    ],
  },
  {
    id: "HEPATO-0008",
    especialidad: "Hepatología",
    tema: "Hemocromatosis hereditaria",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente presenta fatiga, artralgias, pigmentación cutánea aumentada, y hallazgos de laboratorio con saturación de transferrina marcadamente elevada y ferritina sérica elevada. ¿Cuál es el diagnóstico más probable, y cuál es el tratamiento de primera línea para reducir la sobrecarga de hierro?",
    opciones: {
      A: "Hemocromatosis hereditaria; el tratamiento de primera línea es la flebotomía terapéutica regular, que reduce eficazmente la sobrecarga de hierro y puede prevenir o revertir algunas complicaciones asociadas si se inicia oportunamente",
      B: "La saturación de transferrina elevada no tiene ninguna relevancia diagnóstica en la evaluación de sobrecarga de hierro",
      C: "El tratamiento de primera línea es la quelación de hierro con deferoxamina en todos los casos de hemocromatosis hereditaria, sin considerar la flebotomía",
      D: "La hemocromatosis hereditaria no tiene ninguna relación con el desarrollo de complicaciones hepáticas a largo plazo",
      E: "El diagnóstico de hemocromatosis hereditaria no requiere ninguna prueba genética confirmatoria en ningún caso",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El cuadro de fatiga, artralgias, pigmentación cutánea (a veces descrita como 'diabetes bronceada' cuando se asocia a diabetes), junto con saturación de transferrina marcadamente elevada y ferritina elevada, es característico de hemocromatosis hereditaria, una condición de sobrecarga de hierro de origen genético. El tratamiento de primera línea es la flebotomía terapéutica regular, un procedimiento simple y efectivo que reduce la sobrecarga de hierro corporal, pudiendo prevenir o incluso revertir parcialmente algunas complicaciones si el tratamiento se inicia antes de que se desarrolle daño orgánico irreversible significativo.",
    justificacionDistractores: {
      B: "La saturación de transferrina elevada es precisamente uno de los hallazgos de laboratorio más característicos y de mayor utilidad diagnóstica inicial para la sobrecarga de hierro en la hemocromatosis hereditaria.",
      C: "La quelación de hierro se reserva típicamente para pacientes que no pueden tolerar la flebotomía (por ejemplo, por anemia significativa o acceso venoso difícil) o en sobrecargas de hierro de otras etiologías (como las transfusionales); la flebotomía sigue siendo el tratamiento de primera línea preferido en la hemocromatosis hereditaria con capacidad de tolerar el procedimiento.",
      D: "La hemocromatosis hereditaria no tratada puede llevar a complicaciones hepáticas significativas a largo plazo, incluyendo fibrosis, cirrosis, y aumento del riesgo de carcinoma hepatocelular, por el depósito progresivo de hierro en el tejido hepático.",
      E: "Las pruebas genéticas (particularmente para las mutaciones del gen HFE, como C282Y) son frecuentemente parte de la confirmación diagnóstica de la hemocromatosis hereditaria, especialmente cuando los hallazgos bioquímicos sugieren esta condición.",
    },
    pearls: [
      "El inicio temprano del tratamiento con flebotomía, antes del desarrollo de cirrosis, se asocia con una expectativa de vida comparable a la población general, subrayando la importancia del diagnóstico y tratamiento oportunos en esta condición.",
    ],
    referencias: [
      { guia: "AASLD Practice Guideline: Diagnosis and Management of Hemochromatosis", anio: 2011, organizacion: "AASLD" },
    ],
  },
  {
    id: "HEPATO-0009",
    especialidad: "Hepatología",
    tema: "Enfermedad de Wilson",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente joven presenta manifestaciones hepáticas (elevación de transaminasas) junto con síntomas neuropsiquiátricos (temblor, cambios de comportamiento), con ceruloplasmina sérica baja. ¿Cuál es el diagnóstico más probable, y qué hallazgo oftalmológico característico debe buscarse mediante examen con lámpara de hendidura?",
    opciones: {
      A: "Enfermedad de Wilson; deben buscarse los anillos de Kayser-Fleischer (depósito de cobre en la membrana de Descemet de la córnea), un hallazgo característico aunque no universal, particularmente presente en la mayoría de los pacientes con manifestaciones neurológicas",
      B: "Los anillos de Kayser-Fleischer son un hallazgo inespecífico sin ninguna relación con trastornos del metabolismo del cobre",
      C: "La combinación de manifestaciones hepáticas y neuropsiquiátricas en un paciente joven no sugiere ningún trastorno metabólico específico reconocible",
      D: "La ceruloplasmina elevada es el hallazgo característico de la enfermedad de Wilson",
      E: "El diagnóstico de enfermedad de Wilson excluye por completo la posibilidad de manifestaciones hepáticas, presentándose exclusivamente con síntomas neurológicos",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El cuadro de manifestaciones hepáticas junto con síntomas neuropsiquiátricos en un paciente joven, con ceruloplasmina sérica baja, es sugestivo de enfermedad de Wilson, un trastorno hereditario del metabolismo del cobre. Deben buscarse los anillos de Kayser-Fleischer mediante examen oftalmológico con lámpara de hendidura, un hallazgo característico (depósito de cobre en la córnea) que está presente en la gran mayoría de los pacientes con manifestaciones neurológicas de la enfermedad, aunque su ausencia no descarta completamente el diagnóstico, particularmente en presentaciones predominantemente hepáticas.",
    justificacionDistractores: {
      B: "Los anillos de Kayser-Fleischer son precisamente un hallazgo característico y clínicamente relevante asociado al depósito de cobre corneal en la enfermedad de Wilson, con utilidad diagnóstica reconocida, particularmente en la presentación neurológica.",
      C: "La combinación de manifestaciones hepáticas y neuropsiquiátricas en un paciente joven es precisamente el patrón clínico clásico que debe orientar hacia la enfermedad de Wilson como diagnóstico específico a considerar activamente.",
      D: "Es precisamente lo contrario: la ceruloplasmina sérica BAJA (no elevada) es el hallazgo bioquímico característico de la enfermedad de Wilson, reflejando la alteración en el transporte y metabolismo del cobre asociada a esta condición.",
      E: "La enfermedad de Wilson puede presentarse con manifestaciones hepáticas aisladas, neurológicas aisladas, o una combinación de ambas; no se limita exclusivamente a la presentación neurológica, pudiendo manifestarse inicialmente solo con afectación hepática en muchos pacientes, especialmente los más jóvenes.",
    },
    pearls: [
      "La enfermedad de Wilson debe considerarse en el diagnóstico diferencial de cualquier paciente joven (generalmente menor de 40 años) con enfermedad hepática inexplicada, especialmente si se acompaña de manifestaciones neuropsiquiátricas, dado que es una causa tratable de enfermedad hepática que de otra forma podría progresar a falla hepática si no se reconoce oportunamente.",
    ],
    referencias: [
      { guia: "AASLD Practice Guidance: Diagnosis and Treatment of Wilson Disease", anio: 2022, organizacion: "AASLD" },
    ],
  },
  {
    id: "HEPATO-0010",
    especialidad: "Hepatología",
    tema: "Colangitis biliar primaria",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Mujer de 52 años presenta prurito y fatiga crónicos, con elevación predominante de fosfatasa alcalina y gamma-glutamil transferasa (patrón colestásico), y anticuerpos antimitocondriales positivos. ¿Cuál es el diagnóstico más probable, y cuál es el tratamiento de primera línea?",
    opciones: {
      A: "Colangitis biliar primaria; el tratamiento de primera línea es el ácido ursodesoxicólico, que ha demostrado mejorar los parámetros bioquímicos hepáticos y, en muchos pacientes, retrasar la progresión de la enfermedad",
      B: "Los anticuerpos antimitocondriales no tienen ninguna relevancia diagnóstica en enfermedades hepáticas colestásicas",
      C: "El patrón colestásico de laboratorio descrito es característico de hepatitis viral aguda, no de ninguna otra condición",
      D: "El ácido ursodesoxicólico está contraindicado en el tratamiento de la colangitis biliar primaria",
      E: "La colangitis biliar primaria afecta predominantemente a hombres jóvenes, siendo rara en mujeres de mediana edad",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El cuadro de prurito y fatiga crónicos, con un patrón bioquímico colestásico (elevación predominante de fosfatasa alcalina y GGT) y anticuerpos antimitocondriales positivos, en una mujer de mediana edad, es característico de colangitis biliar primaria (anteriormente denominada cirrosis biliar primaria). El tratamiento de primera línea es el ácido ursodesoxicólico, que ha demostrado mejorar los parámetros bioquímicos hepáticos y, en una proporción significativa de pacientes, retrasar la progresión de la enfermedad hacia fibrosis avanzada.",
    justificacionDistractores: {
      B: "Los anticuerpos antimitocondriales son altamente específicos y de gran utilidad diagnóstica para la colangitis biliar primaria, presentes en la gran mayoría de los pacientes con esta condición.",
      C: "El patrón colestásico crónico descrito (con anticuerpos antimitocondriales positivos) no es característico de hepatitis viral aguda, que típicamente presenta un patrón predominantemente hepatocelular (elevación marcada de transaminasas) de curso agudo, no crónico colestásico.",
      D: "El ácido ursodesoxicólico es precisamente el tratamiento de primera línea establecido para la colangitis biliar primaria, no está contraindicado; de hecho, es el pilar farmacológico central del manejo de esta enfermedad.",
      E: "La colangitis biliar primaria afecta predominantemente a mujeres de mediana edad (generalmente entre 40-60 años), no a hombres jóvenes, siendo esta una de las características epidemiológicas distintivas de la enfermedad.",
    },
    pearls: [
      "En pacientes con respuesta bioquímica inadecuada al ácido ursodesoxicólico después de un período apropiado de tratamiento, se puede considerar la adición de ácido obeticólico u otros agentes de segunda línea para optimizar el control de la enfermedad.",
    ],
    referencias: [
      { guia: "AASLD Practice Guidance for the Diagnosis and Treatment of Primary Biliary Cholangitis", anio: 2019, organizacion: "AASLD" },
    ],
  },
  {
    id: "HEPATO-0011",
    especialidad: "Hepatología",
    tema: "Hepatitis alcohólica",
    nivel: "Avanzado",
    tipo: "Tratamiento",
    enunciado:
      "Paciente con antecedente de consumo crónico de alcohol presenta ictericia de inicio reciente, fiebre, y deterioro de la función hepática, con un score de Maddrey (función discriminante) elevado que indica enfermedad severa. ¿Cuál es una consideración terapéutica específica en este contexto, más allá del manejo de soporte general y la abstinencia de alcohol?",
    opciones: {
      A: "En hepatitis alcohólica severa (score de Maddrey elevado), se considera el uso de corticoides (como la prednisolona) para reducir la mortalidad a corto plazo en pacientes seleccionados sin contraindicaciones significativas (como infección activa no controlada o sangrado gastrointestinal activo)",
      B: "Los corticoides están completamente contraindicados en todos los casos de hepatitis alcohólica, independientemente de la severidad",
      C: "El único tratamiento disponible para la hepatitis alcohólica severa es el trasplante hepático inmediato en todos los casos, sin considerar otras opciones",
      D: "La abstinencia de alcohol no tiene ningún impacto en el pronóstico de la hepatitis alcohólica una vez que esta se ha establecido",
      E: "El score de Maddrey no tiene ninguna utilidad clínica para guiar las decisiones de tratamiento en la hepatitis alcohólica",
    },
    respuestaCorrecta: "A",
    explicacion:
      "En pacientes con hepatitis alcohólica severa (definida frecuentemente por un score de Maddrey/función discriminante elevado), se considera el tratamiento con corticoides (como la prednisolona) en pacientes seleccionados sin contraindicaciones significativas (como infección activa no controlada, sangrado gastrointestinal activo, o falla renal significativa), ya que ha demostrado beneficio en la reducción de la mortalidad a corto plazo en este subgrupo específico de enfermedad severa, aunque el impacto en la supervivencia a más largo plazo es menos claro.",
    justificacionDistractores: {
      B: "Los corticoides no están contraindicados en todos los casos; se consideran específicamente en la enfermedad severa (score de Maddrey elevado) en ausencia de contraindicaciones específicas, siendo una opción terapéutica establecida en ese contexto particular.",
      C: "El trasplante hepático no es el único tratamiento disponible ni se indica de rutina de forma inmediata en todos los casos; se reserva para situaciones muy específicas y seleccionadas, frecuentemente después de considerar otras opciones de manejo médico primero.",
      D: "La abstinencia de alcohol tiene un impacto fundamental en el pronóstico de la hepatitis alcohólica, siendo un componente esencial del manejo independientemente de otras intervenciones farmacológicas específicas que se consideren.",
      E: "El score de Maddrey (función discriminante) es precisamente una herramienta pronóstica ampliamente utilizada para estratificar la severidad de la hepatitis alcohólica y guiar la decisión sobre la consideración de tratamiento con corticoides.",
    },
    pearls: [
      "La regla de Lille, calculada después de 7 días de tratamiento con corticoides, ayuda a identificar a los pacientes que no están respondiendo adecuadamente al tratamiento, permitiendo la suspensión temprana de los corticoides en los no respondedores para evitar exposición innecesaria a sus riesgos.",
    ],
    referencias: [
      { guia: "ACG Clinical Guideline: Alcohol-Associated Liver Disease", anio: 2018, organizacion: "ACG" },
    ],
  },
];

MedIntBankLoader.registrarLote(PREGUNTAS_HEPATOLOGIA);
