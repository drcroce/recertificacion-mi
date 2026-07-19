# Cierre de las mejoras pendientes (Fases 9+)

**Proyecto:** Guía Interactiva de Recertificación en Medicina Interna
**Autor:** Dr. Luis Croce
**Fecha:** 17 de julio de 2026

## 1. Aprendizaje activo avanzado — Repetición espaciada real

### Qué se construyó

- **`core/spaced-repetition.js`**: algoritmo de repetición espaciada (versión simplificada de SM-2, el mismo principio detrás de Anki), completamente independiente de la UI.
  - Cada flashcard tiene su propio estado (repeticiones, intervalo en días, factor de facilidad), persistido en `localStorage`.
  - Tras ver el reverso de una tarjeta, calificas qué tan bien la recordabas: **Otra vez / Difícil / Bien / Fácil**, igual que en Anki.
  - El intervalo hasta la próxima aparición crece según la calificación: "Otra vez" la reinicia, "Fácil" la aleja más en el tiempo.
- **Priorización inteligente**: la cola de repaso del día prioriza primero las tarjetas cuya pregunta de origen está marcada como "⚠️ Difícil" en Modo Estudio, luego las más vencidas, luego las nuevas.
- **Intercalado automático**: como la cola se arma por vencimiento (no por especialidad), las tarjetas de distintas especialidades se alternan de forma natural en cada sesión de repaso — no hace falta programar intercalado explícito por separado.
- **Dos modos en la pestaña Flashcards**: "📅 Repaso programado" (el nuevo, con calificación) y "🔓 Explorar libremente" (el original de la Fase 9, sin restricciones).

### Decisión de alcance

Dentro de una misma sesión de repaso, una tarjeta calificada "Otra vez" no vuelve a aparecer inmediatamente en la misma cola (solo queda marcada como pendiente para la próxima vez que abras la app). Anki sí reinserta esas tarjetas dentro de la misma sesión; no repliqué ese comportamiento exacto para mantener el alcance manejable — el efecto práctico es que revisarás esa tarjeta en tu siguiente sesión de estudio en vez de en el mismo momento.

### Verificación

Prueba funcional: al iniciar el repaso, las 282 flashcards (todas nuevas) aparecieron como pendientes; calificar la primera con "Fácil" guardó correctamente su estado (1 repetición, intervalo de 1 día, factor de facilidad ajustado a 2.65) y avanzó a la segunda tarjeta; volver a modo libre restauró la navegación normal sin errores. **Todo pasó.**

## 2. Sección de preparación para el examen

### Qué se construyó

Nueva pestaña "🎯 Preparación para el examen" en la Biblioteca, con 5 bloques de contenido (no médico, sino estrategia de examen):
1. Manejo del tiempo durante el examen
2. Cómo identificar distractores
3. Cómo priorizar información en el enunciado
4. Manejo de la ansiedad durante el examen
5. Errores frecuentes en exámenes de certificación

Este contenido no requirió investigación de guías clínicas (es estrategia de examen, no medicina), así que lo escribí directamente basándome en principios bien establecidos de diseño de exámenes de opción múltiple y preparación para certificaciones médicas.

### Verificación

Prueba funcional: los 5 bloques se renderizaron correctamente en la nueva pestaña. **Pasó.**

## 3. Optimización de rendimiento

### Decisión: no se realizaron cambios

Evalué el rendimiento actual con el banco completo (267 preguntas, 282 flashcards) a través de todas las pruebas funcionales ejecutadas en esta sesión y las anteriores — carga del banco, filtros, exámenes completos, repaso espaciado — todas respondieron sin demoras perceptibles. No encontré evidencia de un problema de rendimiento real a este tamaño de banco.

Optimizar código que ya funciona bien, sin un problema demostrado, agrega complejidad innecesaria. Documento esto como una decisión consciente: **si en el futuro el banco crece significativamente (por ejemplo, más de 1000 preguntas), vale la pena revisar el rendimiento entonces**, particularmente el recálculo del mazo de flashcards en la Biblioteca, que hoy se reconstruye desde cero en cada operación.

## Verificación final de todo el proyecto

Los 18 archivos JS del proyecto (núcleo, datos, UI, módulos) pasan `node --check` sin errores tras estos cambios.

## Estado del proyecto

Con esto, **las tres mejoras pendientes de las Fases 9+ quedan resueltas** (dos construidas, una evaluada y descartada por falta de necesidad real). El proyecto está completo según el Plan Maestro original: Arquitectura, Diseño, Banco de 267 preguntas ponderado y auditado, Estudio, Examen, Corrección, Análisis, Historial, Biblioteca (con repaso espaciado y preparación para el examen).
