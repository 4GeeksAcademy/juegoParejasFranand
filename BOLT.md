# BOLT.md — Memoria operativa de implementación

**Proyecto:** JuegoParejasFranand
**Producto:** Couple Quiz
**Propósito:** Instrucciones operativas para agentes de desarrollo durante la implementación.
**Complementa a:** `AGENTS.md` (reglas arquitectónicas permanentes)

---

## 1. Referencia rápida

| Documento | Versión | Contenido |
|---|---|---|
| `docs/requirements.md` | 0.2 | Requisitos funcionales, 60 AC, 18 NEG |
| `docs/architecture.md` | 0.2 | Modelo de datos, módulos, transiciones, contratos |
| `docs/test-plan.md` | 0.4 | 117 pruebas planificadas (UNIT, INT, UI, E2E, OFF, SEC, RES) |
| `docs/traceability-matrix.md` | 0.3 | Trazabilidad AC/NEG → pruebas |
| `docs/question-bank.md` | 1.0 | 8 preguntas, 4 dimensiones |
| `docs/discovery-approval.md` | 0.6 | Acta de aprobación; Discovery cerrado |
| `docs/decisions/` | — | 3 ADR aceptados |
| `AGENTS.md` | — | Reglas arquitectónicas y de calidad |

---

## 2. Orden de implementación

Construir por capas, de adentro hacia afuera. Cada capa debe estar completa y testeada antes de pasar a la siguiente.

```
 1. Domain/model.ts          → Tipos del dominio (sin lógica)
 2. Domain/validation.ts     → Validación de banco y metadatos
 3. Domain/gameReducer.ts    → Máquina de estados y transiciones
 4. Domain/scoring.ts        → Cálculo de puntuaciones
 5. Data/questions.ts        → Banco de preguntas estático
 6. App/gameController.ts    → Orquestación (coordina domain + data)
 7. UI/components/           → Componentes reutilizables
 8. UI/screens/              → Pantallas de la aplicación
 9. UI/renderApp.ts          → Punto de entrada de la UI
10. styles/main.css          → Estilos Tailwind
11. main.ts                  → Punto de entrada de la aplicación
```

### 2.1. Dentro de cada módulo

```
1. Escribir/especificar tipos e interfaces
2. Escribir las pruebas (TDD)
3. Confirmar que fallan (rojo)
4. Implementar la funcionalidad mínima
5. Confirmar que pasan (verde)
6. Refactorizar si es necesario
```

### 2.2. Ficheros de prueba correspondientes

| Módulo | Archivo de test |
|---|---|
| `domain/gameReducer.ts` | `tests/unit/gameReducer.test.ts` |
| `domain/scoring.ts` | `tests/unit/scoring.test.ts` |
| `domain/validation.ts` | `tests/unit/validation.test.ts` |
| `app/gameController.ts` | `tests/integration/gameController.integration.test.ts` |
| UI + E2E | `tests/e2e/ui.spec.ts`, `tests/e2e/completeGame.spec.ts` |

---

## 3. Convenciones de código

### 3.1. Nombrado

| Elemento | Convención | Ejemplo |
|---|---|---|
| Tipos e interfaces | PascalCase | `GameState`, `QuestionMetadata` |
| Funciones y variables | camelCase | `validateQuestionBank`, `currentQuestionIndex` |
| Constantes globales | UPPER_SNAKE_CASE | `MAX_QUESTIONS`, `OPTIONS_PER_QUESTION` |
| Archivos | camelCase con extensión | `gameReducer.ts`, `questionCard.ts` |
| Archivos de test | nombre.test.ts | `scoring.test.ts` |
| Archivos E2E | nombre.spec.ts | `completeGame.spec.ts` |
| Identificadores de prueba | PREFIJO-NNN | `UNIT-013`, `INT-009` |

### 3.2. TypeScript

- Usar `readonly` en propiedades de interfaces y tipos.
- Preferir `type` para uniones y `interface` para estructuras de objeto.
- No usar `any`. Usar `unknown` cuando sea necesario.
- Usar `as const` para arrays y objetos inmutables.
- Las funciones de dominio deben ser puras y deterministas.

### 3.3. Inmutabilidad

- No mutar objetos: crear nuevos.
- Las actualizaciones de estado producen un nuevo `GameState`.
- `AnswerMap` es `Readonly<Record<string, string>>`.
- Las respuestas confirmadas son inmutables.

### 3.4. Importaciones

```typescript
// Correcto
import { GameState, GamePhase } from "../domain/model";

// Incorrecto: el dominio no debe importar de la UI
import { renderApp } from "../ui/renderApp";
```

---

## 4. Tipos clave (extraídos de architecture.md)

