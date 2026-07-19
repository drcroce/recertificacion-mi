# Cierre de Fase 5 (sub-lote 1) — Nefrología + Neumología, y botón de pantalla completa

**Proyecto:** Guía Interactiva de Recertificación en Medicina Interna
**Autor:** Dr. Luis Croce
**Fecha:** 16 de julio de 2026

## Qué se construyó

### Botón de pantalla completa
- `ui/fullscreen-toggle.js`: usa la Fullscreen API estándar del navegador. El texto del botón se actualiza automáticamente según el estado real (incluyendo si el usuario sale con la tecla Esc, sin pasar por el botón). Si el navegador no soporta la API, el botón se oculta en vez de quedar visible sin efecto.
- Ubicado junto al botón de modo oscuro en el header.

### Banco de preguntas — Nefrología (8) + Neumología (7) = 15 preguntas nuevas
Banco total ahora: **45 preguntas** (Cardiología 15 + Endocrinología 15 + Nefrología 8 + Neumología 7).

## Decisión técnica: por qué no completé las 100 preguntas en esta respuesta

Quedan 18 especialidades del catálogo sin preguntas propias. Meter las ~55 preguntas restantes en una sola respuesta habría repetido exactamente el error que identificaste al inicio del proyecto con el documento de metodología: degradación de calidad por intentar generar demasiado contenido de una vez. Seguí subdividiendo la Fase 5 en sub-lotes por especialidad, priorizando siempre investigar la guía vigente antes de escribir cada pregunta.

## Investigación aplicada en este sub-lote

- **Nefrología:** confirmé que la guía KDIGO de lesión renal aguda (AKI) sigue siendo la de 2012 — la actualización 2026 (AKI/AKD) estaba en fase de borrador de revisión pública al momento de escribir esto, así que no la usé como referencia todavía. KDIGO 2024 (ERC, clasificación CGA y manejo con iSGLT2/finerenona), guía europea 2014 de hiponatremia, guía EAU 2024 de urolitiasis.
- **Neumología:** confirmé que GOLD 2026 cambió su sistema de clasificación de ABCD a **ABE** (con el grupo E definido por historia de exacerbaciones, no combinado con carga sintomática) — esto es un cambio real reciente que no daba por sentado de mi entrenamiento. GINA 2026 (estrategia de alivio con ICS-formoterol en vez de SABA solo). ATS/IDSA 2019 (neumonía, sigue vigente). Fleischner Society 2017 (nódulo pulmonar, sin actualización posterior identificada).

## Verificación de coherencia

- Los 4 archivos de preguntas pasan `node --check`.
- Validación programática del banco combinado (Cardiología + Endocrinología + Nefrología + Neumología): **45/45 preguntas válidas, 0 inválidas, sin IDs duplicados.**
- El resto del proyecto (núcleo, UI, módulo de Estudio) sigue pasando `node --check` sin regresiones.

## Corrección durante la escritura

Detecté y corregí antes de entregar: en NEFR-0003, la opción de respuesta correcta tenía inicialmente un error de categoría de albuminuria (decía A3 cuando el valor de 250 mg/g corresponde a A2); se corrigió el texto de la opción para que coincida con la explicación y el cálculo real.

## Pendiente

- 18 especialidades sin preguntas: Gastroenterología, Hepatología, Reumatología, Infectología, Hematología, Oncología, Neurología, Medicina crítica, Urgencias, Geriatría, Medicina preventiva, Farmacología clínica, Enfermedades metabólicas, Enfermedades autoinmunes, Trastornos hidroelectrolíticos (como categoría separada de mecanismo no hormonal), Ácido-base (como categoría separada), Ética médica, Seguridad del paciente.
- Continuaré con los siguientes sub-lotes cuando lo indiques.

## Prueba manual sugerida

Abrir `index.html`. Debe verse el botón "⛶ Pantalla completa" junto al de modo oscuro; al hacer clic, la app debe ocupar toda la pantalla y el texto del botón cambiar a "Salir de pantalla completa" (y volver a cambiar si sales con Esc). En el dashboard de Estudio, "Preguntas en el banco" debe mostrar **45**, y el filtro de especialidad debe incluir ahora Nefrología y Neumología.
