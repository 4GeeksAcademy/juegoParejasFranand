// Test E2E: Partida completa
// Verifica que un flujo completo de juego funciona sin errores

import { test, expect } from "@playwright/test";

test.describe("Partida completa", () => {
  test("E2E-001: Flujo feliz completo", async ({ page }) => {
    await page.goto("/");

    // Verificar pantalla de inicio
    await expect(page.getByRole("heading", { name: /Couple Quiz/i })).toBeVisible();
    await expect(page.getByRole("button", { name: /Comenzar/i })).toBeVisible();

    // Introducir nombres
    await page.fill("#name-a", "Alice");
    await page.fill("#name-b", "Bob");
    await page.click('button[type="submit"]');

    // Verificar que comienza la fase de A
    await expect(page.getByText(/Turno de Alice/i)).toBeVisible();
    await expect(page.getByText(/Pregunta 1 de 20/i)).toBeVisible();

    // A responde 20 preguntas
    for (let i = 1; i <= 20; i++) {
      // Verificar progreso
      await expect(page.getByText(`Pregunta ${i} de 20`)).toBeVisible();

      // Seleccionar primera opción de la pregunta actual
      const options = page.locator('[role="radiogroup"] button');
      await options.first().click();

      // Confirmar respuesta
      await page.click('button:has-text("Confirmar respuesta")');
    }

    // Verificar pantalla de handoff A → B
    await expect(page.getByText(/Pasar el dispositivo/i)).toBeVisible();
    await expect(page.getByText(/Alice.*ha terminado/i)).toBeVisible();
    await page.click('button:has-text("Bob, pulsa aquí")');

    // B adivina 20 respuestas de A
    await expect(page.getByText(/Bob adivina/i)).toBeVisible();
    for (let i = 1; i <= 20; i++) {
      await expect(page.getByText(`Pregunta ${i} de 20`)).toBeVisible();

      const options = page.locator('[role="radiogroup"] button');
      await options.first().click();

      // En fase de adivinanza, confirmar = nextAfterGuess
      await page.click('button:has-text("Confirmar adivinanza")');
    }

    // B responde 20 preguntas
    await expect(page.getByText(/Turno de Bob/i)).toBeVisible();
    for (let i = 1; i <= 20; i++) {
      await expect(page.getByText(`Pregunta ${i} de 20`)).toBeVisible();

      const options = page.locator('[role="radiogroup"] button');
      await options.first().click();

      await page.click('button:has-text("Confirmar respuesta")');
    }

    // Verificar handoff B → A
    await expect(page.getByText(/Pasar el dispositivo/i)).toBeVisible();
    await page.click('button:has-text("Alice, pulsa aquí")');

    // A adivina 20 respuestas de B
    await expect(page.getByText(/Alice adivina/i)).toBeVisible();
    for (let i = 1; i <= 20; i++) {
      await expect(page.getByText(`Pregunta ${i} de 20`)).toBeVisible();

      const options = page.locator('[role="radiogroup"] button');
      await options.first().click();

      await page.click('button:has-text("Confirmar adivinanza")');
    }

    // Verificar pantalla de resultados (empate porque ambos acertaron 20/20)
    await expect(page.getByText(/Partida terminada/i)).toBeVisible();
    await expect(page.getByText(/Empate/i)).toBeVisible();
    await expect(page.getByText(/20\/20/).first()).toBeVisible();
    await expect(page.getByText(/100%/).first()).toBeVisible();

    // Opción de reinicio
    await expect(page.getByRole("button", { name: /Jugar de nuevo/i })).toBeVisible();
  });

  test("E2E-002: Validación de nombres vacíos usa nombres por defecto", async ({ page }) => {
    await page.goto("/");

    // Enviar formulario sin nombres
    await page.click('button[type="submit"]');

    // Debe comenzar la partida con nombres por defecto
    await expect(page.getByText(/Turno de/i)).toBeVisible();
  });

  test("E2E-003: Nombre muy largo se rechaza (más de 24 caracteres)", async ({ page }) => {
    await page.goto("/");

    // Rellenar con nombre demasiado largo (25 caracteres)
    // El input tiene maxlength=24, así que no debería permitir escribir más
    await page.fill("#name-a", "A".repeat(30));
    await page.fill("#name-b", "B".repeat(30));

    // El navegador respeta maxlength, así que debe tener 24 caracteres
    const valueA = await page.inputValue("#name-a");
    expect(valueA.length).toBeLessThanOrEqual(24);
  });
});