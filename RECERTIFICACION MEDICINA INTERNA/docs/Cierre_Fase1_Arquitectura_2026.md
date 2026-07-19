# Cierre de Fase 1 — Arquitectura y estructura del proyecto

**Proyecto:** Guía Interactiva de Recertificación en Medicina Interna
**Fecha:** 16 de julio de 2026

## Qué se construyó

- Estructura de carpetas completa según el Plan Maestro (`css/`, `js/core/`, `js/data/questions/`, `js/modules/`, `js/ui/`, `data/`, `docs/`).
- `core/storage.js`: capa única de persistencia sobre `localStorage`, con namespacing (`medint:`), y export/import de backup en JSON — resuelve el punto de escalabilidad entre equipos que acordamos.
- `data/schema.js`: catálogos controlados (especialidades, niveles, tipos) y `validateQuestion()` / `validateQuestionBank()`, que exigen todos los campos obligatorios definidos en el prompt original (incluyendo justificación de cada distractor y referencias con guía+año+organización).
- `data/bank-loader.js`: mecanismo de auto-registro para que agregar preguntas nuevas sea agregar un archivo `.js`, sin tocar lógica existente.
- `core/state.js`: estado en memoria con patrón publish/subscribe.
- `core/router.js`: navegación por hash entre las 4 secciones (Estudio/Examen/Historial/Biblioteca).
- `ui/theme-toggle.js` + variables de tema claro/oscuro en `css/base.css`.
- `ui/app-init.js`: orquestador de arranque.
- `index.html`: shell completo, layout responsive de sidebar + contenido.

## Decisión técnica documentada

Se usa `<script>` tradicional (no `type="module"`) y los datos de preguntas se cargan como archivos `.js` autorregistrados, **no** como `.json` vía `fetch()`. Motivo: el archivo debe abrirse con doble clic desde el explorador de archivos (protocolo `file://`), y tanto los módulos ES6 como `fetch()` a recursos locales están bloqueados por CORS en ese protocolo en la mayoría de navegadores. Esta decisión condiciona la forma de todos los archivos de `js/data/questions/*.js` en fases posteriores: cada uno debe terminar con una llamada a `MedIntBankLoader.registrarLote(...)`.

## Verificación de coherencia

- Todos los `<script src="...">` activos en `index.html` apuntan a archivos que existen.
- Los 7 archivos JS pasan `node --check` (sintaxis válida).
- El orden de carga en `index.html` respeta las dependencias definidas en el Plan Maestro (núcleo → datos → módulos UI → arranque).

## Pendiente para fases siguientes (no es un defecto de esta fase)

- `js/modules/estudio.js`, `examen.js`, `correccion.js`, `analisis.js`, `historial.js`, `biblioteca.js` — no existen aún (Fases 4, 6, 7, 8, 9).
- No hay preguntas cargadas todavía (Fase 3).
- El botón de exportar/importar backup (`MedIntStorage.downloadBackup/importBackup`) ya existe en la capa de datos pero aún no tiene botón visible en la UI — se conecta en la Fase 2 (diseño) o en la Fase 8 (Historial), donde tiene más sentido de cara al usuario.

## Prueba manual sugerida

Abrir `index.html` con doble clic en cualquier navegador moderno. Se debe ver: header con botón de tema, sidebar con 4 secciones navegables, sección "Estudio" activa por defecto mostrando "Banco de preguntas vacío por ahora — se carga en la Fase 3." El botón de modo oscuro debe alternar el tema y mantenerlo al recargar la página.
