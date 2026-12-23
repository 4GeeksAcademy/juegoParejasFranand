// Componente de tarjeta de pregunta
// Renderiza el enunciado de la pregunta y sus opciones

import { type Option } from "../../domain/model";
import { renderOptionButton } from "./optionButton";
import { renderProgressBar } from "./progressBar";

interface QuestionCardProps {
  readonly questionText: string;
  readonly options: readonly Option[];
  readonly selectedOptionId: string | null;
  readonly disabled: boolean;
  readonly currentIndex: number;
  readonly total: number;
  readonly onSelect: (optionId: string) => void;
}

export function renderQuestionCard(props: QuestionCardProps): HTMLElement {
  const card = document.createElement("div");
  card.className = "w-full max-w-lg mx-auto px-4";

  // Barra de progreso
  card.appendChild(
    renderProgressBar({ current: props.currentIndex, total: props.total })
  );

  // Enunciado
  const questionEl = document.createElement("h2");
  questionEl.className = "text-lg font-semibold text-slate-800 mb-6 leading-relaxed";
  questionEl.textContent = props.questionText;
  card.appendChild(questionEl);

  // Opciones
  const optionsList = document.createElement("div");
  optionsList.className = "flex flex-col gap-3";
  optionsList.setAttribute("role", "radiogroup");
  optionsList.setAttribute("aria-label", "Opciones de respuesta");

  for (const option of props.options) {
    const isSelected = props.selectedOptionId === option.id;
    const btn = renderOptionButton({
      option,
      isSelected,
      disabled: props.disabled && !isSelected,
      onSelect: props.onSelect,
    });
    optionsList.appendChild(btn);
  }

  card.appendChild(optionsList);

  return card;
}