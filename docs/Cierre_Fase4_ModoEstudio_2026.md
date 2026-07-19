# Cierre de Fase 4 — Motor del Modo Estudio

**Proyecto:** Guía Interactiva de Recertificación en Medicina Interna
**Autor:** Dr. Luis Croce
**Fecha:** 16 de julio de 2026

## Qué se construyó

- **`ui/render-pregunta.js`**: renderizador puro y reutilizable de la tarjeta de pregunta (recibe datos + estado, devuelve HTML). Se diseñó pensando ya en la Fase 6 (Examen), que reutilizará esta misma función con un modo distinto (`modo: 'examen'`) sin duplicar código.
- **`modules/estudio.js`**: motor completo del Modo Estudio —
  - Filtros por especialidad, tema (dependiente de la especialidad elegida), nivel y tipo.
  - Búsqueda por palabra clave (con debounce de 250ms para no recalcular en cada tecla).
  - Filtros de "solo favoritas", "solo difíciles", "solo para repasar".
  - Navegación Anterior/Siguiente con indicador "Pregunta X de Y", deshabilitando los botones en los extremos.
  - Marcado de ⭐ Favorita, ⚠️ Difícil, 📌 Repasar, persistente vía `core/storage.js`.
  - Mostrar/ocultar explicación mediante botón; seleccionar una opción también revela la explicación de inmediato (colorea la opción correcta en verde y la incorrecta elegida en rojo).
- Interfaz real en `index.html` reemplazando el placeholder de la Fase 2.
- Estilos completos para filtros, tarjeta de pregunta, opciones y panel de explicación.
- El dashboard (Fase 2) ahora se actualiza **en vivo** cuando marcas una pregunta como favorita/difícil/repasar, sin necesidad de recargar la página.

## Verificación de coherencia

Además de `node --check` en los 12 archivos JS del proyecto, se construyó una prueba funcional end-to-end con `jsdom` que carga `index.html` real (con todos sus scripts, tal como lo haría un navegador) y simula interacción real del usuario. Se descartó del entregable final (no se sube `node_modules` ni el script de prueba), pero quedó documentado aquí qué se verificó y con qué resultado:

1. El banco carga con 30/30 preguntas válidas — dashboard muestra "30". ✅
2. Los selectores de filtro se pueblan correctamente (3 especialidades). ✅
3. Se renderiza una tarjeta de pregunta con indicador "Pregunta 1 de 30". ✅
4. Filtrar por especialidad "Endocrinología" reduce correctamente a "Pregunta 1 de 15". ✅
5. El botón "Siguiente" avanza correctamente dentro del subconjunto filtrado. ✅
6. Seleccionar una opción revela automáticamente el panel de explicación. ✅
7. Marcar una pregunta como favorita persiste correctamente en `localStorage`. ✅
8. El dashboard refleja el nuevo conteo de favoritas sin recargar la página. ✅

**Las 8 verificaciones pasaron.**

## Nota técnica sobre la prueba

Durante la prueba, `jsdom` bloqueó `localStorage` por tratar `file://` como "origen opaco" — una particularidad más estricta que la de los navegadores reales de escritorio (Chrome, Firefox, Edge sí permiten `localStorage` en páginas abiertas por `file://`, que es justamente el patrón que ya usas con `GymTracker_Croce.html`). Se resolvió inyectando un shim de `localStorage` en memoria solo para el entorno de prueba; el código de la aplicación en sí no se modificó para esto.

## Pendiente para fases siguientes

- El Modo Examen (Fase 6) reutilizará `render-pregunta.js` pero con lógica de corrección diferida (no revela respuesta correcta hasta terminar), aleatorización y cobertura garantizada.
- El contador "⚠️ Difícil" no tiene todavía su propia stat-card en el dashboard (solo favoritas y repasar) — se puede agregar en la Fase 8 (Historial) si lo prefieres, junto con el resto de las métricas agregadas.

## Prueba manual sugerida

Abrir `index.html`. En Estudio: filtrar por especialidad, verificar que el conteo de temas se actualiza; navegar con Anterior/Siguiente; hacer clic en una opción (debe pintarse verde la correcta); marcar una pregunta como favorita y confirmar que la tarjeta de "⭐ Favoritas" del dashboard sube a 1 sin recargar la página.
