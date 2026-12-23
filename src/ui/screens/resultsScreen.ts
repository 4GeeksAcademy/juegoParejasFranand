// Pantalla de resultados
// Muestra las puntuaciones finales, el ganador y detalle pregunta por pregunta

import { type GameResult, type GuessDetail } from "../../domain/model";
import { calculatePercentage } from "../../domain/scoring";

interface ResultsScreenProps {
  readonly result: GameResult;
  readonly participantA: string;
  readonly participantB: string;
  readonly error: string | null;
  readonly onRestart: () => void;
}

// ─── Generador de corazones fraccionados SVG ──────────────────────────────

let heartIdCounter = 0;

function renderHeartChart(details: readonly GuessDetail[]): SVGElement {
  const clipId = `heart-clip-${++heartIdCounter}`;
  const total = details.length;
  const cx = 50;
  const cy = 42;
  const r = 68;
  const heartPath = "M50,28 C50,10 10,10 10,38 C10,62 50,88 50,92 C50,88 90,62 90,38 C90,10 50,10 50,28 Z";

  let inner = `<path d="${heartPath}" fill="#f1f5f9"/>`;

  for (let i = 0; i < total; i++) {
    const detail = details[i]!;
    const a1 = (i * 45 - 90) * Math.PI / 180;
    const a2 = ((i + 1) * 45 - 90) * Math.PI / 180;
    const x1 = +(cx + r * Math.cos(a1)).toFixed(1);
    const y1 = +(cy + r * Math.sin(a1)).toFixed(1);
    const x2 = +(cx + r * Math.cos(a2)).toFixed(1);
    const y2 = +(cy + r * Math.sin(a2)).toFixed(1);
    const fill = detail.isCorrect ? "#dc2626" : "#fca5a5";
    inner += `<path d="M${cx},${cy} L${x1},${y1} A${r},${r} 0 0 1 ${x2},${y2} Z" fill="${fill}" stroke="#fff" stroke-width="0.3"/>`;
  }

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 100 100");
  svg.setAttribute("width", "68");
  svg.setAttribute("height", "68");
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML = `
    <defs>
      <clipPath id="${clipId}">
        <path d="${heartPath}"/>
      </clipPath>
    </defs>
    <g clip-path="url(#${clipId})">
      ${inner}
    </g>
    <path d="${heartPath}" fill="none" stroke="#cbd5e1" stroke-width="1.2"/>
  `;
  return svg;
}