```typescript
type ParticipantId = "A" | "B";

interface Participant {
  readonly id: ParticipantId;
  readonly name: string;
}

interface Option {
  readonly id: string;
  readonly text: string;
}

interface Question {
  readonly id: string;
  readonly text: string;
  readonly options: readonly Option[];
}

interface QuestionMetadata {
  readonly id: string;
  readonly optionIds: readonly string[];
}

type GamePhase =
  | "idle"
  | "answering_A"
  | "handoff_to_B"
  | "guessing_A_by_B"
  | "answering_B"
  | "handoff_to_A"
  | "guessing_B_by_A"
  | "finished";

type AnswerMap = Readonly<Record<string, string>>;

interface GameAnswers {
  readonly A: AnswerMap;
  readonly B: AnswerMap;
}

interface GameGuesses {
  readonly A: AnswerMap;
  readonly B: AnswerMap;
}

interface GameState {
  readonly phase: GamePhase;
  readonly participants: {
    readonly A: Participant;
    readonly B: Participant;
  };
  readonly questionMetadata: readonly QuestionMetadata[];
  readonly answers: GameAnswers;
  readonly guesses: GameGuesses;
  readonly currentQuestionIndex: number;
  readonly pendingOptionId: string | null;
}
```

---

## 5. Fases y acciones (máquina de estados)

### Flujo

```
idle → answering_A → handoff_to_B → guessing_A_by_B
  → answering_B → handoff_to_A → guessing_B_by_A → finished
```

### Acciones del reducer (previstas)

| Acción | Fases permitidas | Efecto |
|---|---|---|
| `START_GAME` | `idle` | Inicializa estado, pasa a `answering_A` |
| `SELECT_OPTION` | `answering_*` | Establece `pendingOptionId` |
| `CONFIRM_ANSWER` | `answering_*` | Registra respuesta, avanza índice o cambia fase |
| `NEXT_AFTER_GUESS` | `guessing_*` | Avanza índice o cambia fase |
| `MAKE_GUESS` | `guessing_*` | Registra adivinanza y evalúa |
| `HANDOFF` | `handoff_*` | Cambia a la fase siguiente |
| `RESTART` | `finished` | Vuelve a `idle` |

### Reglas críticas

- `CONFIRM_ANSWER` sin `pendingOptionId` → rechazada (UNIT-014).
- `MAKE_GUESS` para pregunta ya adivinada → rechazada (UNIT-022).
- Acción en fase incorrecta → rechazada sin modificar estado (UNIT-029).
- `pendingOptionId` solo durante `answering_*`.

---

## 6. Recordatorios de implementación

### 6.1. Controller (`gameController.ts`)

- Coordina, no implementa reglas del dominio.
- Valida el banco completo antes de `START_GAME`.
- Pasa metadatos (no preguntas completas) al reducer.
- Gestiona la actualización de la interfaz después de cada acción.

### 6.2. UI

- Una tarjeta de pregunta reutilizable sirve para responder y adivinar.
- Los botones de opción se deshabilitan tras confirmar/adivinar.
- Feedback visual: verde (acierto), rojo/verde (fallo).
- No usar `innerHTML` para contenido de usuario.
- `textContent` para nombres y resultados.

### 6.3. Tests

- Usar fixtures de `tests/fixtures/gameScenarios.ts`.
- Escenario base: A elige opción 1, B elige opción 2 → A acierta 15, B acierta 12.
- Probar acciones rechazadas (no deben modificar el estado).

### 6.4. PWA

- Estrategia `generateSW`.
- No cachear respuestas ni datos de partida.
- No forzar recarga durante partida activa.

---

## 7. Checklist pre-commit

- [ ] ¿Los tipos nuevos están en `model.ts` y son `readonly`?
- [ ] ¿Las funciones de dominio son puras (sin DOM, sin IO)?
- [ ] ¿Las pruebas nuevas tienen identificador único (UNIT-NNN, INT-NNN, etc.)?
- [ ] ¿Las pruebas fallan antes de implementar (TDD)?
- [ ] ¿Las pruebas pasan después de implementar?
- [ ] ¿Se han ejecutado las pruebas de regresión del módulo?
- [ ] ¿No hay `any` en el código nuevo?
- [ ] ¿No hay `innerHTML` con datos de usuario?
- [ ] ¿`package-lock.json` está actualizado si hay nuevas dependencias?
- [ ] ¿El mensaje de commit sigue Conventional Commits?
- [ ] ¿Los cambios respetan los contratos entre módulos (architecture.md §4)?

---

## 8. Comandos comunes

| Comando | Propósito |
|---|---|
| `npm run dev` | Servidor de desarrollo Vite |
| `npm run build` | Compilación de producción |
| `npm test` | Ejecutar todas las pruebas |
| `npm run test:unit` | Pruebas unitarias (Vitest) |
| `npm run test:e2e` | Pruebas E2E (Playwright) |
| `npm run lint` | ESLint |

*(Los comandos se concretarán al configurar el proyecto)*