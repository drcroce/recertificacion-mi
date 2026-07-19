# Cierre de Fase 6 — Motor del Modo Examen

**Proyecto:** Guía Interactiva de Recertificación en Medicina Interna
**Autor:** Dr. Luis Croce
**Fecha:** 16 de julio de 2026

## Qué se construyó

- **`modules/examen.js`**: motor completo del Modo Examen —
  - Configuración: cantidad (20/50/100/todo el banco), filtro opcional por especialidad y nivel.
  - **Aleatorización real** (Fisher-Yates): orden distinto en cada intento, incluso seleccionando "todo el banco".
  - **Cobertura garantizada**: al elegir "todo el banco", se usa el subconjunto filtrado completo sin recortar ni repetir ninguna pregunta — verificado programáticamente (ver abajo).
  - Temporizador opcional (minutos configurables); si se agota, el examen se entrega automáticamente con aviso.
  - Pausa/reanudación: el examen en curso se persiste en `localStorage` vía `core/storage.js`, sobreviviendo a un cierre accidental del navegador. Al volver a la sección Examen, se detecta y ofrece continuar o descartar.
  - Navegación libre Anterior/Siguiente dentro del examen (se puede cambiar de respuesta antes de finalizar).
  - Confirmación explícita antes de finalizar (avisando cuántas preguntas quedan sin responder), para evitar entregas accidentales.
- **`ui/render-pregunta.js`** ampliado con el parámetro `permitirExplicacion`: en modo examen, la tarjeta de pregunta oculta el botón y panel de explicación (no tendría sentido revelar la respuesta antes de terminar), sin tocar el comportamiento ya validado del Modo Estudio.
- Interfaz real en `index.html`: pantalla de configuración, panel de progreso con cronómetro y botón de pausa, y pantalla de resultado básico (puntaje, correctas/incorrectas, tiempo empleado) al finalizar.
- Cada intento completo se guarda en `progreso:intentos`, listo para que el módulo de Historial (Fase 8) lo consuma.

## Decisión de alcance

Tal como quedó en el Plan Maestro, la **corrección detallada** (revisión pregunta por pregunta de lo que respondiste mal, con toda la explicación) y el **análisis de fortalezas/debilidades** son responsabilidad de la Fase 7. Esta fase entrega el resultado agregado (puntaje, correctas/incorrectas, tiempo) inmediatamente al finalizar, con un aviso claro de que la revisión completa llega en la siguiente fase — así evitas tener que esperar a que todo el flujo de examen + corrección + análisis esté listo de una sola vez.

## Verificación de coherencia

Además de `node --check` en los 12 archivos JS del proyecto, construí una prueba funcional con navegador simulado (jsdom) que ejecutó un examen real de principio a fin:

1. Al elegir "todo el banco", el examen se configuró con exactamente **100 preguntas** (cobertura completa verificada). ✅
2. Responder una pregunta se registró correctamente ("1 de 100 respondidas"). ✅
3. **El modo examen no reveló la respuesta correcta** al seleccionar una opción (a diferencia del Modo Estudio) — esto confirma que la lógica de `permitirExplicacion` funciona como se diseñó. ✅
4. La navegación "Siguiente" avanzó correctamente dentro del examen. ✅
5. Pausar cambió el estado y el texto del botón correctamente. ✅
6. Finalizar (con confirmación simulada) mostró la pantalla de resultado. ✅
7. El intento completo quedó guardado en `progreso:intentos` con el total correcto (100) y un puntaje calculado. ✅
8. El estado de "examen activo" se limpió correctamente de `localStorage` tras finalizar (para no ofrecer "continuar" un examen que ya terminó). ✅
9. Un segundo examen configurado con 20 preguntas se generó con la cantidad exacta solicitada. ✅

**Las 9 verificaciones pasaron.**

## Nota sobre la propia prueba

Durante la construcción de la prueba encontré un error en mi propio script de prueba (no en el código de la app): el selector inicial capturaba la tarjeta de pregunta de la sección Estudio en vez de la de Examen, porque ambas quedan renderizadas en el DOM simultáneamente aunque una esté oculta. Lo corregí acotando el selector al contenedor correcto antes de dar la prueba por válida — lo documento aquí por transparencia, ya que fue un momento donde pude haber reportado un falso positivo de fallo.

## Pendiente para fases siguientes

- **Fase 7 — Corrección y Análisis inteligente**: revisión detallada pregunta por pregunta de cada intento, detección de temas débiles/fuertes, tipo de error predominante, y plan de estudio personalizado.
- **Fase 8 — Historial**: tablas y gráficas de todos los intentos guardados, comparación entre intentos, curva de progreso.

## Prueba manual sugerida

Abrir `index.html`, ir a "Examen", dejar "Todo el banco" seleccionado, iniciar el examen. Responder algunas preguntas (no debe pintarse verde/roja la opción). Probar pausar y reanudar. Finalizar sin responder todo — debe pedir confirmación avisando cuántas quedaron sin responder. Verificar que aparece el puntaje final.
