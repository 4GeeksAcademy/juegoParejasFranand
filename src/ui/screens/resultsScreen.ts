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
    winnerText.className = "text-2xl font-bold text-emerald-700";
    winnerText.textContent = `Gana ${escapeHtml(winnerName)}`;
    winnerEl.appendChild(winnerText);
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
    createScoreCard(props.participantA, props.result.scoreA, props.result.totalQuestions, "A")
  );
  scoresContainer.appendChild(
    createScoreCard(props.participantB, props.result.scoreB, props.result.totalQuestions, "B")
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
  participantId: string
): HTMLElement {
  const card = document.createElement("div");
  card.className = "bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-4";

  const colorClass = participantId === "A" ? "text-emerald-600" : "text-blue-600";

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
  scoreNum.className = `text-2xl font-bold ${colorClass}`;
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