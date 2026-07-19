# Cierre de Fase 9 — Biblioteca de Apoyo

**Proyecto:** Guía Interactiva de Recertificación en Medicina Interna
**Autor:** Dr. Luis Croce
**Fecha:** 17 de julio de 2026

## Qué se construyó

Nueva sección "Biblioteca" con 4 pestañas:

### 1. Flashcards (generadas dinámicamente, no escritas a mano)
En vez de escribir un set nuevo de flashcards como contenido separado, decidí generarlas automáticamente a partir del campo `pearls` que ya tiene cada una de las 100 preguntas del banco — **112 flashcards en total** (algunas preguntas tienen más de una perla). El frente muestra especialidad + tema, el reverso la perla clínica; se voltean con un clic, tienen navegación Anterior/Siguiente, botón de barajar, y filtro por especialidad.

**Por qué esta decisión:** escribir flashcards nuevas habría creado una segunda fuente de contenido médico que necesitaría su propia auditoría de citas y vigencia — exactamente el trabajo que ya hicimos tres veces sobre el banco de preguntas. Generarlas desde las perlas ya auditadas significa que si algún día corriges o mejoras una perla en el banco, la flashcard correspondiente se actualiza sola, sin mantenimiento duplicado.

### 2. Tablas de referencia rápida
8 tablas de escalas y criterios que ya aparecen verificados dentro del banco (CURB-65, CHA2DS2-VA, criterios de Light, Duke-ISCVID 2023, anion gap/fórmula de Winter, GOLD ABE, nomograma de Rumack-Matthew, criterios KDIGO de AKI) — contenido de consulta rápida, no nuevas afirmaciones clínicas sin respaldo.

### 3. Algoritmos
5 secuencias de manejo para los escenarios de mayor peso en el examen: STEMI, sepsis/shock séptico, cetoacidosis diabética, anafilaxia, estado epiléptico — en formato de pasos numerados, coherentes con las preguntas ya auditadas del banco sobre esos mismos temas.

### 4. Recursos externos
Curaduría de fuentes explícitamente mencionadas como confiables en el prompt original del proyecto (Osmosis, Strong Medicine, ACP, NEJM, MKSAP, Mayo Clinic, Radiopaedia, simulador de gasometría), agrupadas por tipo (videos, lecturas, simuladores). Son enlaces externos que se abren en pestaña nueva; no descargan ni ejecutan nada dentro de la app.

## Decisión de alcance

No implementé "casos clínicos interactivos progresivos" ni "simuladores propios" (mencionados en el prompt original) como funcionalidad nueva dentro de la app — el Modo Estudio y Modo Examen ya cubren la función de "caso clínico interactivo" con las 100 preguntas existentes, y construir simuladores de ECG/imagen propios sería un proyecto grande en sí mismo. En su lugar, la pestaña de Recursos apunta a simuladores externos ya establecidos y confiables para esas prácticas específicas.

## Verificación de coherencia

Prueba funcional con navegador simulado:

1. Se generaron **112 flashcards** dinámicamente desde el banco (mínimo esperado: 100, una por pregunta). ✅
2. El flip de flashcard (clic para voltear) funciona correctamente. ✅
3. El filtro por especialidad redujo el mazo correctamente (22 flashcards de Cardiología, de 112 totales). ✅
4. Las 8 tablas de referencia se renderizaron. ✅
5. Los 5 algoritmos se renderizaron. ✅
6. Los recursos externos se renderizaron con sus enlaces. ✅

**Las 6 verificaciones pasaron**, además de `node --check` en los 12 archivos JS afectados.

## Qué queda de las Fases 9+ del Plan Maestro

- Aprendizaje activo avanzado (repetición espaciada real con algoritmo, intercalado programado, repaso adaptativo según errores) — las flashcards de hoy son estáticas por sesión, sin programación de repaso espaciado todavía.
- Sección específica de preparación para el día del examen (manejo del tiempo, cómo identificar distractores, manejo de ansiedad).
- Optimización de rendimiento si el banco crece más allá de 100 preguntas.

Estas siguen siendo mejoras no bloqueantes — la app ya es una herramienta de estudio completa y funcional.

## Prueba manual sugerida

Abrir `index.html`, ir a "Biblioteca". En Flashcards, hacer clic en la tarjeta para voltearla, navegar con Siguiente, filtrar por una especialidad y confirmar que el mazo se reduce. Revisar las pestañas de Tablas, Algoritmos y Recursos.
