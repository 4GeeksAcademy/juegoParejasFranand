// Pantalla de pregunta
// Muestra la pregunta actual con opciones y botón de acción
// Se usa tanto para responder como para adivinar

import { type Option } from "../../domain/model";
import { renderQuestionCard } from "../components/questionCard";

interface QuestionScreenProps {
  readonly questionText: string;
  readonly options: readonly Option[];
  readonly selectedOptionId: string | null;
  readonly currentIndex: number;
  readonly total: number;
  readonly participantName: string;
  readonly canConfirm: boolean;
  readonly isGuess: boolean;
  readonly error: string | null;
  readonly onSelect: (optionId: string) => void;
  readonly onConfirm: () => void;
}

export function renderQuestionScreen(props: QuestionScreenProps): HTMLElement {
  const screen = document.createElement("div");
  screen.className = "flex flex-col items-center min-h-dvh py-8";

  // Encabezado con nombre del participante activo
  const header = document.createElement("div");
  header.className = "w-full max-w-lg mx-auto px-4 mb-2";

  const badge = document.createElement("span");
  badge.className = [
    "inline-block px-3 py-1 rounded-full text-sm font-medium",
    props.isGuess
      ? "bg-amber-100 text-amber-800"
      : "bg-emerald-100 text-emerald-800",
  ].join(" ");
  badge.textContent = props.isGuess
    ? `${props.participantName} adivina`
    : `Turno de ${props.participantName}`;
  header.appendChild(badge);

  if (props.isGuess) {
    const hint = document.createElement("p");
    hint.className = "text-sm text-slate-500 mt-1";
    hint.textContent = "Adivina qué respondió tu pareja";
    header.appendChild(hint);
  }

  screen.appendChild(header);

  // Tarjeta de pregunta
  const card = renderQuestionCard({
    questionText: props.questionText,
    options: props.options,
    selectedOptionId: props.selectedOptionId,
    disabled: false,
    currentIndex: props.currentIndex,
    total: props.total,
    onSelect: props.onSelect,
  });
  screen.appendChild(card);

  // Botón de confirmación
  const confirmBtn = document.createElement("button");
  confirmBtn.className = [
    "w-full max-w-lg mx-auto mt-6 px-4",
    "py-3 rounded-xl text-white font-semibold text-lg",
    "transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2",
    props.canConfirm
      ? "bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 cursor-pointer"
      : "bg-slate-300 cursor-not-allowed",
  ].join(" ");
  confirmBtn.textContent = props.isGuess ? "Confirmar adivinanza" : "Confirmar respuesta";
  confirmBtn.disabled = !props.canConfirm;

  confirmBtn.addEventListener("click", () => {
    if (props.canConfirm) {
      props.onConfirm();
    }
  });

  screen.appendChild(confirmBtn);

  // Error
  if (props.error) {
    const errorEl = document.createElement("p");
    errorEl.className = "text-red-500 text-sm text-center mt-4 max-w-lg mx-auto px-4";
    errorEl.setAttribute("role", "alert");
    errorEl.textContent = props.error;
    screen.appendChild(errorEl);
  }

  return screen;
}