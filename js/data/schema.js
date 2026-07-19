/**
 * data/schema.js
 * ------------------------------------------------------------------
 * Define la estructura obligatoria de una pregunta y los catálogos
 * controlados (especialidades, niveles, tipos). Todo archivo de
 * banco de preguntas (js/data/questions/*.js) debe producir objetos
 * que cumplan este schema. `validateQuestion()` se usa al cargar el
 * banco completo (bank-loader.js) para detectar errores temprano,
 * en vez de que fallen silenciosamente en medio de un examen.
 * ------------------------------------------------------------------
 */

// Catálogo cerrado de especialidades. Agregar una especialidad nueva
// implica: 1) agregarla aquí, 2) crear su archivo en js/data/questions/.
const ESPECIALIDADES = [
  "Cardiología",
  "Neumología",
  "Endocrinología",
  "Nefrología",
  "Gastroenterología",
  "Hepatología",
  "Reumatología",
  "Infectología",
  "Hematología",
  "Oncología",
  "Neurología",
  "Medicina crítica",
  "Urgencias",
  "Geriatría",
  "Medicina preventiva",
  "Farmacología clínica",
  "Enfermedades metabólicas",
  "Enfermedades autoinmunes",
  "Trastornos hidroelectrolíticos",
  "Ácido-base",
  "Ética médica",
  "Seguridad del paciente",
];

const NIVELES = ["Básico", "Intermedio", "Avanzado"];

const TIPOS = [
  "Diagnóstico",
  "Tratamiento",
  "Pronóstico",
  "Farmacología",
  "Urgencias",
  "Interpretación",
  "Caso clínico",
  "Prevención",
];

const OPCIONES_VALIDAS = ["A", "B", "C", "D", "E"];

/**
 * Valida un objeto de pregunta contra el schema. Devuelve
 * { valid: boolean, errors: string[] } en vez de lanzar excepción,
 * para que el loader pueda reportar TODOS los problemas de un lote
 * de una vez, en lugar de detenerse en el primero.
 */
function validateQuestion(q) {
  const errors = [];

  if (!q || typeof q !== "object") {
    return { valid: false, errors: ["La pregunta no es un objeto."] };
  }

  if (!q.id || typeof q.id !== "string") {
    errors.push("Falta 'id' (string único, ej. 'CARD-0001').");
  }

  if (!ESPECIALIDADES.includes(q.especialidad)) {
    errors.push(
      `'especialidad' inválida: "${q.especialidad}". Debe ser una del catálogo controlado.`
    );
  }

  if (!q.tema || typeof q.tema !== "string") {
    errors.push("Falta 'tema' (tema específico dentro de la especialidad).");
  }

  if (!NIVELES.includes(q.nivel)) {
    errors.push(`'nivel' inválido: "${q.nivel}". Debe ser Básico/Intermedio/Avanzado.`);
  }

  if (!TIPOS.includes(q.tipo)) {
    errors.push(`'tipo' inválido: "${q.tipo}".`);
  }

  if (!q.enunciado || typeof q.enunciado !== "string" || q.enunciado.length < 20) {
    errors.push("'enunciado' ausente o demasiado corto.");
  }

  if (!q.opciones || typeof q.opciones !== "object") {
    errors.push("Falta 'opciones' (objeto con claves A-E).");
  } else {
    OPCIONES_VALIDAS.forEach((letra) => {
      if (!q.opciones[letra] || typeof q.opciones[letra] !== "string") {
        errors.push(`Falta el texto de la opción ${letra}.`);
      }
    });
  }

  if (!OPCIONES_VALIDAS.includes(q.respuestaCorrecta)) {
    errors.push(
      `'respuestaCorrecta' inválida: "${q.respuestaCorrecta}". Debe ser A-E.`
    );
  }

  if (!q.explicacion || typeof q.explicacion !== "string" || q.explicacion.length < 50) {
    errors.push("'explicacion' ausente o demasiado breve para el nivel exigido.");
  }

  if (!q.justificacionDistractores || typeof q.justificacionDistractores !== "object") {
    errors.push("Falta 'justificacionDistractores' (objeto con una entrada por cada opción incorrecta).");
  } else {
    OPCIONES_VALIDAS.forEach((letra) => {
      if (letra === q.respuestaCorrecta) return; // la correcta no necesita "por qué está mal"
      if (
        !q.justificacionDistractores[letra] ||
        typeof q.justificacionDistractores[letra] !== "string"
      ) {
        errors.push(`Falta la justificación del distractor ${letra}.`);
      }
    });
  }

  if (!Array.isArray(q.pearls) || q.pearls.length === 0) {
    errors.push("Falta 'pearls' (array de al menos 1 perla clínica).");
  }

  if (!Array.isArray(q.referencias) || q.referencias.length === 0) {
    errors.push("Falta 'referencias' (array de al menos 1 referencia).");
  } else {
    q.referencias.forEach((ref, i) => {
      if (!ref.guia || !ref.anio || !ref.organizacion) {
        errors.push(
          `Referencia #${i + 1} incompleta (requiere guia, anio, organizacion).`
        );
      }
    });
  }

  return { valid: errors.length === 0, errors };
}

/**
 * Valida un array completo de preguntas (un lote/especialidad).
 * Devuelve un resumen apto para mostrar en consola durante el
 * desarrollo o en un panel de auditoría interno más adelante.
 */
function validateQuestionBank(questions) {
  const resultado = {
    total: questions.length,
    validas: 0,
    invalidas: 0,
    detalles: [],
  };

  const idsVistos = new Set();

  questions.forEach((q) => {
    const { valid, errors } = validateQuestion(q);

    if (q && q.id) {
      if (idsVistos.has(q.id)) {
        errors.push(`ID duplicado dentro del banco: "${q.id}".`);
      }
      idsVistos.add(q.id);
    }

    if (valid && errors.length === 0) {
      resultado.validas++;
    } else {
      resultado.invalidas++;
      resultado.detalles.push({ id: q && q.id, errors });
    }
  });

  return resultado;
}
