# Auditoría científica del banco — Parte 3: especialidades restantes

**Proyecto:** Guía Interactiva de Recertificación en Medicina Interna
**Autor:** Dr. Luis Croce
**Fecha:** 16 de julio de 2026

## Alcance

Completé la revisión de las especialidades que quedaban pendientes de la Parte 2: Gastroenterología, Hepatología, Hematología, Infectología, Neurología, Medicina crítica, Oncología, Urgencias. Con esto, las 22 especialidades del banco han pasado por al menos una verificación de vigencia de guías.

## Hallazgos y correcciones

Encontré **5 guías reemplazadas por versiones más recientes** desde que escribí las preguntas originales (o, en un caso, un año mal citado desde el inicio):

| Pregunta | Tema | Cita anterior | Cita corregida |
|---|---|---|---|
| GASTRO-0002 | Pancreatitis aguda | ACG 2013 | **ACG 2024** — guía completamente renovada (hidratación "moderadamente agresiva" en vez de "agresiva", Ringer lactato sobre solución salina, indometacina rectal en post-ERCP de alto riesgo). Los criterios diagnósticos que pregunto (2 de 3 criterios) no cambiaron. |
| HEPATO-0003 | Profilaxis de hemorragia variceal | AASLD 2017 | **AASLD 2024** — cambio de paradigma real: ahora recomienda betabloqueante no selectivo tempranamente ante hipertensión portal clínicamente significativa, incluso antes de documentar várices. Agregué este dato a los pearls. |
| HEMA-0003 | Umbral de transfusión | AABB 2016 (ya corregido una vez) | **AABB 2023** — el umbral de 7 g/dL que ya tenía la pregunta se mantuvo igual, pero existe una versión más reciente de la guía que la reemplaza formalmente. |
| INFE-0003 | Criterios de Duke (endocarditis) | AHA 2015 | **Duke-ISCVID 2023** — revisión real de los criterios diagnósticos (mayor sensibilidad, microorganismos típicos ampliados). Agregué el dato como pearl. |
| NEURO-0003 | Guillain-Barré | Cité "2021" | **2023** — corregí un año que había citado mal desde el principio; la guía EAN/PNS es de 2023, no 2021. |

## Verificado como correcto, sin cambios

- **NEURO-0002** (estado epiléptico): revisiones sistemáticas de 2023-2024 confirman que las guías vigentes (incluyendo la de la American Epilepsy Society que cité) siguen recomendando benzodiacepinas como primera línea sin cambios sustanciales.
- **HEPATO-0001** (encefalopatía hepática): confirmé que la guía AASLD/EASL 2014 sigue siendo la referencia activa citada por paneles clínicos tan recientes como 2025-2026 — no fue reemplazada.

## Verificación estructural final

Tras todas las correcciones de esta tercera ronda: **100/100 preguntas siguen siendo válidas** contra el schema, y los 22 archivos de preguntas pasan `node --check`.

## Resumen acumulado de las tres rondas de auditoría

| Ronda | Enfoque | Preguntas corregidas |
|---|---|---|
| 1 | Citas fuera de contexto (reutilización descuidada) | 6 |
| 2 | Vigencia de guías en especialidades sin búsqueda previa | 5 |
| 3 | Vigencia de guías en el resto de especialidades | 5 |

**16 preguntas recibieron alguna corrección de cita o actualización de contenido en total**, sobre 100. En casi todos los casos, el contenido clínico central de la pregunta (la respuesta correcta y el razonamiento) se mantuvo válido — lo que cambió fue la cita a una versión más reciente de la guía, o se agregó contexto de un cambio real que no tenía.

## Con esto, considero cerrado el ciclo de auditoría de citas y vigencia

Las tres rondas cubrieron las 22 especialidades. Seguir buscando en cada pregunta individual más allá de esto tiene rendimientos decrecientes — la forma más eficiente de detectar cualquier imprecisión restante es que uses la app para estudiar de verdad y me señales cualquier cosa que te parezca dudosa como médico, en vez de que yo seleccione qué re-verificar sin ese contexto.
