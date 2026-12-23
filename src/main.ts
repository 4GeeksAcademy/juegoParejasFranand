// Punto de entrada de la aplicación Couple Quiz
// Inicializa el controlador, prepara los datos y monta la UI

import "./styles/main.css";
import { GameController } from "./app/gameController";
import { initApp } from "./ui/renderApp";

(function main(): void {
  const appContainer = document.getElementById("app");

  if (!appContainer) {
    console.error("Couple Quiz: no se encontró el elemento #app en el DOM.");
    return;
  }

  const controller = new GameController();

  // Validar banco de preguntas al iniciar
  const error = controller.prepare();
  if (error) {
    appContainer.innerHTML = `
      <div class="flex flex-col items-center justify-center min-h-dvh px-6 py-12">
        <p class="text-red-500 text-lg font-semibold text-center" role="alert">
          Error de configuración: ${escapeHtml(error)}
        </p>
      </div>
    `;
    return;
  }

  initApp(appContainer, controller);
})();

function escapeHtml(text: string): string {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}