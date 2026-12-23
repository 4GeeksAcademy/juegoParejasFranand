// Pantalla de handoff (pasar el dispositivo)
// Se muestra cuando un participante ha terminado su fase
// y debe pasar el dispositivo al otro

interface HandoffScreenProps {
  readonly fromParticipant: string;
  readonly toParticipant: string;
  readonly phase: string;
  readonly error: string | null;
  readonly onHandoff: () => void;
}

export function renderHandoffScreen(props: HandoffScreenProps): HTMLElement {
  const screen = document.createElement("div");
  screen.className = "flex flex-col items-center justify-center min-h-dvh px-6 py-12";

  // Icono de pasar
  const icon = document.createElement("div");
  icon.className = "text-5xl mb-6";
  icon.textContent = "📱";
  icon.setAttribute("aria-hidden", "true");
  screen.appendChild(icon);

  // Título
  const title = document.createElement("h2");
  title.className = "text-2xl font-bold text-slate-800 mb-4 text-center";
  title.textContent = "Pasar el dispositivo";
  screen.appendChild(title);

  // Instrucciones
  const message = document.createElement("p");
  message.className = "text-slate-600 text-center mb-8 leading-relaxed max-w-sm";
  message.innerHTML = `
    <strong>${escapeHtml(props.fromParticipant)}</strong> ha terminado su fase.
    <br><br>
    Ahora es el turno de <strong>${escapeHtml(props.toParticipant)}</strong>.
    <br><br>
    Pasa el dispositivo y pulsa el botón cuando esté listo.
  `;
  screen.appendChild(message);

  // Botón
  const btn = document.createElement("button");
  btn.className = [
    "w-full max-w-sm py-3 px-6 rounded-xl text-white font-semibold text-lg",
    "bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800",
    "transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2",
  ].join(" ");
  btn.textContent = `${props.toParticipant}, pulsa aquí para continuar`;
  btn.addEventListener("click", () => props.onHandoff());
  screen.appendChild(btn);

  // Error
  if (props.error) {
    const errorEl = document.createElement("p");
    errorEl.className = "text-red-500 text-sm text-center mt-4";
    errorEl.setAttribute("role", "alert");
    errorEl.textContent = props.error;
    screen.appendChild(errorEl);
  }

  return screen;
}

function escapeHtml(text: string): string {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}