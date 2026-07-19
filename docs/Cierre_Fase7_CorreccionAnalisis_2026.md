# Cierre de Fase 7 — Corrección y Análisis inteligente

**Proyecto:** Guía Interactiva de Recertificación en Medicina Interna
**Autor:** Dr. Luis Croce
**Fecha:** 16 de julio de 2026

## Qué se construyó

### Corrección (`modules/correccion.js`)
- Revisión detallada pregunta por pregunta de cualquier intento finalizado.
- Reutiliza `ui/render-pregunta.js` con un **modo nuevo, `'revision'`**, que siempre muestra la respuesta correcta (en verde) y la marcada por el usuario si fue incorrecta (en rojo) — incluso en preguntas que quedaron sin responder, algo que el modo `'estudio'` no cubría.
- Filtro "mostrar solo incorrectas o sin responder" para revisar rápido solo lo que falló.
- Permite marcar favorita/difícil/repasar directamente desde la revisión, igual que en Modo Estudio.

### Análisis inteligente (`modules/analisis.js`)
- Analiza **todos** los intentos guardados (no solo el más reciente) para calcular:
  - % de acierto acumulado por especialidad, clasificando en débil (&lt;70%), fuerte (≥85%) o intermedio.
  - Tipo de pregunta (diagnóstico, tratamiento, etc.) donde más se falla.
  - Nivel de dificultad con más errores.
  - Tendencia general (mejorando/empeorando/estable), comparando el promedio de la primera mitad de tus intentos contra la segunda mitad.
  - Plan de estudio sugerido, priorizando las especialidades más débiles con indicación de prioridad Alta/Media/Baja.
- Accesible de dos formas: al finalizar un examen ("Ver análisis de desempeño"), o directamente desde la pantalla de configuración de Examen ("📊 Ver mi análisis de desempeño"), sin necesidad de completar un examen nuevo en esa sesión.

## Verificación de coherencia

Construí una prueba funcional con navegador simulado que ejecutó un examen con **respuestas controladas deliberadamente** (6 correctas, 6 incorrectas, 8 sin responder de 20 preguntas) para poder verificar que los números calculados son exactos, no solo que "algo se muestra":

1. El examen registró exactamente 6 correctas de 20 totales, coincidiendo con las respuestas que forcé a propósito. ✅
2. La corrección detallada mostró las 20 tarjetas de pregunta. ✅
3. **Las 20 tarjetas mostraron su respuesta correcta resaltada**, incluyendo las 8 que quedé sin responder — esto confirma que el nuevo modo `'revision'` funciona diferente al modo `'estudio'` como se diseñó. ✅
4. El filtro "solo incorrectas o sin responder" redujo correctamente de 20 a 14 tarjetas (6 incorrectas + 8 sin responder). ✅
5. Volver desde la corrección regresa correctamente a la pantalla de resultado. ✅
6. El análisis de desempeño renderizó una tabla con filas de especialidad basada en datos reales. ✅
7. Volver desde el análisis regresa correctamente al resultado. ✅
8. El análisis es accesible también desde la pantalla de configuración, sin depender de un examen recién terminado. ✅

**Las 8 verificaciones pasaron**, además de `node --check` en los 14 archivos JS del proyecto.

## Nota técnica documentada durante la prueba

Al escribir la prueba, intenté acceder a `window.MedIntState` directamente desde el script de Node y fallaba — no porque el código de la app esté mal, sino porque las declaraciones `const` de nivel superior en un `<script>` no quedan expuestas como propiedades de `window` (a diferencia de `var` o funciones declaradas). Es una particularidad del lenguaje, no un defecto: dentro del propio navegador, todos los `<script>` comparten el mismo ámbito global y `MedIntState` es perfectamente accesible entre módulos, tal como lo usan `estudio.js`, `examen.js`, `correccion.js` y `analisis.js` normalmente. Ajusté la prueba (no el código de la app) para acceder a través de `eval` en ese mismo contexto.

## Pendiente para fases siguientes

- **Fase 8 — Historial**: tablas y gráficas de todos los intentos (curva de progreso, radar de fortalezas, mapa de calor por especialidad), y es donde agregaré la stat-card de "⚠️ Difíciles" que quedó pendiente desde la Fase 4.
- Las fases 9+ (Biblioteca de apoyo, aprendizaje activo avanzado, preparación para el examen, optimización, auditoría científica final) quedan como mejoras posteriores al MVP funcional, que con esta fase ya cubre Estudio + Examen + Corrección + Análisis.

## Prueba manual sugerida

Completa un examen (aunque sea corto). En la pantalla de resultado, haz clic en "Ver corrección detallada" — cada pregunta debe mostrar la opción correcta en verde. Activa el filtro "solo incorrectas" y confirma que se reduce la lista. Vuelve y haz clic en "Ver análisis de desempeño" — debe aparecer una tabla con tus especialidades y un plan de estudio sugerido si alguna quedó por debajo del 70%.
