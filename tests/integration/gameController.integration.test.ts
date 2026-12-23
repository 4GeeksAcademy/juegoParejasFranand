// Pruebas de integración del GameController
// Verifica la orquestación completa: datos → dominio → controlador

import { describe, it, expect, beforeEach } from "vitest";
import { GameController } from "../../src/app/gameController";
import { TOTAL_QUESTIONS, DEFAULT_NAME_A, DEFAULT_NAME_B } from "../../src/domain/model";

describe("GameController", () => {
  let controller: GameController;

  beforeEach(() => {
    controller = new GameController();
  });

  // ─── Preparación ──────────────────────────────────────────────────────

  it("Debe estar en idle después de crear la instancia", () => {
    const state = controller.getState();
    expect(state.gameState.phase).toBe("idle");
    expect(state.gameResult).toBeNull();
    expect(state.lastError).toBeNull();
  });

  it("prepare() debe validar el banco sin errores", () => {
    const error = controller.prepare();
    expect(error).toBeNull();
  });

  // ─── Partida completa: flujo feliz ────────────────────────────────────

  it("Debe completar una partida entera sin errores", () => {
    // Preparar
    controller.prepare();

    // Iniciar
    const err1 = controller.startGame("Alice", "Bob");
    expect(err1).toBeNull();
    expect(controller.getState().gameState.phase).toBe("answering_A");
    expect(controller.getActiveParticipantName()).toBe("Alice");

    // A responde 20 preguntas
    for (let i = 0; i < TOTAL_QUESTIONS; i++) {
      const question = controller.getCurrentQuestion();
      expect(question).not.toBeNull();
      expect(question!.index).toBe(i);

      // Seleccionar primera opción
      controller.selectOption(question!.options[0]!.id);

      // Confirmar
      const confirmErr = controller.confirmAnswer();
      expect(confirmErr).toBeNull();
    }

    // Handoff A → B
    expect(controller.getState().gameState.phase).toBe("handoff_to_B");
    const handoffErr1 = controller.handoff();
    expect(handoffErr1).toBeNull();

    // B adivina 20 respuestas de A
    expect(controller.getState().gameState.phase).toBe("guessing_A_by_B");
    expect(controller.getActiveParticipantName()).toBe("Bob");

    for (let i = 0; i < TOTAL_QUESTIONS; i++) {
      const question = controller.getCurrentQuestion();
      expect(question).not.toBeNull();

      controller.makeGuess(question!.options[0]!.id);
      const nextErr = controller.nextAfterGuess();
      expect(nextErr).toBeNull();
    }

    // B responde 20 preguntas
    expect(controller.getState().gameState.phase).toBe("answering_B");
    expect(controller.getActiveParticipantName()).toBe("Bob");

    for (let i = 0; i < TOTAL_QUESTIONS; i++) {
      const question = controller.getCurrentQuestion();
      expect(question).not.toBeNull();

      controller.selectOption(question!.options[0]!.id);
      const confirmErr = controller.confirmAnswer();
      expect(confirmErr).toBeNull();
    }

    // Handoff B → A
    expect(controller.getState().gameState.phase).toBe("handoff_to_A");
    const handoffErr2 = controller.handoff();
    expect(handoffErr2).toBeNull();

    // A adivina 20 respuestas de B
    expect(controller.getState().gameState.phase).toBe("guessing_B_by_A");
    expect(controller.getActiveParticipantName()).toBe("Alice");

    for (let i = 0; i < TOTAL_QUESTIONS; i++) {
      const question = controller.getCurrentQuestion();
      expect(question).not.toBeNull();

      controller.makeGuess(question!.options[0]!.id);
      const nextErr = controller.nextAfterGuess();
      expect(nextErr).toBeNull();
    }

    // Partida terminada
    expect(controller.getState().gameState.phase).toBe("finished");
    expect(controller.getState().gameResult).not.toBeNull();
    expect(controller.getState().gameResult!.totalQuestions).toBe(TOTAL_QUESTIONS);
  });

  // ─── Reinicio ─────────────────────────────────────────────────────────

  it("Debe reiniciar la partida desde finished", () => {
    controller.prepare();
    controller.startGame("A", "B");

    // Completar toda la partida rápido
    completeQuickGame(controller);

    expect(controller.getState().gameState.phase).toBe("finished");

    const restartErr = controller.restart();
    expect(restartErr).toBeNull();
    expect(controller.getState().gameState.phase).toBe("idle");
    expect(controller.getState().gameResult).toBeNull();
  });

  // ─── Manejo de errores ────────────────────────────────────────────────

  it("Debe devolver error al confirmar sin seleccionar opción", () => {
    controller.prepare();
    controller.startGame("A", "B");
    const err = controller.confirmAnswer();
    expect(err).not.toBeNull();
    expect(controller.getLastError()).not.toBeNull();
  });

  it("Debe devolver error al intentar adivinar en fase de respuesta", () => {
    controller.prepare();
    controller.startGame("A", "B");
    const err = controller.makeGuess("q01_a");
    expect(err).not.toBeNull();
  });

  // ─── Consultas de estado ──────────────────────────────────────────────

  it("Debe devolver la pregunta actual correctamente", () => {
    controller.prepare();
    controller.startGame("Alice", "Bob");
    const question = controller.getCurrentQuestion();
    expect(question).not.toBeNull();
    expect(question!.text.length).toBeGreaterThan(0);
    expect(question!.options).toHaveLength(4);
    expect(question!.index).toBe(0);
    expect(question!.total).toBe(TOTAL_QUESTIONS);
    expect(question!.isAnswerPhase).toBe(true);
    expect(question!.isGuessPhase).toBe(false);
  });

  it("Debe devolver null para getCurrentQuestion si no hay metadatos", () => {
    // Sin prepare ni startGame, no hay metadatos
    const question = controller.getCurrentQuestion();
    expect(question).toBeNull();
  });

  it("Debe identificar correctamente la fase activa", () => {
    controller.prepare();
    expect(controller.getIdle()).toBe(true);
    expect(controller.isAnsweringPhase()).toBe(false);
    expect(controller.isFinished()).toBe(false);

    controller.startGame("A", "B");
    expect(controller.getIdle()).toBe(false);
    expect(controller.isAnsweringPhase()).toBe(true);
  });

  it("Debe contar respuestas y adivinanzas correctamente", () => {
    controller.prepare();
    controller.startGame("Alice", "Bob");

    expect(controller.getAnsweredCount()).toBe(0);
    expect(controller.getGuessedCount()).toBe(0);

    const question = controller.getCurrentQuestion();
    controller.selectOption(question!.options[0]!.id);
    controller.confirmAnswer();

    expect(controller.getAnsweredCount()).toBe(1);
  });
});

// ─── Helper ─────────────────────────────────────────────────────────────

/**
 * Completar una partida rápida con todas las opciones en índice 0.
 */
function completeQuickGame(controller: GameController): void {
  // Fase 1: A responde
  for (let i = 0; i < TOTAL_QUESTIONS; i++) {
    const q = controller.getCurrentQuestion();
    controller.selectOption(q!.options[0]!.id);
    controller.confirmAnswer();
  }
  controller.handoff();

  // Fase 2: B adivina
  for (let i = 0; i < TOTAL_QUESTIONS; i++) {
    const q = controller.getCurrentQuestion();
    controller.makeGuess(q!.options[0]!.id);
    controller.nextAfterGuess();
  }

  // Fase 3: B responde
  for (let i = 0; i < TOTAL_QUESTIONS; i++) {
    const q = controller.getCurrentQuestion();
    controller.selectOption(q!.options[0]!.id);
    controller.confirmAnswer();
  }
  controller.handoff();

  // Fase 4: A adivina
  for (let i = 0; i < TOTAL_QUESTIONS; i++) {
    const q = controller.getCurrentQuestion();
    controller.makeGuess(q!.options[0]!.id);
    controller.nextAfterGuess();
  }
}