export function renderResultsScreen(props: ResultsScreenProps): HTMLElement {
  const screen = document.createElement("div");
  screen.className = "flex flex-col items-center min-h-dvh px-6 py-8";

  // Título
  const title = document.createElement("h2");
  title.className = "text-3xl font-bold text-slate-800 mb-2 text-center";
  title.textContent = "¡Partida terminada!";
  screen.appendChild(title);

  // Ganador
  const winnerEl = document.createElement("div");
  winnerEl.className = "mb-6 text-center";

  const winnerName = props.result.outcome === "A"
    ? props.participantA
    : props.result.outcome === "B"
      ? props.participantB
      : null;

  if (winnerName) {
    const trophy = document.createElement("p");
    trophy.className = "text-5xl mb-2";
    trophy.textContent = "🏆";
    trophy.setAttribute("aria-hidden", "true");
    winnerEl.appendChild(trophy);

    const winnerText = document.createElement("p");
    winnerText.className = "text-2xl font-bold text-emerald-700 animate-winner-glow";
    winnerText.textContent = `Gana ${escapeHtml(winnerName)}`;
    winnerEl.appendChild(winnerText);

    // ── Animación de Cupido ────────────────────────────────────────
    const animBox = document.createElement("div");
    animBox.className = "victory-container";
    animBox.setAttribute("aria-hidden", "true");

    // Cupido (cuerpo principal)
    const cupid = document.createElement("div");
    cupid.className = "victory-cupid text-4xl";
    cupid.textContent = "🧑‍🦰"; // cupido base
    // Arco + flecha de corazón sobre Cupido
    const bow = document.createElement("div");
    bow.className = "absolute -top-2 -right-2 text-2xl pointer-events-none";
    bow.textContent = "🏹❤️";
    cupid.appendChild(bow);
    animBox.appendChild(cupid);

    // Flecha corazón voladora (trayectoria curva)
    const heart = document.createElement("div");
    heart.className = "shot heart-fly text-2xl";
    heart.textContent = "❤️";
    animBox.appendChild(heart);

    // Explosión
    const burst = document.createElement("div");
    burst.className = "shot burst text-3xl";
    burst.textContent = "✨";
    animBox.appendChild(burst);

    // Corazones flotantes de fondo
    const positions = ["10%", "28%", "55%", "72%", "88%"];
    const delays = ["0s", "0.8s", "1.6s", "2.4s", "3.2s"];
    const sizes = ["text-lg", "text-base", "text-xl", "text-sm", "text-lg"];
    const emojis = ["💕", "💗", "❤️", "💖", "💘"];
    for (let i = 0; i < 5; i++) {
      const fh = document.createElement("div");
      fh.className = `shot bg-h ${sizes[i]!}`;
      fh.style.left = positions[i]!;
      fh.style.bottom = "10%";
      fh.style.animationDelay = delays[i]!;
      fh.textContent = emojis[i]!;
      animBox.appendChild(fh);
    }

    winnerEl.appendChild(animBox);
  } else {
    const drawIcon = document.createElement("p");
    drawIcon.className = "text-5xl mb-2";
    drawIcon.textContent = "🤝";
    drawIcon.setAttribute("aria-hidden", "true");
    winnerEl.appendChild(drawIcon);

    const drawText = document.createElement("p");
    drawText.className = "text-2xl font-bold text-amber-600";
    drawText.textContent = "¡Empate!";
    winnerEl.appendChild(drawText);
  }

  screen.appendChild(winnerEl);

  // Tarjetas de puntuación
  const scoresContainer = document.createElement("div");
  scoresContainer.className = "w-full max-w-sm flex flex-col gap-4 mb-6";

  scoresContainer.appendChild(
    createScoreCard(props.participantA, props.result.scoreA, props.result.totalQuestions, "A", props.result.details.A)
  );
  scoresContainer.appendChild(
    createScoreCard(props.participantB, props.result.scoreB, props.result.totalQuestions, "B", props.result.details.B)
  );

  screen.appendChild(scoresContainer);

  // ── Detalle pregunta por pregunta ────────────────────────────────

  const detailTitle = document.createElement("h3");
  detailTitle.className = "text-lg font-semibold text-slate-700 mb-3 mt-4 text-center";
  detailTitle.textContent = "Repaso pregunta por pregunta";
  screen.appendChild(detailTitle);

  // Detalle de A (lo que B adivinó sobre A)
  screen.appendChild(createParticipantDetailSection(
    props.participantA,
    "B adivinó sobre A",
    props.result.details.A
  ));

  // Detalle de B (lo que A adivinó sobre B)
  screen.appendChild(createParticipantDetailSection(
    props.participantB,
    "A adivinó sobre B",
    props.result.details.B
  ));

  // Botón de reinicio
  const restartBtn = document.createElement("button");
  restartBtn.className = [
    "w-full max-w-sm py-3 px-6 rounded-xl text-white font-semibold text-lg",
    "bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800",
    "transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2",
  ].join(" ");
  restartBtn.textContent = "Jugar de nuevo";
  restartBtn.addEventListener("click", () => props.onRestart());
  screen.appendChild(restartBtn);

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

function createParticipantDetailSection(
  name: string,
  subtitle: string,
  details: readonly GuessDetail[]
): HTMLElement {
  const section = document.createElement("div");
  section.className = "w-full max-w-sm mb-6";

  const header = document.createElement("p");
  header.className = "text-sm font-semibold text-slate-600 mb-2 text-center";
  header.textContent = `${escapeHtml(name)} — ${subtitle}`;
  section.appendChild(header);

  for (const detail of details) {
    const row = document.createElement("div");
    row.className = [
      "border rounded-lg p-3 mb-2",
      detail.isCorrect ? "bg-emerald-50 border-emerald-300" : "bg-red-50 border-red-300",
    ].join(" ");

    const questionText = document.createElement("p");
    questionText.className = "text-sm text-slate-700 mb-1";
    questionText.textContent = escapeHtml(detail.questionText);
    row.appendChild(questionText);

    const guessedEl = document.createElement("p");
    guessedEl.className = detail.isCorrect
      ? "text-xs text-emerald-700"
      : "text-xs text-red-700";
    guessedEl.textContent = detail.isCorrect
      ? `✓ Acertaste: ${escapeHtml(detail.guessedOptionText)}`
      : `✗ Fallaste: ${escapeHtml(detail.guessedOptionText)} — Respuesta correcta: ${escapeHtml(detail.correctOptionText)}`;
    row.appendChild(guessedEl);

    section.appendChild(row);
  }

  return section;
}

function createScoreCard(
  name: string,
  score: number,
  total: number,
  participantId: string,
  details: readonly GuessDetail[]
): HTMLElement {
  const card = document.createElement("div");
  card.className = "bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-4";

  // Corazón fraccionado
  const heartContainer = document.createElement("div");
  heartContainer.className = "shrink-0";
  heartContainer.appendChild(renderHeartChart(details));
  card.appendChild(heartContainer);

  const nameEl = document.createElement("div");
  nameEl.className = "flex-1";

  const nameText = document.createElement("p");
  nameText.className = "font-medium text-slate-800";
  nameText.textContent = name;
  nameEl.appendChild(nameText);

  const label = document.createElement("p");
  label.className = "text-xs text-slate-500";
  label.textContent = `Participante ${participantId}`;
  nameEl.appendChild(label);

  card.appendChild(nameEl);

  const scoreEl = document.createElement("div");
  scoreEl.className = "text-right";

  const scoreNum = document.createElement("p");
  scoreNum.className = `text-2xl font-bold ${participantId === "A" ? "text-emerald-600" : "text-blue-600"}`;
  scoreNum.textContent = `${score}/${total}`;
  scoreEl.appendChild(scoreNum);

  const percent = document.createElement("p");
  percent.className = "text-sm text-slate-500";
  percent.textContent = `${calculatePercentage(score, total)}%`;
  scoreEl.appendChild(percent);

  card.appendChild(scoreEl);

  return card;
}

function escapeHtml(text: string): string {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}