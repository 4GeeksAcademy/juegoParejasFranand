// Validaciones del dominio de Couple Quiz
// Contiene funciones de validación para el banco de preguntas,
// metadatos y nombres de participantes.

import {
  type Question,
  type QuestionMetadata,
  type ValidationResult,
  OPTIONS_PER_QUESTION,
  MAX_QUESTIONS,
  MAX_NAME_LENGTH,
} from "./model";

// ─── Validación del banco completo ──────────────────────────────────────────

/**
 * Valida que el banco de preguntas cumpla todos los requisitos:
 * - Exactamente 20 preguntas
 * - Identificadores de preguntas únicos y no vacíos
 * - Exactamente 4 opciones por pregunta
 * - Identificadores de opciones únicos globalmente y no vacíos
 * - Enunciados no vacíos
 * - Textos de opciones no vacíos
 * - Textos de opciones no duplicados dentro de una misma pregunta
 */
export function validateQuestionBank(questions: readonly Question[]): ValidationResult {
  const errors: string[] = [];

  // Cantidad de preguntas
  if (questions.length !== MAX_QUESTIONS) {
    errors.push(
      `El banco debe contener exactamente ${MAX_QUESTIONS} preguntas (tiene ${questions.length}).`
    );
  }

  const questionIds = new Set<string>();
  const globalOptionIds = new Set<string>();

  for (const question of questions) {
    // Identificador de pregunta no vacío
    if (question.id.trim() === "") {
      errors.push("Se ha encontrado una pregunta con identificador vacío.");
    }

    // Identificador de pregunta duplicado
    if (questionIds.has(question.id)) {
      errors.push(`Identificador de pregunta duplicado: "${question.id}".`);
    }
    questionIds.add(question.id);

    // Enunciado no vacío
    if (question.text.trim() === "") {
      errors.push(`La pregunta "${question.id}" tiene el enunciado vacío.`);
    }

    // Cantidad de opciones
    if (question.options.length !== OPTIONS_PER_QUESTION) {
      errors.push(
        `La pregunta "${question.id}" debe tener exactamente ${OPTIONS_PER_QUESTION} opciones (tiene ${question.options.length}).`
      );
    }

    const optionTextsInQuestion = new Set<string>();

    for (const option of question.options) {
      // Identificador de opción no vacío
      if (option.id.trim() === "") {
        errors.push(`Opción con identificador vacío en la pregunta "${question.id}".`);
      }

      // Identificador de opción único globalmente
      if (globalOptionIds.has(option.id)) {
        errors.push(`Identificador de opción duplicado: "${option.id}".`);
      }
      globalOptionIds.add(option.id);

      // Texto de opción no vacío
      if (option.text.trim() === "") {
        errors.push(`La opción "${option.id}" tiene el texto vacío.`);
      }

      // Texto de opción no duplicado dentro de la misma pregunta
      if (optionTextsInQuestion.has(option.text.trim())) {
        errors.push(
          `Texto de opción duplicado en la pregunta "${question.id}": "${option.text}".`
        );
      }
      optionTextsInQuestion.add(option.text.trim());
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

// ─── Validación de metadatos ────────────────────────────────────────────────

/**
 * Valida que los metadatos de preguntas sean correctos para iniciar una partida:
 * - Número correcto de preguntas
 * - Identificadores de preguntas únicos
 * - Número correcto de opciones por pregunta
 * - Identificadores de opciones únicos globalmente
 * - Sin identificadores vacíos
 */
export function validateQuestionMetadata(
  metadata: readonly QuestionMetadata[]
): ValidationResult {
  const errors: string[] = [];

  if (metadata.length !== MAX_QUESTIONS) {
    errors.push(
      `Se requieren exactamente ${MAX_QUESTIONS} metadatos de preguntas (se recibieron ${metadata.length}).`
    );
  }

  const questionIds = new Set<string>();
  const globalOptionIds = new Set<string>();

  for (const meta of metadata) {
    if (meta.id.trim() === "") {
      errors.push("Se ha encontrado un metadato con identificador de pregunta vacío.");
    }

    if (questionIds.has(meta.id)) {
      errors.push(`Metadato con identificador de pregunta duplicado: "${meta.id}".`);
    }
    questionIds.add(meta.id);

    if (meta.optionIds.length !== OPTIONS_PER_QUESTION) {
      errors.push(
        `La pregunta "${meta.id}" debe tener exactamente ${OPTIONS_PER_QUESTION} optionIds (tiene ${meta.optionIds.length}).`
      );
    }

    for (const optionId of meta.optionIds) {
      if (optionId.trim() === "") {
        errors.push(`Identificador de opción vacío en metadato de "${meta.id}".`);
      }

      if (globalOptionIds.has(optionId)) {
        errors.push(
          `Identificador de opción duplicado en metadatos: "${optionId}".`
        );
      }
      globalOptionIds.add(optionId);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

// ─── Validación de nombre de participante ───────────────────────────────────

/**
 * Normaliza un nombre de participante y valida su longitud.
 * Retorna el nombre normalizado o el nombre predeterminado si está vacío.
 * Retorna null si el nombre excede la longitud máxima.
 */
export function normalizeName(name: string, defaultValue: string): string | null {
  const trimmed = name.trim();

  if (trimmed === "") {
    return defaultValue;
  }

  if (trimmed.length > MAX_NAME_LENGTH) {
    return null;
  }

  return trimmed;
}

// ─── Validación de opción en pregunta ───────────────────────────────────────

/**
 * Comprueba si un optionId pertenece a la pregunta actual según sus metadatos.
 */
export function isOptionInQuestion(
  metadata: QuestionMetadata,
  optionId: string
): boolean {
  return metadata.optionIds.includes(optionId);
}

// ─── Validación de opción inexistente en el banco ───────────────────────────

/**
 * Comprueba si un optionId existe en algún metadato del banco.
 */
export function isValidOptionId(
  metadata: readonly QuestionMetadata[],
  optionId: string
): boolean {
  return metadata.some((meta) => meta.optionIds.includes(optionId));
}