# Auditoría científica del banco — Parte 2: contenido clínico y vigencia de guías

**Proyecto:** Guía Interactiva de Recertificación en Medicina Interna
**Autor:** Dr. Luis Croce
**Fecha:** 16 de julio de 2026

## Alcance de esta pasada

La auditoría anterior detectó y corrigió citas *fuera de contexto* (mismo error, reutilizado). Esta pasada fue distinta: revisé si las guías citadas en las especialidades que escribí **sin búsqueda previa** — Reumatología, Enfermedades autoinmunes, Geriatría, Medicina preventiva, Enfermedades metabólicas — seguían vigentes, dado que son las que más riesgo tenían de basarse en una versión de guía que mi entrenamiento ya no refleja como la más reciente.

No fue una revisión exhaustiva de las 100 preguntas verbo por verbo (eso tomaría un número de búsquedas poco práctico); fue una revisión dirigida por riesgo, priorizando lo que con mayor probabilidad podía estar desactualizado.

## Hallazgos y correcciones

### 1. REUMA-0002 (Artritis reumatoide) — guía reemplazada
Citaba EULAR 2022. **EULAR publicó una actualización en 2025** que reemplaza esa versión (simplificó de 11 a 9 recomendaciones, eliminó la estratificación por factores de mal pronóstico para elegir el segundo fármaco). El contenido de mi pregunta seguía siendo compatible con la versión nueva, pero actualicé la cita a 2025 y agregué a la explicación y a los pearls el detalle de la ventana de escalada de 3-6 meses y el cambio de enfoque.

### 2. GERIA-0002 (Caídas en el adulto mayor) — guía superada
Citaba AGS/BGS 2011. Existe una **guía global más reciente (World Falls Guidelines, 2022)**, publicada en *Age and Ageing*, que la AGS reconoce como la referencia internacional actualizada. Actualicé la cita.

### 3. META-0002 (Clasificación de obesidad) — guía reemplazada
Citaba AACE/ACE 2016. **AACE publicó una actualización en septiembre de 2025** que reemplaza la de 2016, con énfasis en manejo "centrado en complicaciones" más que en la categoría de IMC aislada. La clasificación numérica de IMC que pregunto no cambió (sigue siendo correcta), pero actualicé la cita y agregué un pearl aclarando el cambio de enfoque clínico.

### 4. PREV-0001 (Inmunización en adultos) — dato nuevo agregado, no error
No había ningún error, pero encontré un dato relevante que no tenía: **desde octubre de 2024, ACIP amplió la recomendación de vacuna neumocócica conjugada a partir de los 50 años** (antes el umbral general era 65). Como mi pregunta usa un paciente de 68 años, esto no cambiaba la respuesta correcta, pero agregué el dato como pearl porque es información clínicamente valiosa y demuestra vigencia.

### 5. AUTO-0002 (Síndrome antifosfolípido) — referencia incompleta, no incorrecta
La pregunta citaba solo los criterios de Sydney (2006), que son puramente diagnósticos. La recomendación de tratamiento que incluye la pregunta (warfarina preferida sobre DOAC en pacientes de alto riesgo/triple positivos) proviene específicamente de la guía EULAR 2019 de manejo de SAF, no de Sydney. Agregué esa segunda referencia. Verifiqué además que el contenido clínico en sí (warfarina preferida, rivaroxabán contraindicado en triple positividad) es correcto y coincide con la evidencia del ensayo TRAPS.

## Verificado como correcto, sin cambios

- **REUMA-0001** (gota): confirmé que la guía ACR 2020 sigue vigente y que iniciar tratamiento hipouricemiante durante el ataque agudo (en vez de esperar semanas) es efectivamente la recomendación actual — no una simplificación mía.
- **REUMA-0003** (arteritis de células gigantes): confirmé que la guía ACR/Vasculitis Foundation 2021 sigue vigente, y que iniciar corticoides de inmediato sin esperar la biopsia (que retiene sensibilidad diagnóstica hasta 2 semanas después de iniciado el tratamiento) es correcto.
- **AUTO-0003** (vasculitis ANCA): la cita a KDIGO 2024 ya estaba verificada correctamente desde la primera auditoría.

## Verificación estructural tras los cambios

Repetí la validación completa del banco después de todas las correcciones: **100/100 preguntas siguen siendo válidas** contra el schema, y los 22 archivos de preguntas pasan `node --check`.

## Lo que esta auditoría NO cubrió (transparencia sobre el alcance)

No revisé en esta pasada: Infectología, Medicina crítica, Neurología, Hematología, Oncología, Gastroenterología, Hepatología, Urgencias, Farmacología clínica, Trastornos hidroelectrolíticos/Ácido-base (ya corregidos en la auditoría de citas), Ética médica, Seguridad del paciente — estas especialidades sí tuvieron búsqueda de verificación al momento de escribirlas (Fase 5), por lo que el riesgo de desactualización es menor, pero no es cero. Si en algún momento quieres que revise específicamente alguna de ellas, o si mientras usas la app algo te parece impreciso, dímelo y lo reviso puntualmente.

## Recomendación

Con dos pasadas de auditoría completadas (coherencia de citas + vigencia de guías en las áreas de mayor riesgo), considero que el banco está en un punto sólido para uso real. La señal más valiosa a partir de aquí probablemente sea que empieces a estudiar con la herramienta y me traigas cualquier duda puntual — es más eficiente que seguir auditando a ciegas sin saber qué te genera dudas a ti como médico.
