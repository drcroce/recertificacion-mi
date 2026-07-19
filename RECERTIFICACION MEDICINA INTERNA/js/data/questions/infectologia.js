/**
 * data/questions/infectologia.js
 * Referencias vigentes: Surviving Sepsis Campaign 2021, IDSA/AUA
 * cistitis/pielonefritis 2019, guía de endocarditis AHA 2015 (Duke
 * modificados), IDSA C. difficile 2021.
 */

const PREGUNTAS_INFECTOLOGIA = [
  {
    id: "INFE-0001",
    especialidad: "Infectología",
    tema: "Sepsis y shock séptico",
    nivel: "Avanzado",
    tipo: "Urgencias",
    enunciado:
      "Paciente con sospecha de sepsis por infección urinaria presenta hipotensión (PA 78/45 mmHg) persistente pese a la administración de 30 mL/kg de cristaloides, con requerimiento de vasopresores. ¿Cuál es el vasopresor de primera línea recomendado y la meta de presión arterial media inicial?",
    opciones: {
      A: "Dopamina, con meta de PAM 55 mmHg",
      B: "Norepinefrina como vasopresor de primera línea, con meta de presión arterial media de 65 mmHg",
      C: "Fenilefrina como primera línea en todos los pacientes con shock séptico",
      D: "Vasopresina como monoterapia de primera línea sin norepinefrina concomitante",
      E: "No se recomienda el uso de vasopresores hasta agotar por completo la reposición de volumen sin límite de tiempo",
    },
    respuestaCorrecta: "B",
    explicacion:
      "La Surviving Sepsis Campaign 2021 recomienda la norepinefrina como vasopresor de primera línea en shock séptico, con una meta inicial de presión arterial media de 65 mmHg. Los vasopresores pueden iniciarse tempranamente (incluso perifericamente por un período corto mientras se asegura acceso central) si la hipotensión persiste pese a la reanimación con líquidos, sin necesidad de agotar volúmenes ilimitados de cristaloides antes de iniciarlos.",
    justificacionDistractores: {
      A: "La dopamina ya no es de primera línea por mayor riesgo de arritmias comparada con norepinefrina; además, la meta de PAM recomendada es 65 mmHg, no 55 mmHg.",
      C: "La fenilefrina se reserva para situaciones específicas (por ejemplo, arritmias inducidas por otros vasopresores), no como primera línea general.",
      D: "La vasopresina se usa como agente de segunda línea, añadido a la norepinefrina para reducir la dosis de esta última, no como monoterapia inicial.",
      E: "Los vasopresores deben iniciarse cuando la hipotensión persiste pese a una reanimación inicial adecuada, sin necesidad de esperar volúmenes ilimitados de líquidos, ya que la sobrecarga de volumen también conlleva riesgos.",
    },
    pearls: [
      "SSC 2021 permite iniciar vasopresores por vía periférica de forma transitoria si es necesario, para no retrasar su inicio mientras se asegura un acceso venoso central.",
    ],
    referencias: [
      { guia: "Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock", anio: 2021, organizacion: "SCCM/ESICM" },
    ],
  },
  {
    id: "INFE-0002",
    especialidad: "Infectología",
    tema: "Infección del tracto urinario",
    nivel: "Básico",
    tipo: "Tratamiento",
    enunciado:
      "Mujer de 28 años, sin comorbilidades ni embarazo, con disuria, urgencia y polaquiuria de 2 días de evolución, sin fiebre ni dolor lumbar. ¿Cuál es el diagnóstico más probable y el manejo antibiótico de primera línea?",
    opciones: {
      A: "Pielonefritis aguda; requiere hospitalización y antibiótico intravenoso",
      B: "Cistitis aguda no complicada; nitrofurantoína, trimetoprim-sulfametoxazol o fosfomicina como primera línea, según patrones locales de resistencia",
      C: "Vaginitis; tratamiento antimicótico empírico",
      D: "No requiere tratamiento antibiótico, solo manejo sintomático",
      E: "Uretritis por transmisión sexual; requiere tratamiento para clamidia y gonorrea de forma empírica sin más evaluación",
    },
    respuestaCorrecta: "B",
    explicacion:
      "El cuadro (disuria, urgencia, polaquiuria sin fiebre ni dolor lumbar) en una mujer sin comorbilidades es característico de cistitis aguda no complicada. Las opciones de primera línea son nitrofurantoína, trimetoprim-sulfametoxazol (si la resistencia local a E. coli es <20%) o fosfomicina en dosis única, evitando fluoroquinolonas como primera línea por su perfil de efectos adversos.",
    justificacionDistractores: {
      A: "La ausencia de fiebre y dolor lumbar (costovertebral) hace poco probable la pielonefritis, que además no requiere hospitalización de rutina si no hay signos de gravedad.",
      C: "Los síntomas descritos son típicos de infección urinaria baja, no de vaginitis (que cursaría con flujo vaginal, prurito, o irritación vulvar como síntomas predominantes).",
      D: "La cistitis aguda sintomática en una mujer no gestante sí se trata con antibióticos para acelerar la resolución de síntomas y prevenir progresión a pielonefritis.",
      E: "No hay datos clínicos (secreción uretral, factores de riesgo específicos) que orienten primariamente a una infección de transmisión sexual; el cuadro es típico de cistitis simple.",
    },
    pearls: [
      "Las fluoroquinolonas se reservan como alternativa (no primera línea) para cistitis no complicada, dado su perfil de efectos adversos y la preocupación por resistencia bacteriana.",
    ],
    referencias: [
      { guia: "International Clinical Practice Guidelines for the Treatment of Acute Uncomplicated Cystitis and Pyelonephritis in Women", anio: 2019, organizacion: "IDSA" },
    ],
  },
  {
    id: "INFE-0003",
    especialidad: "Infectología",
    tema: "Endocarditis infecciosa",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con fiebre persistente, soplo cardiaco nuevo, hemocultivos positivos para Staphylococcus aureus en dos muestras separadas, y ecocardiograma con vegetación de 12 mm en válvula mitral. ¿Qué categoría diagnóstica corresponde según los criterios de Duke modificados?",
    opciones: {
      A: "Endocarditis infecciosa rechazada",
      B: "Endocarditis infecciosa posible, requiere más estudios",
      C: "Endocarditis infecciosa definitiva, al cumplir dos criterios mayores (hemocultivos positivos + evidencia ecocardiográfica de afectación endocárdica)",
      D: "No puede clasificarse sin biopsia valvular",
      E: "Los criterios de Duke ya no se utilizan en la práctica clínica actual",
    },
    respuestaCorrecta: "C",
    explicacion:
      "Los criterios de Duke modificados clasifican como endocarditis infecciosa definitiva cuando se cumplen dos criterios mayores: hemocultivos positivos para un organismo típico de endocarditis (como S. aureus) en el patrón requerido, y evidencia de afectación endocárdica por ecocardiograma (vegetación, absceso, o nueva dehiscencia de válvula protésica). Este paciente cumple ambos criterios mayores, por lo que el diagnóstico es definitivo sin necesidad de criterios adicionales.",
    justificacionDistractores: {
      A: "El cuadro cumple claramente criterios diagnósticos mayores; 'rechazada' se reserva para cuando hay un diagnóstico alternativo firme o resolución del cuadro con antibióticos cortos, lo cual no aplica aquí.",
      B: "La categoría 'posible' se usa cuando no se cumplen suficientes criterios para definitiva ni para rechazar el diagnóstico; este caso ya cumple criterios suficientes para definitiva.",
      D: "El diagnóstico clínico de endocarditis infecciosa se basa en los criterios de Duke (clínicos, microbiológicos y ecocardiográficos), no requiere biopsia valvular de rutina para establecer el diagnóstico.",
      E: "Los criterios de Duke modificados siguen siendo el estándar diagnóstico ampliamente utilizado y validado para endocarditis infecciosa.",
    },
    pearls: [
      "Los dos criterios mayores de Duke son: hemocultivos positivos consistentes con endocarditis, y evidencia de afectación endocárdica (ecocardiográfica o nueva regurgitación valvular); dos criterios mayores ya establecen diagnóstico definitivo.",
      "En 2023 se publicó la actualización Duke-ISCVID de los criterios (reemplazando la versión modificada de 2000/ESC 2015), que amplió los microorganismos típicos reconocidos y flexibilizó ligeramente los requisitos de hemocultivos, aumentando la sensibilidad diagnóstica global.",
    ],
    referencias: [
      { guia: "The 2023 Duke-International Society for Cardiovascular Infectious Diseases Criteria for Infective Endocarditis: Updating the Modified Duke Criteria", anio: 2023, organizacion: "ISCVID" },
    ],
  },
  {
    id: "INFE-0004",
    especialidad: "Infectología",
    tema: "Infección por Clostridioides difficile",
    nivel: "Intermedio",
    tipo: "Tratamiento",
    enunciado:
      "Paciente hospitalizado con diarrea acuosa de inicio tras curso de antibióticos, confirmada como primer episodio de infección por Clostridioides difficile no fulminante. ¿Cuál es el tratamiento de primera línea recomendado actualmente?",
    opciones: {
      A: "Metronidazol oral como primera línea en todos los casos",
      B: "Vancomicina oral o fidaxomicina, siendo la fidaxomicina preferida cuando esté disponible, en lugar de metronidazol",
      C: "Metronidazol intravenoso como monoterapia suficiente en todos los casos, incluidos los no fulminantes",
      D: "No requiere tratamiento antibiótico específico; solo suspender el antibiótico causal",
      E: "Probióticos como tratamiento único y suficiente, sin necesidad de antibiótico dirigido",
    },
    respuestaCorrecta: "B",
    explicacion:
      "Las guías actuales de IDSA/SHEA recomiendan vancomicina oral o fidaxomicina como tratamiento de primera línea para el primer episodio de infección por C. difficile, con preferencia por fidaxomicina cuando esté disponible por su menor tasa de recurrencia. El metronidazol ya no se recomienda como primera línea, reservándose para situaciones específicas de acceso limitado a las otras opciones.",
    justificacionDistractores: {
      A: "El metronidazol oral fue desplazado como primera línea debido a menor eficacia comparado con vancomicina oral y fidaxomicina en estudios comparativos.",
      C: "El metronidazol intravenoso se reserva como adyuvante en casos fulminantes con íleo (donde la vía oral está comprometida), no como monoterapia de primera línea en un caso no fulminante.",
      D: "Aunque suspender el antibiótico causal es una medida importante, la infección activa por C. difficile con diarrea sintomática requiere tratamiento antibiótico dirigido específico.",
      E: "Los probióticos no han demostrado ser un tratamiento suficiente por sí solos para la infección activa por C. difficile; el pilar del tratamiento sigue siendo el antibiótico dirigido.",
    },
    pearls: [
      "La fidaxomicina se asocia a menor tasa de recurrencia que la vancomicina oral, aunque su mayor costo puede limitar su disponibilidad en algunos entornos.",
    ],
    referencias: [
      { guia: "Clinical Practice Guidelines for Clostridioides difficile Infection in Adults and Children", anio: 2021, organizacion: "IDSA/SHEA" },
    ],
  },
  {
    id: "INFE-0005",
    especialidad: "Infectología",
    tema: "Meningitis bacteriana",
    nivel: "Avanzado",
    tipo: "Urgencias",
    enunciado:
      "Paciente con fiebre, cefalea intensa, rigidez de nuca y alteración del estado mental. Se sospecha meningitis bacteriana aguda. Se planea tomografía de cráneo antes de la punción lumbar por sospecha de hipertensión intracraneal. ¿Cuál es la conducta correcta respecto al momento de iniciar el tratamiento antibiótico?",
    opciones: {
      A: "Esperar el resultado de la tomografía y de la punción lumbar antes de iniciar cualquier antibiótico, para no alterar el cultivo",
      B: "Obtener hemocultivos de inmediato e iniciar antibiótico empírico (junto con dexametasona) sin esperar los resultados de la tomografía ni de la punción lumbar, dado que el retraso empeora el pronóstico",
      C: "Iniciar antibiótico solo después de confirmar el diagnóstico con cultivo de líquido cefalorraquídeo positivo",
      D: "La dexametasona está contraindicada en cualquier caso de sospecha de meningitis bacteriana",
      E: "Realizar la punción lumbar de inmediato en todos los casos, sin excepción, antes de considerar la tomografía",
    },
    respuestaCorrecta: "B",
    explicacion:
      "Ante sospecha de meningitis bacteriana aguda, el tratamiento antibiótico empírico (junto con dexametasona, particularmente si se sospecha etiología neumocócica) no debe retrasarse esperando estudios de imagen o la punción lumbar; se deben obtener hemocultivos de inmediato e iniciar el tratamiento sin demora, ya que el retraso se asocia directamente a peor pronóstico neurológico y mayor mortalidad. La tomografía previa a la punción lumbar se reserva para pacientes con factores de riesgo específicos de herniación (inmunocompromiso, crisis convulsiva reciente, papiledema, focalidad neurológica), pero no debe retrasar el inicio del antibiótico.",
    justificacionDistractores: {
      A: "Esperar los resultados de imagen y punción lumbar antes de tratar retrasa peligrosamente el inicio de un tratamiento tiempo-dependiente; los hemocultivos ya proporcionan una vía para el diagnóstico microbiológico sin necesidad de esperar al LCR.",
      C: "Esperar confirmación por cultivo antes de iniciar tratamiento expone al paciente a un deterioro potencialmente fatal; el tratamiento empírico se basa en la sospecha clínica, no en la confirmación microbiológica previa.",
      D: "La dexametasona sí tiene un rol adyuvante reconocido, particularmente en meningitis neumocócica, administrada junto con o antes de la primera dosis de antibiótico, no está contraindicada de forma general.",
      E: "La punción lumbar inmediata sin evaluación previa de factores de riesgo de herniación puede ser peligrosa en pacientes con hipertensión intracraneal significativa; en esos casos seleccionados se recomienda tomografía previa, aunque esto no debe retrasar el inicio del antibiótico.",
    },
    pearls: [
      "El principio rector en meningitis bacteriana es que ningún estudio diagnóstico debe retrasar el inicio del tratamiento antibiótico empírico; los hemocultivos se obtienen en paralelo, no como requisito previo.",
    ],
    referencias: [
      { guia: "Practice Guidelines for the Management of Bacterial Meningitis", anio: 2004, organizacion: "IDSA" },
    ],
  },
  {
    id: "INFE-0006",
    especialidad: "Infectología",
    tema: "Tuberculosis",
    nivel: "Intermedio",
    tipo: "Tratamiento",
    enunciado:
      "Paciente con prueba de IGRA (ensayo de liberación de interferón gamma) positiva, radiografía de tórax normal, y sin síntomas, tras contacto reciente con un caso de tuberculosis pulmonar activa. Se diagnostica infección tuberculosa latente. ¿Cuál es el esquema de tratamiento actualmente preferido?",
    opciones: {
      A: "Isoniazida en monoterapia durante 9 meses, como única opción disponible",
      B: "Un esquema corto basado en rifamicina (3-4 meses, como isoniazida más rifapentina semanal, o rifampicina diaria) es preferido actualmente sobre la isoniazida en monoterapia de 6-9 meses, por mejor tasa de finalización del tratamiento",
      C: "No requiere tratamiento si la radiografía de tórax es normal",
      D: "El tratamiento de la infección latente es idéntico en duración y fármacos al de la tuberculosis activa",
      E: "Debe iniciarse tratamiento con el esquema de 4 fármacos (isoniazida, rifampicina, pirazinamida, etambutol) usado en tuberculosis activa",
    },
    respuestaCorrecta: "B",
    explicacion:
      "Las guías actuales de CDC/National Tuberculosis Controllers Association prefieren los esquemas cortos basados en rifamicina (3-4 meses) — como isoniazida más rifapentina semanal, o rifampicina diaria durante 4 meses — sobre la isoniazida en monoterapia de 6-9 meses, principalmente porque logran mayores tasas de finalización del tratamiento con eficacia comparable y buen perfil de seguridad.",
    justificacionDistractores: {
      A: "La isoniazida en monoterapia de 9 meses ya no es la opción preferida; los esquemas cortos basados en rifamicina se prefieren actualmente por su mejor tasa de finalización, aunque la isoniazida sigue siendo una alternativa válida en casos seleccionados.",
      C: "La infección tuberculosa latente confirmada (IGRA o PPD positivo, sin evidencia de enfermedad activa) sí requiere tratamiento para reducir el riesgo de progresión a tuberculosis activa, independientemente de que la radiografía sea normal (que de hecho es lo esperado en infección latente, no activa).",
      D: "El tratamiento de la infección latente es más corto y con menos fármacos que el de la enfermedad activa (que típicamente requiere una fase intensiva de 4 fármacos seguida de una fase de continuación, por un total de al menos 4-6 meses según el esquema).",
      E: "El esquema de 4 fármacos es para tuberculosis activa confirmada, no para infección latente; usar ese esquema completo en infección latente constituye sobretratamiento innecesario.",
    },
    pearls: [
      "Para tuberculosis pulmonar activa sensible a fármacos, un nuevo esquema de 4 meses (isoniazida, rifapentina, moxifloxacino, pirazinamida) ahora es una alternativa recomendada al esquema tradicional de 6 meses en personas de 12 años o más, según la actualización conjunta ATS/CDC/ERS/IDSA.",
    ],
    referencias: [
      { guia: "Guidelines for the Treatment of Latent Tuberculosis Infection: Recommendations from the National Tuberculosis Controllers Association and CDC", anio: 2020, organizacion: "CDC/NTCA" },
    ],
  },
  {
    id: "INFE-0007",
    especialidad: "Infectología",
    tema: "VIH",
    nivel: "Básico",
    tipo: "Prevención",
    enunciado:
      "Paciente de 35 años, sin factores de riesgo específicos identificados, acude a consulta de rutina. ¿Cuál es la recomendación actual de tamizaje de VIH para este paciente?",
    opciones: {
      A: "No requiere tamizaje de VIH si no reporta factores de riesgo conductuales",
      B: "Se recomienda el tamizaje de VIH al menos una vez en todas las personas de 15 a 65 años, independientemente de factores de riesgo percibidos, con repetición más frecuente (por ejemplo, anual) en quienes tienen mayor riesgo continuo",
      C: "El tamizaje de VIH solo está indicado en mujeres embarazadas",
      D: "El tamizaje de VIH requiere consentimiento por escrito separado del consentimiento general de atención médica en todos los casos",
      E: "El tamizaje de VIH debe repetirse mensualmente en toda la población general, independientemente del riesgo",
    },
    respuestaCorrecta: "B",
    explicacion:
      "Tanto el CDC como la USPSTF recomiendan el tamizaje de VIH al menos una vez en todas las personas de 15 a 65 años, como parte de la atención médica de rutina, independientemente de que el paciente reporte o no factores de riesgo conductuales específicos, dado el beneficio sustancial del diagnóstico e inicio temprano de tratamiento antirretroviral. En personas con mayor riesgo continuo (por ejemplo, hombres que tienen sexo con hombres, o quienes tienen múltiples parejas sexuales), se recomienda repetir el tamizaje anualmente o con mayor frecuencia.",
    justificacionDistractores: {
      A: "La recomendación actual es de tamizaje universal en el rango etario indicado, precisamente porque depender solo de factores de riesgo autoreportados pierde una proporción significativa de casos.",
      C: "Aunque el tamizaje en el embarazo es fundamental para prevenir la transmisión perinatal, la recomendación de tamizaje universal se extiende a toda la población general de 15-65 años, no se limita a mujeres embarazadas.",
      D: "Las recomendaciones actuales generalmente promueven un modelo de consentimiento informado integrado en la atención de rutina (opt-out), sin requerir necesariamente un proceso de consentimiento por escrito completamente separado, para facilitar el tamizaje universal.",
      E: "El tamizaje mensual universal no es la recomendación estándar; la frecuencia se ajusta según el nivel de riesgo individual, siendo el tamizaje único en riesgo promedio y anual (u otra frecuencia) en riesgo elevado.",
    },
    pearls: [
      "El tamizaje universal de VIH (no solo basado en factores de riesgo) surgió porque depender del autoreporte de riesgo conductual subdetecta una proporción significativa de personas con VIH que no se perciben a sí mismas como de alto riesgo.",
    ],
    referencias: [
      { guia: "Human Immunodeficiency Virus (HIV) Infection: Screening", anio: 2019, organizacion: "USPSTF" },
    ],
  },
  {
    id: "INFE-0008",
    especialidad: "Infectología",
    tema: "Sífilis",
    nivel: "Intermedio",
    tipo: "Tratamiento",
    enunciado:
      "Paciente con diagnóstico confirmado de sífilis primaria (chancro genital, serología treponémica y no treponémica positivas), sin alergia a penicilina. ¿Cuál es el tratamiento de elección?",
    opciones: {
      A: "Penicilina G benzatínica intramuscular en dosis única, el tratamiento de elección para sífilis primaria, secundaria y latente temprana",
      B: "Doxiciclina oral como primera línea en pacientes sin alergia a penicilina",
      C: "Azitromicina en dosis única como tratamiento de elección universal para todas las etapas de sífilis",
      D: "Aciclovir, ya que el chancro sifilítico es de origen viral",
      E: "No requiere tratamiento si las lesiones genitales ya cicatrizaron espontáneamente",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La penicilina G benzatínica intramuscular en dosis única es el tratamiento de elección para sífilis primaria, secundaria y latente temprana en pacientes sin alergia a penicilina, según las guías de tratamiento de infecciones de transmisión sexual del CDC. Es el único tratamiento con eficacia demostrada de forma consistente y sigue siendo de primera línea incluso en pacientes con VIH o embarazadas.",
    justificacionDistractores: {
      B: "La doxiciclina es una alternativa aceptable en pacientes con alergia documentada a penicilina que no pueden ser desensibilizados, pero no es la primera línea cuando no hay contraindicación a la penicilina.",
      C: "La azitromicina no es el tratamiento de elección universal; existe resistencia documentada y variable geográficamente, por lo que no reemplaza a la penicilina como primera línea.",
      D: "La sífilis es causada por la bacteria Treponema pallidum, no por un virus; el aciclovir (antiviral) no tiene ningún rol en su tratamiento.",
      E: "La resolución espontánea de las lesiones cutáneas del chancro no indica curación de la infección sistémica; la sífilis no tratada progresa a etapas posteriores (secundaria, latente, terciaria) con complicaciones potencialmente graves, por lo que siempre requiere tratamiento antibiótico específico una vez diagnosticada.",
    },
    pearls: [
      "En pacientes con alergia documentada a penicilina que requieren tratamiento con penicilina específicamente (por ejemplo, embarazadas o neurosífilis), se recomienda la desensibilización en lugar de usar un fármaco alternativo de eficacia menos establecida.",
    ],
    referencias: [
      { guia: "Sexually Transmitted Infections Treatment Guidelines, 2021", anio: 2021, organizacion: "CDC" },
    ],
  },
  {
    id: "INFE-0009",
    especialidad: "Infectología",
    tema: "Osteomielitis",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con diabetes tipo 2 y úlcera plantar crónica presenta fiebre y dolor óseo localizado. Radiografía muestra destrucción ósea cortical. ¿Cuál es el estudio de referencia (gold standard) para confirmar el diagnóstico de osteomielitis y guiar el tratamiento antibiótico dirigido?",
    opciones: {
      A: "La radiografía simple es suficiente y definitiva para confirmar el diagnóstico sin necesidad de otros estudios",
      B: "Biopsia ósea con cultivo microbiológico, que permite tanto la confirmación histológica como la identificación del patógeno para dirigir el tratamiento antibiótico específico",
      C: "Velocidad de sedimentación globular aislada, sin necesidad de ningún estudio de imagen o microbiológico",
      D: "Cultivo superficial de la úlcera, que siempre refleja con precisión el organismo causante de la osteomielitis subyacente",
      E: "Gammagrafía ósea como único estudio necesario, sin biopsia posterior",
    },
    respuestaCorrecta: "B",
    explicacion:
      "La biopsia ósea con cultivo microbiológico es el estándar de referencia para el diagnóstico definitivo de osteomielitis, ya que permite tanto la confirmación histopatológica de la infección ósea como la identificación específica del microorganismo causante, lo cual es fundamental para dirigir un tratamiento antibiótico prolongado y específico, evitando el uso empírico prolongado de antibióticos de amplio espectro.",
    justificacionDistractores: {
      A: "La radiografía simple, aunque útil como estudio inicial, tiene sensibilidad limitada en etapas tempranas y no proporciona información microbiológica; los hallazgos radiográficos de destrucción ósea aparecen tardíamente en el curso de la infección.",
      C: "La velocidad de sedimentación es un marcador inflamatorio inespecífico que apoya la sospecha diagnóstica, pero no confirma osteomielitis por sí sola ni identifica el organismo causante.",
      D: "El cultivo superficial de una úlcera frecuentemente refleja la flora colonizante de la superficie, no necesariamente el organismo causante de la infección ósea profunda, por lo que puede llevar a un tratamiento antibiótico inadecuado si se usa como única guía.",
      E: "La gammagrafía ósea es útil para el diagnóstico de sospecha (alta sensibilidad), pero tiene especificidad limitada y no proporciona información microbiológica; no reemplaza a la biopsia con cultivo para el diagnóstico definitivo y la guía terapéutica.",
    },
    pearls: [
      "En pie diabético con sospecha de osteomielitis, la capacidad de 'sondar hasta el hueso' (probe-to-bone test) a través de la úlcera es un hallazgo clínico simple con alta especificidad que aumenta significativamente la probabilidad de osteomielitis subyacente.",
    ],
    referencias: [
      { guia: "2012 Infectious Diseases Society of America Clinical Practice Guideline for the Diagnosis and Treatment of Diabetic Foot Infections", anio: 2012, organizacion: "IDSA" },
    ],
  },
  {
    id: "INFE-0010",
    especialidad: "Infectología",
    tema: "Infecciones de piel y tejidos blandos",
    nivel: "Básico",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con placa eritematosa, caliente y dolorosa en la pierna, de bordes mal definidos, sin fluctuación ni evidencia de absceso, sin síntomas sistémicos graves. ¿Cuál es el diagnóstico más probable y el tratamiento de primera línea?",
    opciones: {
      A: "Celulitis no purulenta; tratamiento antibiótico empírico dirigido principalmente a estreptococos beta-hemolíticos (por ejemplo, penicilina o cefalosporina de primera generación), sin necesidad de cobertura rutinaria contra SARM en ausencia de factores de riesgo específicos",
      B: "Absceso cutáneo; el tratamiento principal es incisión y drenaje, con antibiótico como adyuvante",
      C: "Fascitis necrotizante; requiere manejo exclusivamente médico sin intervención quirúrgica",
      D: "Trombosis venosa profunda; el eritema y calor son diagnósticos por sí solos de esta entidad sin necesidad de otros estudios",
      E: "Dermatitis por contacto; no requiere tratamiento antibiótico bajo ninguna circunstancia",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El cuadro de celulitis no purulenta (eritema difuso de bordes mal definidos, sin fluctuación ni absceso) es causado predominantemente por estreptococos beta-hemolíticos, por lo que el tratamiento empírico de primera línea se dirige a ese organismo (por ejemplo, penicilina o una cefalosporina de primera generación), sin necesidad de cobertura rutinaria contra SARM salvo que existan factores de riesgo específicos (absceso purulento asociado, trauma penetrante, uso de drogas inyectables, o infección previa por SARM).",
    justificacionDistractores: {
      B: "El enunciado especifica ausencia de fluctuación o evidencia de absceso, lo que hace menos probable un absceso cutáneo (que sí requeriría incisión y drenaje como tratamiento principal); el cuadro descrito es de celulitis no purulenta.",
      C: "La fascitis necrotizante es una emergencia quirúrgica que requiere desbridamiento quirúrgico urgente además de antibióticos de amplio espectro; el manejo exclusivamente médico sin cirugía sería inadecuado e insuficiente para esa entidad, que además suele cursar con dolor desproporcionado y toxicidad sistémica marcada, no descritos aquí.",
      D: "Aunque la trombosis venosa profunda puede causar eritema y calor, no se diagnostica solo por estos hallazgos clínicos; requiere confirmación con estudios como el ultrasonido Doppler, y el cuadro descrito (placa caliente, dolorosa, de bordes mal definidos) es más característico de un proceso infeccioso cutáneo.",
      E: "Aunque la dermatitis de contacto es un diagnóstico diferencial a considerar, el cuadro descrito con calor, dolor y bordes mal definidos es más consistente con un proceso infeccioso (celulitis); afirmar que 'nunca' requiere antibióticos no aplica al cuadro presentado.",
    },
    pearls: [
      "La cobertura empírica contra SARM se reserva para celulitis purulenta (con absceso o drenaje purulento) o en presencia de factores de riesgo específicos; la celulitis no purulenta típica no requiere esa cobertura de rutina.",
    ],
    referencias: [
      { guia: "2014 Infectious Diseases Society of America Clinical Practice Guidelines for the Diagnosis and Management of Skin and Soft Tissue Infections", anio: 2014, organizacion: "IDSA" },
    ],
  },
  {
    id: "INFE-0011",
    especialidad: "Infectología",
    tema: "Dengue",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con fiebre de 3 días, mialgias intensas, y hallazgos compatibles con dengue confirmado. Presenta dolor abdominal intenso, vómitos persistentes, y un aumento del hematocrito con caída rápida del recuento plaquetario. ¿Cómo se clasifica este caso según la clasificación vigente de la OMS, y qué implica esta clasificación?",
    opciones: {
      A: "Dengue sin signos de alarma; manejo ambulatorio sin necesidad de observación adicional",
      B: "Dengue con signos de alarma; requiere hospitalización y observación estrecha por el riesgo de progresión a dengue grave (fuga capilar, shock, hemorragia significativa, o disfunción orgánica)",
      C: "Dengue grave, definido únicamente por la presencia de fiebre alta, sin necesidad de otros criterios",
      D: "Los signos descritos no tienen relevancia pronóstica en el manejo del dengue",
      E: "Malaria grave, dado que la combinación de fiebre y trombocitopenia es exclusiva de esa entidad",
    },
    respuestaCorrecta: "B",
    explicacion:
      "La clasificación de la OMS distingue dengue sin signos de alarma, dengue con signos de alarma, y dengue grave. El dolor abdominal intenso, los vómitos persistentes, y el aumento del hematocrito con caída rápida de plaquetas son signos de alarma clásicos que indican riesgo de progresión hacia fuga capilar y dengue grave (shock, hemorragia significativa, o compromiso de órganos). Estos pacientes requieren hospitalización y observación estrecha, incluso si aún no cumplen criterios de dengue grave.",
    justificacionDistractores: {
      A: "Los signos descritos (dolor abdominal intenso, vómitos persistentes, hemoconcentración con trombocitopenia rápida) son precisamente los que definen 'dengue con signos de alarma', que requiere manejo hospitalario, no ambulatorio.",
      C: "El dengue grave se define por criterios específicos de fuga capilar severa (shock, acumulación de líquido con dificultad respiratoria), hemorragia grave, o compromiso significativo de órganos — no simplemente por la presencia de fiebre alta aislada.",
      D: "Los signos de alarma tienen relevancia pronóstica directa: predicen el riesgo de progresión a dengue grave y determinan la necesidad de hospitalización y monitorización más estrecha.",
      E: "Aunque la malaria también puede cursar con fiebre y trombocitopenia, la combinación de estos hallazgos no es exclusiva de la malaria; en este caso, el diagnóstico de dengue ya está confirmado según el enunciado, y los hallazgos descritos son signos de alarma específicos de esa enfermedad.",
    },
    pearls: [
      "Los signos de alarma del dengue (según la clasificación vigente de la OMS) incluyen: dolor abdominal intenso, vómitos persistentes, acumulación clínica de líquido, sangrado de mucosas, letargo o inquietud, hepatomegalia >2 cm, y aumento del hematocrito con caída rápida de plaquetas — su presencia obliga a hospitalización para observación estrecha.",
    ],
    referencias: [
      { guia: "Dengue: Guidelines for Diagnosis, Treatment, Prevention and Control", anio: 2009, organizacion: "OMS" },
    ],
  },
  {
    id: "INFE-0012",
    especialidad: "Infectología",
    tema: "Malaria",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con fiebre intermitente, escalofríos y antecedente de viaje reciente a una zona endémica de malaria en las últimas semanas. ¿Cuál es el estudio de primera línea para confirmar el diagnóstico y por qué es importante identificar la especie de Plasmodium involucrada?",
    opciones: {
      A: "Frotis de sangre periférica (gota gruesa y extendido fino) examinado por microscopía, que permite tanto confirmar el diagnóstico como identificar la especie y cuantificar la parasitemia; identificar la especie es clave porque el tratamiento y el riesgo de recaída difieren según el Plasmodium involucrado",
      B: "Hemocultivo como único estudio necesario para el diagnóstico de malaria",
      C: "La identificación de la especie de Plasmodium no tiene ninguna relevancia para el tratamiento",
      D: "Serología de anticuerpos IgG como prueba de elección para diagnóstico de infección aguda",
      E: "Un resultado negativo en un único frotis descarta definitivamente el diagnóstico de malaria sin necesidad de repetir el estudio",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El frotis de sangre periférica (gota gruesa para detección y extendido fino para identificación de especie y cuantificación de la parasitemia), examinado por microscopía, sigue siendo el estudio de referencia para el diagnóstico de malaria. Identificar la especie de Plasmodium es clínicamente crucial: Plasmodium falciparum tiene mayor riesgo de progresión a malaria grave y requiere tratamiento urgente específico, mientras que P. vivax y P. ovale requieren tratamiento adicional con primaquina (tras descartar déficit de G6PD) para erradicar las formas hepáticas latentes (hipnozoítos) y prevenir recaídas.",
    justificacionDistractores: {
      B: "El hemocultivo no detecta el parásito de la malaria (que es intracelular en los eritrocitos); el diagnóstico se basa en la identificación directa del parásito mediante frotis de sangre periférica o pruebas rápidas de antígeno.",
      C: "La especie de Plasmodium determina tanto la urgencia y el tipo de tratamiento (P. falciparum tiene mayor riesgo de malaria grave) como la necesidad de tratamiento adicional para prevenir recaídas (primaquina en P. vivax/ovale por hipnozoítos hepáticos); tiene relevancia clínica directa.",
      D: "La serología de IgG refleja exposición pasada, no infección aguda activa, y no es útil para el diagnóstico de un episodio febril agudo de malaria.",
      E: "Dado que la parasitemia puede fluctuar, un único frotis negativo no descarta el diagnóstico de forma definitiva en un paciente con sospecha clínica alta; se recomienda repetir el frotis cada 12-24 horas durante 2-3 días si la sospecha clínica persiste.",
    },
    pearls: [
      "Las pruebas rápidas de detección de antígeno son un complemento útil (especialmente donde no hay microscopía experta disponible de inmediato), pero no reemplazan completamente al frotis, que permite cuantificar la parasitemia y monitorizar la respuesta al tratamiento.",
    ],
    referencias: [
      { guia: "Guidelines for the Treatment of Malaria", anio: 2023, organizacion: "OMS" },
    ],
  },
  {
    id: "INFE-0013",
    especialidad: "Infectología",
    tema: "Neumonía asociada a ventilador",
    nivel: "Avanzado",
    tipo: "Tratamiento",
    enunciado:
      "Paciente en ventilación mecánica desarrolla neumonía 5 días después de la intubación, en una unidad donde más del 20% de los aislamientos de Staphylococcus aureus son resistentes a meticilina. ¿Cuál es el enfoque de cobertura empírica recomendado?",
    opciones: {
      A: "Cobertura empírica dirigida contra Staphylococcus aureus (incluyendo un agente activo contra SARM, como vancomicina o linezolid, dado el nivel de resistencia local) y contra Pseudomonas aeruginosa y otros bacilos gramnegativos",
      B: "Monoterapia con un aminoglucósido, que es suficiente y preferida para la neumonía asociada a ventilador",
      C: "No es necesaria cobertura contra SARM en ningún caso, independientemente de las tasas de resistencia local",
      D: "Solo se requiere cobertura contra grampositivos, sin necesidad de cobertura contra gramnegativos ni Pseudomonas",
      E: "El tratamiento debe ser idéntico al de la neumonía adquirida en la comunidad, sin considerar el contexto de ventilación mecánica ni la epidemiología local",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La guía IDSA/ATS 2016 recomienda que todo régimen empírico para neumonía asociada a ventilador cubra Staphylococcus aureus, Pseudomonas aeruginosa y otros bacilos gramnegativos. Dado que la unidad tiene una tasa de SARM mayor al 10-20% de los aislamientos de S. aureus, se recomienda incluir un agente activo contra SARM (vancomicina o linezolid) como parte del esquema empírico.",
    justificacionDistractores: {
      B: "Los aminoglucósidos nunca deben usarse en monoterapia para neumonía, dado el mayor riesgo de mortalidad observado en estudios previos y su penetración pulmonar subóptima; se usan como adyuvantes en combinación, no como monoterapia.",
      C: "Con una tasa de SARM mayor al 10-20% en la unidad, la guía sí recomienda incluir cobertura empírica contra SARM; el umbral de resistencia local es precisamente el factor que determina esta decisión.",
      D: "La guía recomienda cobertura dual que incluya tanto Staphylococcus aureus como Pseudomonas aeruginosa y otros bacilos gramnegativos en todo régimen empírico para NAV, no solo grampositivos.",
      E: "La neumonía asociada a ventilador tiene un espectro microbiológico distinto (con mayor probabilidad de patógenos resistentes como SARM y Pseudomonas) comparado con la neumonía adquirida en la comunidad, por lo que el enfoque de cobertura empírica debe ser diferente y guiado por la epidemiología local.",
    },
    pearls: [
      "El uso del antibiograma específico de la unidad/hospital es clave para guiar la selección empírica de antibióticos en NAV, ya que los patrones de resistencia varían significativamente entre instituciones.",
    ],
    referencias: [
      { guia: "Management of Adults With Hospital-Acquired and Ventilator-Associated Pneumonia: 2016 Clinical Practice Guidelines by the Infectious Diseases Society of America and the American Thoracic Society", anio: 2016, organizacion: "IDSA/ATS" },
    ],
  },
  {
    id: "INFE-0014",
    especialidad: "Infectología",
    tema: "Infección urinaria asociada a catéter",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con sonda vesical permanente presenta bacteriuria significativa en urocultivo de rutina, sin fiebre, sin dolor, y sin ningún síntoma atribuible a la vía urinaria. ¿Cuál es la conducta apropiada?",
    opciones: {
      A: "No se recomienda tratamiento antibiótico para la bacteriuria asociada a catéter asintomática, salvo excepciones específicas (como previo a un procedimiento urológico invasivo), ya que tratarla no reduce complicaciones y sí contribuye a la resistencia antimicrobiana",
      B: "Todo paciente con sonda vesical y urocultivo positivo debe recibir tratamiento antibiótico, independientemente de la presencia de síntomas",
      C: "Se debe cambiar la sonda vesical y tratar con antibióticos de amplio espectro por al menos 14 días en todos los casos, sintomáticos o no",
      D: "El hallazgo de bacteriuria asintomática en un paciente con catéter siempre indica progresión inminente a urosepsis y requiere hospitalización",
      E: "La bacteriuria asociada a catéter asintomática debe tratarse igual que una infección urinaria complicada sintomática, sin distinción",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La guía IDSA de infección urinaria asociada a catéter distingue claramente entre bacteriuria asintomática (que no requiere tratamiento antibiótico en la mayoría de los casos, salvo excepciones específicas como el embarazo o antes de procedimientos urológicos con riesgo de sangrado de mucosa) e infección urinaria sintomática (que sí requiere tratamiento). Tratar la bacteriuria asintomática no ha demostrado beneficio clínico y contribuye innecesariamente a la presión selectiva de resistencia antimicrobiana.",
    justificacionDistractores: {
      B: "Tratar automáticamente toda bacteriuria positiva en un paciente con catéter, sin considerar la presencia de síntomas, contradice la evidencia actual y expone al paciente a riesgos innecesarios de efectos adversos y resistencia antimicrobiana.",
      C: "El cambio rutinario de sonda y tratamiento antibiótico prolongado no está indicado para bacteriuria asintomática; esta conducta agresiva se reserva para casos sintomáticos específicos, no como práctica rutinaria en pacientes asintomáticos.",
      D: "La bacteriuria asociada a catéter asintomática no indica progresión inminente a urosepsis en la mayoría de los casos; de hecho, es un hallazgo común y generalmente benigno en pacientes con sondas permanentes de larga duración.",
      E: "La distinción entre bacteriuria asintomática e infección sintomática es precisamente el punto central de la guía; ambas entidades no se tratan de la misma manera.",
    },
    pearls: [
      "La bacteriuria es prácticamente universal en pacientes con sondas vesicales de larga duración; el hallazgo aislado de un urocultivo positivo sin síntomas no debe generar automáticamente una prescripción de antibióticos.",
    ],
    referencias: [
      { guia: "Diagnosis, Prevention, and Treatment of Catheter-Associated Urinary Tract Infection in Adults: 2009 International Clinical Practice Guidelines from the Infectious Diseases Society of America", anio: 2010, organizacion: "IDSA" },
    ],
  },
  {
    id: "INFE-0015",
    especialidad: "Infectología",
    tema: "Bacteriemia por Staphylococcus aureus",
    nivel: "Avanzado",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con hemocultivos positivos para Staphylococcus aureus. ¿Qué estudio adicional se recomienda de rutina en todo paciente con bacteriemia por S. aureus, independientemente de la ausencia de síntomas cardiacos, y por qué?",
    opciones: {
      A: "Ecocardiograma (preferentemente transesofágico si hay alta sospecha o el transtorácico no es concluyente), dado el riesgo significativo de endocarditis infecciosa asociada a la bacteriemia por S. aureus, incluso en ausencia de soplo cardiaco u otros síntomas cardiacos evidentes",
      B: "Ningún estudio adicional es necesario si el paciente está afebril en el momento de la evaluación",
      C: "Solo se requiere ecocardiograma si el paciente tiene una válvula protésica conocida; en válvulas nativas nunca está indicado",
      D: "Una tomografía computarizada de tórax es suficiente y reemplaza la necesidad de evaluar el corazón",
      E: "El estudio cardiaco solo se justifica si los hemocultivos permanecen positivos después de 30 días de tratamiento",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La bacteriemia por Staphylococcus aureus tiene una asociación importante con endocarditis infecciosa, incluso en ausencia de soplo cardiaco u otros hallazgos clínicos sugestivos, por lo que se recomienda la realización de ecocardiograma en la mayoría de los pacientes con este hallazgo, con el ecocardiograma transesofágico preferido cuando la sospecha es alta o el transtorácico no es concluyente, dada su mayor sensibilidad para detectar vegetaciones.",
    justificacionDistractores: {
      B: "La ausencia de fiebre en el momento puntual de la evaluación no descarta endocarditis infecciosa subyacente; la recomendación de ecocardiograma se mantiene independientemente del estado febril actual del paciente.",
      C: "El riesgo de endocarditis en bacteriemia por S. aureus también es relevante en válvulas nativas, no solo en válvulas protésicas; el ecocardiograma se recomienda ampliamente en este contexto, no exclusivamente en pacientes con válvula protésica.",
      D: "La tomografía de tórax no evalúa directamente las válvulas cardiacas ni reemplaza al ecocardiograma para descartar endocarditis; son estudios con propósitos diagnósticos distintos.",
      E: "Esperar 30 días de tratamiento antes de considerar el estudio cardiaco retrasa peligrosamente el diagnóstico de una endocarditis que podría requerir manejo específico (posible extensión del tratamiento, o incluso cirugía) desde etapas más tempranas.",
    },
    pearls: [
      "La duración del tratamiento antibiótico en bacteriemia por S. aureus depende de si es 'no complicada' o 'complicada' (incluyendo endocarditis, foco metastásico, o persistencia de hemocultivos positivos), por lo que descartar endocarditis mediante ecocardiograma influye directamente en la duración recomendada del tratamiento.",
    ],
    referencias: [
      { guia: "Clinical Practice Guidelines by the Infectious Diseases Society of America for the Treatment of Methicillin-Resistant Staphylococcus aureus Infections in Adults and Children", anio: 2011, organizacion: "IDSA" },
    ],
  },
  {
    id: "INFE-0016",
    especialidad: "Infectología",
    tema: "Profilaxis antibiótica quirúrgica",
    nivel: "Básico",
    tipo: "Prevención",
    enunciado:
      "Paciente programado para una cirugía electiva limpia-contaminada. ¿Cuál es el principio general correcto respecto al momento de administración y la duración de la profilaxis antibiótica quirúrgica?",
    opciones: {
      A: "La profilaxis debe administrarse dentro de los 60 minutos previos a la incisión quirúrgica (o 120 minutos para ciertos antibióticos como vancomicina o fluoroquinolonas), y en la mayoría de los procedimientos limpios y limpios-contaminados no se recomienda continuarla más allá del cierre de la incisión",
      B: "La profilaxis antibiótica debe continuarse rutinariamente durante 7-10 días después de la cirugía en todos los procedimientos, independientemente del tipo",
      C: "El momento de administración de la profilaxis no influye en su eficacia para prevenir infección del sitio quirúrgico",
      D: "La profilaxis antibiótica debe iniciarse solo después de que aparezcan signos clínicos de infección postoperatoria",
      E: "Se debe usar siempre el antibiótico de más amplio espectro disponible para la profilaxis quirúrgica, independientemente del procedimiento",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La profilaxis antibiótica quirúrgica debe administrarse en una ventana de tiempo específica antes de la incisión (generalmente dentro de los 60 minutos previos, o 120 minutos para agentes que requieren infusión más prolongada como vancomicina o fluoroquinolonas) para asegurar concentraciones tisulares adecuadas en el momento de la incisión. En la mayoría de los procedimientos limpios y limpios-contaminados, no se recomienda continuar la profilaxis más allá del cierre de la incisión, ya que la prolongación innecesaria no reduce el riesgo de infección y sí contribuye a la resistencia antimicrobiana y otros efectos adversos.",
    justificacionDistractores: {
      B: "Continuar la profilaxis antibiótica de rutina por 7-10 días después de la cirugía contradice la evidencia actual, que no muestra beneficio adicional de la profilaxis prolongada en la mayoría de los procedimientos limpios/limpios-contaminados y sí expone a mayor riesgo de efectos adversos y resistencia.",
      C: "El momento de administración es crítico: administrar la profilaxis demasiado temprano o demasiado tarde respecto a la incisión reduce su eficacia para lograr concentraciones tisulares adecuadas durante el procedimiento.",
      D: "La profilaxis antibiótica quirúrgica se administra de forma preventiva ANTES de la incisión, precisamente para prevenir la infección; iniciarla solo después de que aparezcan signos de infección ya no constituye profilaxis sino tratamiento de una infección establecida.",
      E: "La elección del antibiótico de profilaxis se basa en los patógenos más probables según el tipo específico de procedimiento, no en usar siempre el de mayor espectro disponible, lo cual sería una práctica de sobreuso innecesario.",
    },
    pearls: [
      "Redosificar la profilaxis intraoperatoriamente está indicado si la cirugía se prolonga más de 1-2 vidas medias del antibiótico utilizado, o si hay pérdida sanguínea significativa, para mantener concentraciones tisulares adecuadas durante todo el procedimiento.",
    ],
    referencias: [
      { guia: "Clinical Practice Guidelines for Antimicrobial Prophylaxis in Surgery", anio: 2013, organizacion: "ASHP/IDSA/SHEA/SIS" },
    ],
  },
  {
    id: "INFE-0017",
    especialidad: "Infectología",
    tema: "Leptospirosis",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con fiebre, mialgias intensas (particularmente en pantorrillas), inyección conjuntival, y antecedente de exposición a agua estancada o inundación reciente. Desarrolla ictericia y deterioro de la función renal. ¿Cuál es el diagnóstico más probable, y cuál es la conducta apropiada respecto al inicio del tratamiento antibiótico?",
    opciones: {
      A: "Leptospirosis, con presentación de enfermedad de Weil (ictericia + falla renal); el tratamiento antibiótico (penicilina G intravenosa o ceftriaxona en la enfermedad severa) debe iniciarse de inmediato ante la sospecha clínica, sin esperar la confirmación serológica",
      B: "Hepatitis viral aguda; no requiere ningún tratamiento antimicrobiano bajo ninguna circunstancia",
      C: "El tratamiento antibiótico debe postergarse hasta obtener resultados de serología confirmatoria, incluso si esto toma varios días",
      D: "La combinación de fiebre, mialgias e ictericia con antecedente de exposición a agua contaminada no sugiere ninguna entidad infecciosa específica reconocible",
      E: "El diagnóstico de leptospirosis descarta por completo la posibilidad de coinfección con otras enfermedades tropicales como dengue",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El cuadro clínico (fiebre, mialgias intensas —particularmente en pantorrillas—, inyección conjuntival, con antecedente de exposición a agua contaminada) progresando a ictericia y falla renal (enfermedad de Weil) es característico de leptospirosis severa. Dado que las pruebas confirmatorias (serología, PCR) pueden no estar disponibles de inmediato o tener sensibilidad limitada en la fase temprana, el tratamiento antibiótico empírico (penicilina G intravenosa o ceftriaxona en enfermedad severa; doxiciclina en casos leves) debe iniciarse ante la sospecha clínica, sin esperar la confirmación diagnóstica.",
    justificacionDistractores: {
      B: "Aunque la hepatitis viral es un diagnóstico diferencial a considerar, el antecedente de exposición a agua contaminada junto con las mialgias intensas e inyección conjuntival orientan más específicamente a leptospirosis, que sí tiene tratamiento antimicrobiano específico y efectivo.",
      C: "Postergar el tratamiento antibiótico hasta obtener confirmación serológica (que puede tardar varios días) retrasa peligrosamente el manejo de una enfermedad que puede progresar rápidamente a complicaciones graves; el tratamiento empírico se inicia ante la sospecha clínica.",
      D: "La combinación descrita es un patrón clínico reconocible y característico de leptospirosis, particularmente en el contexto epidemiológico de exposición a agua estancada o inundaciones, relevante en regiones tropicales.",
      E: "La coinfección con otras enfermedades transmitidas en contextos similares (como el dengue, que comparte manifestaciones febriles iniciales) es una consideración clínica real en zonas endémicas; el diagnóstico de una no descarta automáticamente la otra, y ambas deben considerarse en el diagnóstico diferencial según el contexto.",
    },
    pearls: [
      "La leptospirosis es una zoonosis relevante en regiones tropicales y subtropicales, particularmente tras eventos de inundación; el índice de sospecha debe ser alto ante fiebre con mialgias intensas y exposición ambiental relevante, incluso antes de tener resultados confirmatorios.",
    ],
    referencias: [
      { guia: "Leptospirosis: Travel-Associated Infections and Diseases", anio: 2025, organizacion: "CDC Yellow Book" },
    ],
  },
  {
    id: "INFE-0018",
    especialidad: "Infectología",
    tema: "Infecciones oportunistas en VIH",
    nivel: "Intermedio",
    tipo: "Prevención",
    enunciado:
      "Paciente con VIH y recuento de CD4 de 150 células/µL. ¿Está indicada la profilaxis contra Pneumocystis jirovecii, y con qué fármaco de primera línea?",
    opciones: {
      A: "Sí; la profilaxis contra Pneumocystis jirovecii está indicada cuando el recuento de CD4 desciende por debajo de 200 células/µL, siendo trimetoprim-sulfametoxazol el fármaco de primera línea",
      B: "No está indicada ninguna profilaxis hasta que el paciente desarrolle síntomas respiratorios activos",
      C: "La profilaxis contra Pneumocystis solo se indica cuando el CD4 es menor a 50 células/µL",
      D: "El fármaco de primera línea para esta profilaxis es un macrólido como la azitromicina",
      E: "La profilaxis, una vez iniciada, debe continuarse de por vida sin posibilidad de suspenderla independientemente de la respuesta al tratamiento antirretroviral",
    },
    respuestaCorrecta: "A",
    explicacion:
      "La profilaxis contra Pneumocystis jirovecii está indicada en pacientes con VIH cuando el recuento de CD4 desciende por debajo de 200 células/µL (o menos del 14% del total de linfocitos), siendo trimetoprim-sulfametoxazol el fármaco de primera línea por su eficacia y también por ofrecer protección adicional contra toxoplasmosis. Este paciente, con CD4 de 150 células/µL, cumple el criterio para iniciar profilaxis.",
    justificacionDistractores: {
      B: "Esperar a que aparezcan síntomas respiratorios activos para iniciar profilaxis contradice el propósito preventivo de esta intervención; la profilaxis se inicia de forma proactiva según el umbral de CD4, antes de que ocurra la infección.",
      C: "El umbral establecido para iniciar profilaxis contra Pneumocystis es un CD4 menor a 200 células/µL, no 50 células/µL (ese umbral más bajo corresponde a la profilaxis contra Mycobacterium avium complex en algunos esquemas, no a Pneumocystis).",
      D: "La azitromicina (macrólido) es el fármaco de profilaxis para Mycobacterium avium complex, no para Pneumocystis jirovecii; el trimetoprim-sulfametoxazol es el fármaco de primera línea específico para esta última.",
      E: "La profilaxis contra Pneumocystis puede suspenderse ('profilaxis secundaria discontinuada' o profilaxis primaria no iniciada/suspendida) cuando el paciente logra una respuesta inmunológica sostenida al tratamiento antirretroviral, con CD4 por encima del umbral de riesgo durante un período sostenido, según las guías vigentes.",
    },
    pearls: [
      "El trimetoprim-sulfametoxazol usado para profilaxis de Pneumocystis también ofrece protección cruzada contra toxoplasmosis, por lo que suele preferirse sobre otras alternativas cuando no hay contraindicación (como alergia a sulfas).",
    ],
    referencias: [
      { guia: "Guidelines for the Prevention and Treatment of Opportunistic Infections in Adults and Adolescents with HIV", anio: 2024, organizacion: "DHHS/CDC/NIH/HIVMA" },
    ],
  },
  {
    id: "INFE-0019",
    especialidad: "Infectología",
    tema: "Fiebre tifoidea",
    nivel: "Intermedio",
    tipo: "Diagnóstico",
    enunciado:
      "Paciente con fiebre prolongada y progresiva (patrón escalonado), dolor abdominal, y bradicardia relativa (frecuencia cardiaca desproporcionadamente baja para el grado de fiebre), con antecedente de viaje reciente a una región con saneamiento deficiente. ¿Cuál es el diagnóstico más probable y el estudio de referencia para su confirmación?",
    opciones: {
      A: "Fiebre tifoidea (por Salmonella Typhi); el hemocultivo es el estudio de referencia para la confirmación diagnóstica, especialmente en la primera semana de la enfermedad",
      B: "Neumonía adquirida en la comunidad; el estudio de referencia es la radiografía de tórax",
      C: "La bradicardia relativa no tiene ningún valor diagnóstico en el contexto de fiebre prolongada",
      D: "El coprocultivo es siempre más sensible que el hemocultivo en la primera semana de fiebre tifoidea",
      E: "El diagnóstico de fiebre tifoidea se descarta si el paciente no presenta diarrea",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El cuadro de fiebre prolongada con patrón escalonado, dolor abdominal, y bradicardia relativa (signo de Faget), en el contexto epidemiológico de viaje a una región endémica con saneamiento deficiente, es característico de fiebre tifoidea por Salmonella Typhi. El hemocultivo es el estudio de referencia para la confirmación diagnóstica, con mayor sensibilidad durante la primera semana de la enfermedad (cuando la bacteriemia es más prominente), disminuyendo su rendimiento en semanas posteriores.",
    justificacionDistractores: {
      B: "El cuadro descrito (fiebre prolongada escalonada, dolor abdominal, bradicardia relativa, contexto de viaje) no es característico de neumonía adquirida en la comunidad, que típicamente cursa con síntomas respiratorios predominantes.",
      C: "La bradicardia relativa (signo de Faget) es un hallazgo clínico clásico asociado a fiebre tifoidea (y otras causas específicas de fiebre, como la fiebre por fármacos o la leptospirosis), y sí aporta valor diagnóstico como pista clínica.",
      D: "En la primera semana de fiebre tifoidea, el hemocultivo generalmente tiene mayor sensibilidad que el coprocultivo, ya que la enfermedad en esta fase se caracteriza predominantemente por bacteriemia; el coprocultivo se vuelve más útil en semanas posteriores.",
      E: "La diarrea no está presente de forma universal en fiebre tifoidea; de hecho, algunos pacientes pueden presentar estreñimiento en lugar de diarrea, especialmente en las etapas iniciales; su ausencia no descarta el diagnóstico.",
    },
    pearls: [
      "Las 'manchas rosadas' (rose spots) —una erupción macular tenue en el tronco— son un hallazgo clásico pero poco sensible de la fiebre tifoidea, presente solo en una minoría de los casos.",
    ],
    referencias: [
      { guia: "Typhoid Fever: Yellow Book", anio: 2025, organizacion: "CDC" },
    ],
  },
  {
    id: "INFE-0020",
    especialidad: "Infectología",
    tema: "Herpes zóster",
    nivel: "Básico",
    tipo: "Tratamiento",
    enunciado:
      "Paciente de 68 años presenta erupción vesicular dolorosa en distribución dermatomal unilateral, de 48 horas de evolución. ¿Cuál es el tratamiento antiviral apropiado y por qué es importante el momento de inicio?",
    opciones: {
      A: "Antiviral (aciclovir, valaciclovir o famciclovir) iniciado idealmente dentro de las primeras 72 horas del inicio de la erupción, ya que el tratamiento temprano reduce la duración y severidad del cuadro agudo y puede disminuir el riesgo de neuralgia posherpética",
      B: "Los antivirales no tienen ningún beneficio en el herpes zóster una vez que ya apareció la erupción cutánea",
      C: "El tratamiento antiviral solo está indicado si han transcurrido más de 7 días desde el inicio de los síntomas",
      D: "Los corticoides sistémicos en monoterapia, sin antiviral, son el tratamiento de elección del herpes zóster",
      E: "El tratamiento antiviral es innecesario en pacientes mayores de 65 años, reservándose solo para pacientes jóvenes",
    },
    respuestaCorrecta: "A",
    explicacion:
      "El tratamiento antiviral (aciclovir, valaciclovir, o famciclovir) para herpes zóster es más efectivo cuando se inicia dentro de las primeras 72 horas desde la aparición de la erupción cutánea, reduciendo la duración y severidad de las lesiones agudas y, en pacientes de mayor edad (como este de 68 años, en mayor riesgo), potencialmente disminuyendo el riesgo de neuralgia posherpética, una complicación dolorosa y a veces prolongada.",
    justificacionDistractores: {
      B: "El tratamiento antiviral sí aporta beneficio clínico significativo cuando se inicia dentro de la ventana apropiada tras la aparición de la erupción, acelerando la resolución de las lesiones y reduciendo la severidad del cuadro.",
      C: "Esperar más de 7 días para iniciar tratamiento antiviral pierde la ventana de mayor beneficio terapéutico (idealmente dentro de las primeras 72 horas); no es la conducta recomendada esperar ese tiempo antes de tratar.",
      D: "Los corticoides sistémicos pueden considerarse como adyuvante en casos seleccionados para el manejo del dolor agudo, pero no reemplazan al tratamiento antiviral, que es el pilar del manejo específico del herpes zóster.",
      E: "El tratamiento antiviral es particularmente importante en pacientes de mayor edad, ya que este grupo tiene mayor riesgo de complicaciones como la neuralgia posherpética; no se reserva exclusivamente para pacientes jóvenes.",
    },
    pearls: [
      "La neuralgia posherpética (dolor persistente más de 90 días después de la erupción) es más frecuente y severa en pacientes de mayor edad, lo que refuerza la importancia del tratamiento antiviral temprano en este grupo etario.",
    ],
    referencias: [
      { guia: "Herpes Zoster: Clinical Practice Guidelines", anio: 2007, organizacion: "IDSA" },
    ],
  },
];

MedIntBankLoader.registrarLote(PREGUNTAS_INFECTOLOGIA);
