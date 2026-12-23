// Pruebas unitarias de validación del dominio
// Cubre: UNIT-001 a UNIT-012, UNIT-055 a UNIT-059, UNIT-061

import { describe, it, expect } from "vitest";
import { validateQuestionBank, validateQuestionMetadata, normalizeName } from "../../src/domain/validation";
import { OPTIONS_PER_QUESTION, MAX_QUESTIONS, MAX_NAME_LENGTH, DEFAULT_NAME_A, DEFAULT_NAME_B } from "../../src/domain/model";
import questions from "../../src/data/questions";

// ─── UNIT-001 a UNIT-012: Validación del banco de preguntas ────────────────

describe("validateQuestionBank", () => {
  it("UNIT-001: Banco válido con 20 preguntas", () => {
    const result = validateQuestionBank(questions);
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  it("UNIT-002: Banco con 19 preguntas", () => {
    const invalid = questions.slice(0, 19);
    const result = validateQuestionBank(invalid);
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes("19"))).toBe(true);
  });

  it("UNIT-003: Banco con 21 preguntas", () => {
    const extra = { ...questions[0]!, id: "extra" };
    const invalid = [...questions, extra];
    const result = validateQuestionBank(invalid);
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes("21"))).toBe(true);
  });

  it("UNIT-004: Pregunta sin identificador", () => {
    const invalid = questions.map((q, i) =>
      i === 0 ? { ...q, id: "" } : q
    );
    const result = validateQuestionBank(invalid);
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes("vací"))).toBe(true);
  });

  it("UNIT-005: Dos preguntas con el mismo identificador", () => {
    const invalid = [
      ...questions.slice(0, 19),
      { ...questions[0]!, options: questions[0]!.options.map((o) => ({ ...o, id: `dup_${o.id}` })) },
    ];
    const result = validateQuestionBank(invalid);
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes("duplicado"))).toBe(true);
  });

  it("UNIT-006: Pregunta sin enunciado", () => {
    const invalid = questions.map((q, i) =>
      i === 0 ? { ...q, text: "" } : q
    );
    const result = validateQuestionBank(invalid);
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes("enunciado"))).toBe(true);
  });

  it("UNIT-007: Pregunta con tres opciones", () => {
    const invalid = questions.map((q, i) =>
      i === 0 ? { ...q, options: q.options.slice(0, 3) } : q
    );
    const result = validateQuestionBank(invalid);
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes("3"))).toBe(true);
  });

  it("UNIT-008: Pregunta con cinco opciones", () => {
    const invalid = questions.map((q, i) =>
      i === 0
        ? { ...q, options: [...q.options, { id: "extra", text: "Extra" }] }
        : q
    );
    const result = validateQuestionBank(invalid);
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes("5"))).toBe(true);
  });

  it("UNIT-009: Opción sin identificador", () => {
    const invalid = questions.map((q) => ({
      ...q,
      options: q.options.map((o, oi) => (oi === 0 ? { ...o, id: "" } : o)),
    }));
    const result = validateQuestionBank(invalid);
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes("vací"))).toBe(true);
  });

  it("UNIT-010: Dos opciones con identificador duplicado en cualquier posición del banco", () => {
    const q1 = questions[0]!;
    const q2 = questions[1]!;
    const invalid = questions.map((q, i) => {
      if (i === 1) {
        return {
          ...q,
          options: q.options.map(() => ({ id: q1.options[0]!.id, text: "Duplicado" })),
        } as typeof q;
      }
      return q;
    });
    const result = validateQuestionBank(invalid);
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes("duplicado"))).toBe(true);
  });

  it("UNIT-011: Opción con texto vacío", () => {
    const invalid = questions.map((q) => ({
      ...q,
      options: q.options.map((o, oi) => (oi === 0 ? { ...o, text: "" } : o)),
    }));
    const result = validateQuestionBank(invalid);
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes("vací"))).toBe(true);
  });

  it("UNIT-012: Dos opciones con texto duplicado dentro de una misma pregunta", () => {
    const invalid = questions.map((q) => ({
      ...q,
      options: q.options.map((o) => ({ ...o, text: q.options[0]!.text })),
    }));
    const result = validateQuestionBank(invalid);
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes("duplicado"))).toBe(true);
  });
});

// ─── UNIT-055 a UNIT-057: Validación de nombres ────────────────────────────

describe("normalizeName", () => {
  it("UNIT-055: Nombre vacío o compuesto únicamente por espacios devuelve valor predeterminado", () => {
    expect(normalizeName("", DEFAULT_NAME_A)).toBe(DEFAULT_NAME_A);
    expect(normalizeName("   ", DEFAULT_NAME_B)).toBe(DEFAULT_NAME_B);
  });

  it("UNIT-056: Nombre de 24 caracteres es aceptado", () => {
    const name24 = "A".repeat(MAX_NAME_LENGTH);
    expect(normalizeName(name24, DEFAULT_NAME_A)).toBe(name24);
  });

  it("UNIT-057: Nombre superior a 24 caracteres es rechazado", () => {
    const name25 = "A".repeat(MAX_NAME_LENGTH + 1);
    expect(normalizeName(name25, DEFAULT_NAME_A)).toBeNull();
  });
});

// ─── UNIT-059: Validación de metadatos ─────────────────────────────────────

describe("validateQuestionMetadata", () => {
  it("UNIT-059: Rechaza metadatos inválidos o incompletos", () => {
    // Metadatos vacíos
    expect(validateQuestionMetadata([]).valid).toBe(false);

    // Metadatos con 19 elementos
    const fullMetadata = questions.map((q) => ({
      id: q.id,
      optionIds: q.options.map((o) => o.id),
    }));
    expect(validateQuestionMetadata(fullMetadata.slice(0, 19)).valid).toBe(false);
    expect(validateQuestionMetadata(fullMetadata).valid).toBe(true);

    // Metadatos con optionIds incorrectos
    const badMetadata = fullMetadata.map((m, i) =>
      i === 0 ? { ...m, optionIds: m.optionIds.slice(0, 3) } : m
    );
    expect(validateQuestionMetadata(badMetadata).valid).toBe(false);
  });
});