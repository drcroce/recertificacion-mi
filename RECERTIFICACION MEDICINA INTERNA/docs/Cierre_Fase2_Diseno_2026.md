# Cierre de Fase 2 — Diseño de interfaz

**Proyecto:** Guía Interactiva de Recertificación en Medicina Interna
**Fecha:** 16 de julio de 2026

## Qué se construyó

- **Sistema tipográfico**: par serif clínico (`Iowan Old Style`/`Palatino`) para títulos + sans-serif neutro para cuerpo, usando pilas de fuentes del sistema (sin dependencia de internet, coherente con que la app debe abrir por `file://` sin conexión).
- **Escala de espaciado** (`--espacio-xs` a `--espacio-xl`) para mantener ritmo vertical consistente en los módulos que faltan por construir.
- **Elemento de firma visual**: una traza de ECG en el header, animada una sola vez al cargar (respeta `prefers-reduced-motion`), como referencia directa al mundo clínico en lugar de un ícono genérico.
- **Componentes nuevos**: `.btn` (primario/secundario), `.panel-resumen` + `.stat-card` (dashboard de progreso), estilos de sidebar para el bloque de backup.
- **Dashboard en Modo Estudio**: 4 stat-cards (preguntas en el banco, favoritas, para repasar, exámenes realizados) alimentadas con datos reales de `storage.js`/`bank-loader.js`, no maquetadas con números falsos — hoy muestran ceros reales porque los módulos que los generan aún no existen.
- **Controles de backup visibles**: exportar/importar progreso ahora tienen botones funcionales en la sidebar, conectados a `MedIntStorage.downloadBackup()` / `.importBackup()` (construidos en Fase 1, sin UI hasta ahora).

## Decisiones de diseño (sin consultarte, según pediste)

- Elegí **no** usar tipografías web externas (Google Fonts, etc.) pese a que suelen verse mejor, porque romperían el requisito de funcionamiento 100% offline sin servidor. Se prioriza confiabilidad sobre pulido tipográfico marginal.
- El acento ECG es deliberadamente sutil (se traza una vez, no hace loop) para no volverse molesto durante sesiones de estudio largas.
- Adelanté los controles de backup a esta fase (en vez de esperar a la Fase 8) porque tu caso de uso — estudiar desde distintos equipos — se beneficia de tenerlos disponibles cuanto antes, aunque hoy exporten poco contenido.

## Verificación de coherencia

- Los 8 archivos JS pasan `node --check`.
- Todos los `<script>` activos en `index.html` apuntan a archivos existentes.
- El dashboard lee de `MedIntStorage` real (no hardcodeado), así que cuando lleguen favoritos/repaso/historial en fases futuras, las stat-cards mostrarán datos correctos sin tocar este código.

## Pendiente para fases siguientes

- Sin cambios respecto al cierre de Fase 1: módulos funcionales de Estudio/Examen/Corrección/Análisis/Historial/Biblioteca siguen pendientes.

## Prueba manual sugerida

Abrir `index.html`. Verificar: traza de ECG animándose una vez junto al título, 4 stat-cards en Estudio mostrando "0", botón "Exportar progreso" descarga un `.json`, botón "Importar progreso" acepta ese mismo archivo y recarga la página mostrando un mensaje de confirmación en verde.
