// Componente de botón de opción
// Renderiza una opción seleccionable dentro de una pregunta

import { type Option } from "../../domain/model";

interface OptionButtonProps {
  readonly option: Option;
  readonly isSelected: boolean;
  readonly disabled: boolean;
  readonly onSelect: (optionId: string) => void;
}

export function renderOptionButton({ option, isSelected, disabled, onSelect }: OptionButtonProps): HTMLElement {
  const button = document.createElement("button");
  button.className = [
    "w-full text-left p-4 rounded-xl border-2 transition-all duration-150",
    "focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2",
    isSelected
      ? "border-emerald-500 bg-emerald-50 text-emerald-900 font-medium"
      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50",
    disabled && !isSelected ? "opacity-50 cursor-not-allowed" : "",
    disabled && isSelected ? "cursor-default" : "cursor-pointer",
  ]
    .filter(Boolean)
    .join(" ");

  if (!disabled || isSelected) {
    button.addEventListener("click", () => {
      onSelect(option.id);
    });
  }

  button.setAttribute("type", "button");
  button.setAttribute("aria-pressed", String(isSelected));
  button.setAttribute("data-option-id", option.id);

  button.textContent = option.text;

  return button;
}