// Pantalla de inicio
// Permite a los participantes introducir sus nombres y comenzar la partida

import { MAX_NAME_LENGTH } from "../../domain/model";

interface StartScreenProps {
  readonly defaultNameA: string;
  readonly defaultNameB: string;
  readonly error: string | null;
  readonly onStart: (nameA: string, nameB: string) => void;
}

export function renderStartScreen(props: StartScreenProps): HTMLElement {
  const screen = document.createElement("div");
  screen.className = "flex flex-col items-center justify-center min-h-dvh px-6 py-12";

  // Título
  const title = document.createElement("h1");
  title.className = "text-3xl font-bold text-emerald-700 mb-2 text-center";
  title.textContent = "Couple Quiz";
  screen.appendChild(title);

  const subtitle = document.createElement("p");
  subtitle.className = "text-slate-500 mb-8 text-center";
  subtitle.textContent = "¿Cuánto os conocéis?";
  screen.appendChild(subtitle);

  // Formulario
  const form = document.createElement("form");
  form.className = "w-full max-w-sm flex flex-col gap-4";
  form.setAttribute("novalidate", "");

  // Campo Participante A
  const labelA = document.createElement("label");
  labelA.className = "flex flex-col gap-1";
  labelA.innerHTML = `
    <span class="text-sm font-medium text-slate-700">Participante A</span>
    <input
      type="text"
      id="name-a"
      name="nameA"
      maxlength="${MAX_NAME_LENGTH}"
      placeholder="${props.defaultNameA}"
      class="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200 outline-none transition-all text-slate-800"
      autocomplete="off"
    >
  `;
  form.appendChild(labelA);

  // Campo Participante B
  const labelB = document.createElement("label");
  labelB.className = "flex flex-col gap-1";
  labelB.innerHTML = `
    <span class="text-sm font-medium text-slate-700">Participante B</span>
    <input
      type="text"
      id="name-b"
      name="nameB"
      maxlength="${MAX_NAME_LENGTH}"
      placeholder="${props.defaultNameB}"
      class="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200 outline-none transition-all text-slate-800"
      autocomplete="off"
    >
  `;
  form.appendChild(labelB);

  // Error
  if (props.error) {
    const errorEl = document.createElement("p");
    errorEl.className = "text-red-500 text-sm text-center";
    errorEl.setAttribute("role", "alert");
    errorEl.textContent = props.error;
    form.appendChild(errorEl);
  }

  // Botón de inicio
  const startBtn = document.createElement("button");
  startBtn.className = [
    "w-full mt-4 py-3 px-6 rounded-xl text-white font-semibold text-lg",
    "bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800",
    "transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2",
  ].join(" ");
  startBtn.type = "submit";
  startBtn.textContent = "Comenzar partida";
  form.appendChild(startBtn);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const nameA = (formData.get("nameA") as string)?.trim() || props.defaultNameA;
    const nameB = (formData.get("nameB") as string)?.trim() || props.defaultNameB;
    props.onStart(nameA, nameB);
  });

  screen.appendChild(form);
  return screen;
}