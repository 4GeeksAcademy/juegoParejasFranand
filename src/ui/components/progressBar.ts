// Componente de barra de progreso
// Muestra el avance de la partida: pregunta actual / total

import { TOTAL_QUESTIONS } from "../../domain/model";

interface ProgressBarProps {
  readonly current: number;
  readonly total?: number;
}

export function renderProgressBar({ current, total = TOTAL_QUESTIONS }: ProgressBarProps): HTMLElement {
  const container = document.createElement("div");
  container.className = "w-full mb-6";

  const label = document.createElement("p");
  label.className = "text-sm text-slate-500 mb-1 text-center";
  label.textContent = `Pregunta ${Math.min(current + 1, total)} de ${total}`;

  const barWrapper = document.createElement("div");
  barWrapper.className = "w-full bg-slate-200 rounded-full h-2 overflow-hidden";

  const bar = document.createElement("div");
  bar.className = "bg-emerald-500 h-full rounded-full transition-all duration-300";
  bar.style.width = `${((current) / total) * 100}%`;
  bar.setAttribute("role", "progressbar");
  bar.setAttribute("aria-valuenow", String(current));
  bar.setAttribute("aria-valuemin", "0");
  bar.setAttribute("aria-valuemax", String(total));

  barWrapper.appendChild(bar);
  container.appendChild(label);
  container.appendChild(barWrapper);

  return container;
}