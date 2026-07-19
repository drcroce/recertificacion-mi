# Cierre de Fase 3 — Modelo de datos + primer lote de preguntas

**Proyecto:** Guía Interactiva de Recertificación en Medicina Interna
**Autor:** Dr. Luis Croce
**Fecha:** 16 de julio de 2026

## Qué se construyó

- **30 preguntas** completas y validadas: 15 de Cardiología (`js/data/questions/cardiologia.js`) + 15 de Endocrinología (`js/data/questions/endocrinologia.js`).
- Cada pregunta cumple el schema completo definido en la Fase 1: caso clínico realista, 5 opciones, respuesta correcta, explicación extensa, justificación individual de cada distractor, pearls clínicos, y referencia con guía + año + organización.
- Ambos archivos activados en `index.html` dentro de la cadena de carga.
- Mensaje de estado en Modo Estudio actualizado para reflejar que el banco ya está cargado.

## Investigación aplicada (según tu pedido explícito)

Antes de escribir las preguntas, verifiqué las guías internacionales vigentes al momento de redactar este lote, priorizando los temas de mayor peso en los blueprints de exámenes de recertificación de referencia mundial (ABIM Internal Medicine, MRCP UK, boards ESC/ACC):

- **Cardiología:** ESC 2023 (síndromes coronarios agudos, unificando STEMI/NSTE-ACS en una sola guía), ESC 2024 (fibrilación auricular, marco AF-CARE, score CHA2DS2-VA), ESC 2023 focused update de insuficiencia cardiaca (terapia cuádruple en HFrEF, iSGLT2 en HFmrEF/HFpEF con evidencia de DELIVER/EMPEROR-Preserved), ACC/AHA 2017 (hipertensión), ESC/EAS 2019 (dislipidemia), ESC 2018 (síncope), ESC 2015 (pericarditis), ESC/EACTS 2021 (valvulopatías), ESC 2019 (tromboembolismo pulmonar), KDIGO 2024 (hiperkalemia en ERC).
- **Endocrinología:** ADA Standards of Care in Diabetes 2026 (confirmé que es la edición vigente, incluye por primera vez soporte a terapias GLP-1/cirugía metabólica para obesidad en diabetes tipo 1), ATA 2015 (nódulo tiroideo), ATA/AACE 2016 (hipertiroidismo), ATA 2014 (hipotiroidismo), Endocrine Society 2016 (insuficiencia suprarrenal), Endocrine Society 2021 (Cushing), Fourth International Workshop 2022 (hiperparatiroidismo primario), Endocrine Society 2020 (osteoporosis), ESE 2016 (incidentaloma suprarrenal), guía europea 2014 (hiponatremia/SIADH).

Los temas priorizados (SCA, FA, insuficiencia cardiaca, diabetes con sus urgencias, patología tiroidea, patología suprarrenal) son consistentemente los de mayor representación en los exámenes de recertificación de Medicina Interna a nivel internacional — no son una selección arbitraria.

## Verificación de coherencia

- **Validación automática completa**: cargué el schema + loader + los dos archivos de preguntas en un sandbox de Node (simulando exactamente la lógica que corre en el navegador) y ejecuté `validateQuestionBank()` sobre las 30 preguntas.
- **Resultado: 30/30 preguntas válidas, 0 inválidas, sin IDs duplicados.**
- Los 10 archivos JS del proyecto (núcleo + datos + preguntas + UI) pasan `node --check`.

## Decisión técnica

Clasifiqué la hiponatremia/SIADH (ENDO-0015) dentro de Endocrinología en lugar de "Trastornos hidroelectrolíticos" porque el mecanismo del caso (SIADH paraneoplásico) es fundamentalmente endocrino y es como se agrupa en la mayoría de los blueprints de examen que revisé; el catálogo de especialidades ya incluye "Trastornos hidroelectrolíticos" como categoría separada para casos donde el mecanismo primario no sea hormonal (por ejemplo, hiperkalemia por falla renal).

## Pendiente para fases siguientes

- El Modo Estudio (Fase 4) es lo que permitirá navegar, filtrar y marcar estas 30 preguntas — hoy están cargadas en memoria pero no hay UI para interactuar con ellas todavía, más allá del contador en el dashboard.
- Quedan 22 especialidades del catálogo sin preguntas — se completan en la Fase 5, ampliando el banco hasta 100 preguntas con la misma metodología de verificación de guías vigentes.

## Prueba manual sugerida

Abrir `index.html`. En el dashboard de Estudio, la tarjeta "Preguntas en el banco" debe mostrar **30**. En la consola del navegador (F12) debe verse el mensaje `[MedInt Recert] Banco cargado: 30/30 preguntas válidas.`
