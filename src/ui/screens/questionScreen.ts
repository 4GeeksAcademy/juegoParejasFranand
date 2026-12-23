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
  readonly onGoBack?: () => void;
  readonly onGoForward?: () => void;
  readonly canGoBack?: boolean;
  readonly canGoForward?: boolean;
  readonly hasAnswer?: boolean;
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

  // ── Botones de navegación entre preguntas ──────────────────────────────
  const navContainer = document.createElement("div");
  navContainer.className = "w-full max-w-lg mx-auto mt-4 px-4 flex items-center justify-between gap-3";

  // Botón Anterior (←)
  if (props.canGoBack && props.onGoBack) {
    const backBtn = document.createElement("button");
    backBtn.className = [
      "flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm",
      "border border-slate-300 text-slate-700 bg-white",
      "hover:bg-slate-50 hover:border-slate-400 active:bg-slate-100",
      "transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2",
      "cursor-pointer",
    ].join(" ");
    backBtn.innerHTML = `
      <svg class="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
        <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5"/>
      </svg>
      Anterior
    `;
    backBtn.addEventListener("click", () => props.onGoBack!());
    navContainer.appendChild(backBtn);
  } else {
    // Placeholder para mantener el espacio
    const spacer = document.createElement("div");
    navContainer.appendChild(spacer);
  }

  // Indicador "Pregunta X de Y" en el centro (móvil friendly)
  const pageIndicator = document.createElement("span");
  pageIndicator.className = "text-xs font-medium text-slate-400 select-none";
  pageIndicator.textContent = `${props.currentIndex + 1} / ${props.total}`;
  navContainer.appendChild(pageIndicator);

  // Botón Siguiente (→)
  if (props.canGoForward && props.hasAnswer && props.onGoForward) {
    const nextBtn = document.createElement("button");
    nextBtn.className = [
      "flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm",
      "border border-emerald-400 text-emerald-700 bg-emerald-50",
      "hover:bg-emerald-100 hover:border-emerald-500 active:bg-emerald-200",
      "transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2",
      "cursor-pointer",
    ].join(" ");
    nextBtn.innerHTML = `
      Siguiente
      <svg class="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
        <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5"/>
      </svg>
    `;
    nextBtn.addEventListener("click", () => props.onGoForward!());
    navContainer.appendChild(nextBtn);
  } else {
    const spacer2 = document.createElement("div");
    navContainer.appendChild(spacer2);
  }

  screen.appendChild(navContainer);

  // Botón de confirmación
  const confirmBtn = document.createElement("button");
  confirmBtn.className = [
    "w-full max-w-lg mx-auto mt-4 px-4",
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