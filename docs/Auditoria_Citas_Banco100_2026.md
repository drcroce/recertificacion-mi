# Auditoría científica del banco de 100 preguntas

**Proyecto:** Guía Interactiva de Recertificación en Medicina Interna
**Autor:** Dr. Luis Croce
**Fecha:** 16 de julio de 2026

## Por qué hice esto ahora, antes de seguir con más funcionalidades

Con el MVP completo (Fases 1-8), la app ya es usable, pero solo había validado **estructura** (schema) del banco de 100 preguntas, no la **coherencia científica real** de cada cita. Seguir agregando funcionalidades (Biblioteca, repetición espaciada, etc.) sobre un banco sin esta segunda pasada de revisión iba en contra de la prioridad que tú mismo estableciste al inicio del proyecto: precisión científica por encima de velocidad de avance.

## Qué revisé

Escaneé programáticamente las 100 preguntas buscando un patrón específico de riesgo: **citas reutilizadas en preguntas de temas que no coinciden con el documento citado** — señal de que, al escribir rápido varios lotes seguidos, pude haber copiado una referencia de la pregunta anterior sin actualizarla al tema real de la nueva pregunta.

## Qué encontré y corregí

Detecté **5 preguntas con una cita fuera de contexto**: todas citaban "KDIGO 2024 — Guía de Enfermedad Renal Crónica" en temas que no son ERC:

| Pregunta | Tema real | Cita incorrecta que tenía | Cita corregida |
|---|---|---|---|
| CARD-0012 | Hiperkalemia (ECG) | KDIGO 2024 ERC | UK Kidney Association 2023 — Guía específica de hiperkalemia aguda |
| HIDRO-0001 | Hipopotasemia | KDIGO 2024 ERC | National Council on Potassium in Clinical Practice, 2000 |
| HIDRO-0002 | Hipercalcemia de malignidad | KDIGO 2024 ERC | Endocrine Society 2022 — Guía específica de hipercalcemia de malignidad |
| ACIBASE-0001 | Alcalosis respiratoria | KDIGO 2024 ERC | Berend et al., NEJM 2014 — revisión de fisiología ácido-base |
| ACIBASE-0002 | Trastornos ácido-base mixtos | KDIGO 2024 ERC | Berend et al., NEJM 2014 |
| NEFR-0007 | Trastorno ácido-base (diarrea) | KDIGO 2024 ERC | Berend et al., NEJM 2014 |

(6 preguntas en total — conté NEFR-0007 aparte porque, aunque está en el archivo de Nefrología, el tema es fisiología ácido-base, no ERC específicamente.)

Para cada una, busqué y verifiqué por separado la guía correcta y específica del tema real antes de reemplazar la cita — no me limité a quitar la incorrecta, sino a confirmar que la nueva fuera vigente y apropiada.

## Verificación tras las correcciones

1. **Validación estructural completa: 100/100 preguntas siguen siendo válidas** contra el schema tras los cambios (las correcciones no rompieron nada).
2. Volví a escanear todo el banco buscando el mismo patrón de riesgo (citas compartidas entre 3+ preguntas) para confirmar que no quedaran más casos: las únicas reutilizaciones restantes son **coherentes** — por ejemplo, las 6 preguntas de diabetes comparten la misma cita del *Standards of Care in Diabetes 2026* porque es, correctamente, la guía que cubre todos esos subtemas; las 3 preguntas de ética comparten el *AMA Code of Medical Ethics* por la misma razón.
3. Los 22 archivos de preguntas modificados pasan `node --check`.

## Qué NO cubrió esta auditoría (transparencia sobre el alcance)

Esta pasada se enfocó específicamente en detectar citas fuera de contexto por reutilización — el tipo de error más probable dado cómo escribí el banco (por lotes consecutivos). No fue una revisión clínica exhaustiva verbo por verbo de las 100 explicaciones médicas; ese nivel de auditoría, si lo quieres, sería un siguiente paso natural (podría, por ejemplo, hacer una segunda pasada leyendo cada explicación contra la guía citada específica, en vez de solo revisar la coherencia de la cita en sí).

## Qué sigue

Con esta auditoría cerrada, las opciones naturales para continuar son:
- Construir alguna de las mejoras de las Fases 9+ (Biblioteca de apoyo, repetición espaciada, sección de preparación para el examen).
- Una segunda pasada de auditoría más profunda (contenido clínico línea por línea, no solo citas).
- Que empieces a usar la app tal como está y me traigas hallazgos puntuales si algo te parece impreciso mientras estudias — probablemente la señal más valiosa en este punto.

Dime cuál prefieres, o si quieres que decida yo de nuevo.
