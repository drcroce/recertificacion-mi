# Ampliación ponderada — Checkpoint: banco alcanza 200 preguntas

**Proyecto:** Guía Interactiva de Recertificación en Medicina Interna
**Autor:** Dr. Luis Croce
**Fecha:** 17 de julio de 2026

## Qué se hizo

- Hematología: 4 → 12 (+8)
- Oncología: 4 → 12 (+8)

Banco total: **184 → 200 preguntas.**

## Hallazgo destacado

**NCCN actualizó su guía de mieloma múltiple en 2024**, incorporando la terapia cuádruple como esquema primario preferido en pacientes candidatos a trasplante autólogo (antes el estándar era terapia triple), y reforzando la recomendación de PET/CT basal por su valor diagnóstico y pronóstico. Lo incorporé en la pregunta de mieloma como pearl, ya que es un cambio de práctica reciente y significativo.

## Corrección durante la escritura

Detecté y corregí un error de sintaxis propio antes de validar: en ONCO-0010, la clave de una de las opciones había quedado en minúscula ("c" en vez de "C"), lo cual habría roto la estructura del objeto. La validación automática lo habría detectado en cualquier caso, pero lo corregí proactivamente al revisar.

## Verificación de coherencia

1. **Validación estructural: 200/200 preguntas válidas**, sin IDs duplicados.
2. Prueba funcional con navegador simulado: dashboard "200", Hematología y Oncología en "Pregunta 1 de 12" cada una, las 22 especialidades siguen filtrando, examen de todo el banco refleja 200.

**Todas las verificaciones pasaron.**

## Progreso del grupo de peso medio

| Especialidad | Preguntas | Meta (12-15) |
|---|---|---|
| Nefrología | 12 | ✅ |
| Neumología | 12 | ✅ |
| Hematología | 12 | ✅ |
| Oncología | 12 | ✅ |
| Reumatología | 3 | Pendiente |
| Hepatología | 3 | Pendiente |
| Enfermedades autoinmunes | 3 | Pendiente |
| Urgencias | 3 | Pendiente |

Continúo automáticamente con Reumatología, Hepatología, Enfermedades autoinmunes y Urgencias — las 4 especialidades restantes del grupo de peso medio.
