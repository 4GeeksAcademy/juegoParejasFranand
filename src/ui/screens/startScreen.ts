// Pantalla de inicio
// Muestra presentación, instrucciones colapsables y formulario de nombres

import { MAX_NAME_LENGTH } from "../../domain/model";

interface StartScreenProps {
  readonly defaultNameA: string;
  readonly defaultNameB: string;
  readonly error: string | null;
  readonly onStart: (nameA: string, nameB: string) => void;
}

export function renderStartScreen(props: StartScreenProps): HTMLElement {
  const screen = document.createElement("div");
  screen.className = "flex flex-col items-center min-h-dvh px-6 py-8";

  // ── Título principal dentro de un corazón ────────────────────────
  const header = document.createElement("div");
  header.className = "relative flex items-center justify-center w-64 h-56 mx-auto mb-2";

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 240 220");
  svg.setAttribute("class", "absolute inset-0 w-full h-full");
  svg.setAttribute("aria-hidden", "true");
  const heartPath = "M120,50 C120,20 30,20 30,62 C30,105 120,158 120,170 C120,158 210,105 210,62 C210,20 120,20 120,50 Z";
  svg.innerHTML = `<path d="${heartPath}" fill="#fff1f2" stroke="#f9a8d4" stroke-width="2.5"/>`;
  header.appendChild(svg);

  const title = document.createElement("h1");
  title.className = "relative z-10 text-center font-serif-title text-lg leading-tight text-rose-700";
  title.innerHTML = "¿Cuánto conoces<br>realmente a<br>tu pareja?";
  header.appendChild(title);

  screen.appendChild(header);

  // ── Subtítulo ─────────────────────────────────────────────────────
  const sub = document.createElement("p");
  sub.className = "text-slate-500 mt-2 mb-4 text-center text-sm";
  sub.textContent = "Cuestionario de conocimiento mutuo";
  screen.appendChild(sub);

  // ── Métricas ──────────────────────────────────────────────────────
  const metrics = document.createElement("div");
  metrics.className = "flex items-center justify-center gap-4 text-xs text-slate-400 mb-4";
  metrics.innerHTML = `
    <span class="flex items-center gap-1">
      <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
      8 preguntas
    </span>
    <span class="flex items-center gap-1">
      <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
      4 opciones c/u
    </span>
    <span class="flex items-center gap-1">
      <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
      5–8 min
    </span>
  `;
  screen.appendChild(metrics);

  // ── Sección colapsable de instrucciones ───────────────────────────
  const details = document.createElement("details");
  details.className = "w-full max-w-sm mb-5 group";

  const summary = document.createElement("summary");
  summary.className = [
    "flex items-center justify-between w-full cursor-pointer",
    "text-sm font-medium text-emerald-600",
    "rounded-xl px-4 py-2.5",
    "bg-emerald-50 hover:bg-emerald-100",
    "transition-colors duration-150",
    "list-none",
  ].join(" ");
  summary.innerHTML = `
    <span class="flex items-center gap-1.5">
      <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
      Ver instrucciones
    </span>
    <svg class="w-4 h-4 transition-transform duration-150 group-open:rotate-180" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7"/></svg>
  `;
  details.appendChild(summary);

  const instructionsBox = document.createElement("div");
  instructionsBox.className = "mt-3 px-4 py-4 bg-slate-50 rounded-xl text-sm text-slate-600 space-y-3 leading-relaxed";
  instructionsBox.innerHTML = `
    <p><strong>Objetivo:</strong> descubrir hasta qué punto conocéis las necesidades emocionales, la forma de comunicarse, la personalidad y los valores del otro.</p>

    <p>El juego se realiza en pareja, compartiendo un mismo dispositivo. Cada persona completa dos fases por ronda:</p>

    <ol class="list-decimal pl-5 space-y-1">
      <li><strong>Autoconocimiento:</strong> responder según sus propias preferencias.</li>
      <li><strong>Predicción:</strong> adivinar qué respondió su pareja.</li>
    </ol>

    <p><strong>Orden de la partida:</strong></p>
    <ol class="list-decimal pl-5 space-y-1">
      <li>La <strong>Persona A</strong> responde 8 preguntas sobre sí misma.</li>
      <li>La <strong>Persona B</strong> intenta adivinar las respuestas de A.</li>
      <li>La <strong>Persona B</strong> responde las 8 preguntas sobre sí misma.</li>
      <li>La <strong>Persona A</strong> intenta adivinar las respuestas de B.</li>
    </ol>

    <p class="text-amber-700 bg-amber-50 px-3 py-2 rounded-lg -mx-1">
      <strong>Importante:</strong> no compartáis vuestras respuestas hasta haber terminado. Elegid una única opción por pregunta: la que mejor represente vuestro comportamiento habitual.
    </p>
  `;
  details.appendChild(instructionsBox);

  screen.appendChild(details);

  // ── Formulario ────────────────────────────────────────────────────
  const form = document.createElement("form");
  form.className = "w-full max-w-sm flex flex-col gap-3";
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
    "w-full py-3 px-6 rounded-xl text-white font-semibold text-lg",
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