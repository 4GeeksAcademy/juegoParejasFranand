// Renderizador principal de la aplicación
// Orquesta qué pantalla mostrar según el estado del juego

import { type GameController } from "../app/gameController";
import { renderStartScreen } from "./screens/startScreen";
import { renderQuestionScreen } from "./screens/questionScreen";
import { renderHandoffScreen } from "./screens/handoffScreen";
import { renderResultsScreen } from "./screens/resultsScreen";

export type RenderFn = (container: HTMLElement) => void;

/**
 * Crea la función de renderizado que conecta el controlador con la UI.
 * Se llama en cada cambio de estado para volcar la pantalla correspondiente.
 */
export function createRenderer(controller: GameController): RenderFn {
  return (container: HTMLElement): void => {
    const state = controller.getState();

    // Limpiar contenedor
    container.innerHTML = "";

    // Seleccionar y renderizar pantalla según la fase
    let screen: HTMLElement;

    switch (state.gameState.phase) {
      case "idle": {
        screen = renderStartScreen({
          defaultNameA: state.gameState.participants.A.name,
          defaultNameB: state.gameState.participants.B.name,
          error: state.lastError,
          onStart: (nameA, nameB) => {
            controller.startGame(nameA, nameB);
            render(container);
          },
        });
        break;
      }

      case "answering_A":
      case "answering_B":
      case "guessing_A_by_B":
      case "guessing_B_by_A": {
        const question = controller.getCurrentQuestion();
        if (!question) {
          screen = document.createElement("p");
          screen.className = "text-red-500 p-8 text-center";
          screen.textContent = "Error: no se pudo cargar la pregunta.";
          break;
        }

        const isGuess = controller.isGuessingPhase();

        screen = renderQuestionScreen({
          questionText: question.text,
          options: question.options,
          selectedOptionId: controller.getPendingOptionId(),
          currentIndex: question.index,
          total: question.total,
          participantName: controller.getActiveParticipantName(),
          canConfirm: controller.getPendingOptionId() !== null,
          isGuess,
          error: state.lastError,
          onSelect: (optionId) => {
            controller.selectOption(optionId);
            render(container);
          },
          onConfirm: () => {
            const pendingId = controller.getPendingOptionId();
            if (!pendingId) return;

            if (isGuess) {
              const guessErr = controller.makeGuess(pendingId);
              if (guessErr) {
                render(container);
                return;
              }
              controller.nextAfterGuess();
            } else {
              controller.confirmAnswer();
            }
            render(container);
          },
          onGoBack: () => {
            controller.goToQuestion(controller.getProgress() - 1);
            render(container);
          },
          onGoForward: () => {
            controller.goToQuestion(controller.getProgress() + 1);
            render(container);
          },
          canGoBack: controller.canGoBack(),
          canGoForward: controller.canGoForward(),
          hasAnswer: controller.hasCurrentQuestionAnswer(),
        });
        break;
      }

      case "handoff_to_B":
      case "handoff_to_A": {
        const fromId = state.gameState.phase === "handoff_to_B" ? "A" : "B";
        const toId = state.gameState.phase === "handoff_to_B" ? "B" : "A";
        const fromName = state.gameState.participants[fromId].name;
        const toName = state.gameState.participants[toId].name;

        screen = renderHandoffScreen({
          fromParticipant: fromName,
          toParticipant: toName,
          phase: state.gameState.phase,
          error: state.lastError,
          onHandoff: () => {
            controller.handoff();
            render(container);
          },
        });
        break;
      }

      case "finished": {
        if (!state.gameResult) {
          screen = document.createElement("p");
          screen.className = "text-red-500 p-8 text-center";
          screen.textContent = "Error: no hay resultado disponible.";
          break;
        }

        screen = renderResultsScreen({
          result: state.gameResult,
          participantA: state.gameState.participants.A.name,
          participantB: state.gameState.participants.B.name,
          error: state.lastError,
          onRestart: () => {
            controller.restart();
            render(container);
          },
        });
        break;
      }

      default: {
        screen = document.createElement("p");
        screen.className = "text-slate-500 p-8 text-center";
        screen.textContent = `Fase desconocida: ${state.gameState.phase}`;
        break;
      }
    }

    container.appendChild(screen);
  };
}

/**
 * Referencia al render para re-llamadas desde callbacks.
 */
let render: RenderFn = () => {};

/**
 * Inicializa la aplicación conectando controlador y UI.
 */
export function initApp(container: HTMLElement, controller: GameController): void {
  render = createRenderer(controller);
  render(container);
}