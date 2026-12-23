
# AGENTS.md

# Instructions for AI Coding Agents

**Project:** JuegoParejasFranand\
**Product:** Couple Quiz\
**Project stage:** Implementation preparation\
**Language:** Spanish\
**Primary package manager:** npm

---

# 1. Purpose

This document establishes the mandatory instructions for AI coding agents working on this repository.

The objective is to ensure that implementation follows the approved specifications, architecture, development methodology and quality requirements.

Agents must not introduce functionality, technologies or architectural decisions without justification and approval.

For operational implementation instructions (build order, conventions, quick reference), see `BOLT.md`.

# 2. Source of truth

Before modifying the project, consult the following documents.

| Document | Responsibility |
|---|---|
| `docs/requirements.md` | Functional and non-functional requirements |
| `docs/architecture.md` | Technical architecture |
| `docs/test-plan.md` | Testing strategy and test catalog |
| `docs/traceability-matrix.md` | Requirement-to-test relationships |
| `docs/question-bank.md` | Approved question content |
| `docs/discovery-approval.md` | Discovery approval and audit record |
| `docs/decisions/` | Accepted architectural decisions |

The documents must be considered together.

## 2.1. Conflict resolution

If two documents contradict each other:

1. Identify the conflicting statements.
2. Report the affected document sections.
3. Explain the technical or functional impact.
4. Propose a correction.
5. Do not silently choose one interpretation.
6. Do not modify approved requirements without authorization.

The approved requirements define product behavior.

The architecture defines the technical solution.

The ADR documents justify accepted architectural decisions.

The test plan and traceability matrix define how compliance is verified.

# 3. Mandatory architectural rules

The following rules must be respected:

1. Use TypeScript with strict type checking.
2. Use native HTML and DOM APIs for the interface.
3. Use Vite as the development and build tool.
4. Use Tailwind CSS 4 for styling.
5. Do not introduce React or another frontend framework.
6. Do not introduce a backend.
7. Do not introduce a database.
8. Do not introduce remote APIs.
9. Do not introduce artificial intelligence into the game.
10. Keep the application functional without internet after initial resource preparation.
11. Keep game data in volatile JavaScript memory.
12. Do not persist answers or guesses.
13. Do not implement LocalStorage, SessionStorage or IndexedDB for game data.
14. Keep domain logic independent of the browser and the UI.
15. Follow the folder structure documented in `architecture.md`.

Any proposed exception requires architectural review.

# 4. Domain development rules

The domain is the central part of the application.

It must not depend on:

- HTML elements.
- The browser DOM.
- Window or document APIs.
- Tailwind CSS.
- Vite.
- UI components.
- External network services.
- Browser storage.

Domain operations must be deterministic and independently testable.

## 4.1. Game state

Maintain one source of truth for game state.

Avoid modifying existing state objects directly.

Use controlled and immutable state transitions.

The game state must respect the defined phases:

- `idle`
- `answering_A`
- `handoff_to_B`
- `guessing_A_by_B`
- `answering_B`
- `handoff_to_A`
- `guessing_B_by_A`
- `finished`

Invalid transitions must be rejected without modifying the current state.

## 4.2. Answers and guesses

Personal answers and guesses must remain separate.

- `answers.A`: personal answers from A.
- `answers.B`: personal answers from B.
- `guesses.A`: guesses made by A.
- `guesses.B`: guesses made by B.

Personal answers become immutable after confirmation.

Guesses are registered immediately after selection.

The feedback must remain visible until the participant explicitly continues.

## 4.3. Scoring

Scores must be derived from stored answers and guesses.

Do not maintain an independent score variable that can become inconsistent with the original data.

One correct guess equals one point.

One incorrect guess equals zero points.

Maximum score: 20 points per participant.

# 5. Question bank rules

The approved question bank contains exactly 20 questions.

Each question must contain exactly four options.

Requirements:

- Unique question identifiers.
- Globally unique option identifiers.
- Different option texts within each question.
- Non-empty question statements.
- Non-empty option texts.
- Fixed question order.
- Fixed option order.
- No universal correct answer.
- Identical question data for both participants.

Do not modify approved question wording or options without authorization.

Validate the complete question bank before starting a game.

# 6. UI development rules

The interface must follow a mobile-first approach.

Use:

- Semantic HTML.
- Accessible buttons and controls.
- Clear visual states.
- Keyboard navigation.
- Sufficient contrast.
- Responsive layouts.
- Appropriate touch target sizes.

The same question component must support both personal-answer and guessing modes.

Do not duplicate screens or logic when a reusable component is appropriate.

Use `textContent` and safe DOM methods for user-provided text.

Do not insert untrusted content through `innerHTML`.

Do not rely only on colors to communicate success or failure.

Use explicit textual feedback and accessible status announcements.

Tailwind classes should be statically detectable during compilation.

Avoid constructing class names through uncontrolled string concatenation.

# 7. Testing methodology

Use Test Driven Development (TDD) whenever practical.

The expected workflow is:

1. Identify the requirement.
2. Locate its associated tests.
3. Write or update the relevant test.
4. Execute the test and confirm the expected failure where appropriate.
5. Implement the minimum functionality.
6. Execute the test again.
7. Correct errors.
8. Execute related regression tests.

Do not implement large unrelated features in a single change.

## 7.1. Test identifiers

Preserve the identifiers defined in `test-plan.md` and `traceability-matrix.md`.

Do not reuse an existing identifier for a different test.

When introducing a new test:

1. Define its purpose.
2. Assign an identifier.
3. Add it to `test-plan.md`.
4. Update `traceability-matrix.md` when relevant.

## 7.2. Test reporting

Never claim that a test passed unless it was actually executed and its result inspected.

Always distinguish between:

- Tests defined.
- Tests implemented.
- Tests executed.
- Tests passed.
- Tests failed.
- Tests blocked.

Do not conceal failed tests or warnings.

# 8. Code quality

The following rules apply:

- Use descriptive names.
- Prefer small functions with a single responsibility.
- Avoid duplicated logic.
- Avoid unnecessary abstractions.
- Avoid unnecessary dependencies.
- Avoid unnecessary global variables.
- Avoid the `any` type.
- Use `unknown` when an external or unvalidated value must be handled.
- Validate external or untrusted data.
- Handle errors explicitly.
- Keep modules focused.
- Document non-obvious decisions.
- Avoid comments that merely repeat what the code already says.

Do not sacrifice readability for fewer lines of code.

# 9. Dependency management

npm is the selected package manager.

Every additional dependency must have a justified purpose.

Before introducing a dependency:

1. Explain what functionality it provides.
2. Explain why existing tools are insufficient.
3. Consider maintenance and security.
4. Evaluate compatibility with the current architecture.
5. Obtain approval when the addition changes the agreed technology stack.

Keep `package-lock.json` version-controlled.

Do not manually modify its contents.

# 10. Offline and PWA rules

Use `vite-plugin-pwa` with the approved `generateSW` strategy.

The Service Worker must manage static application resources.

Do not store game answers, guesses or personal information in the application cache.

Do not introduce network requirements into the game logic.

Updates must not force a reload during an active game.

# 11. Security and privacy

Never include:

- Passwords.
- Tokens.
- Private keys.
- API credentials.
- Personal secrets.

Do not transmit game answers to external services.

Do not introduce analytics or tracking services.

Do not treat frontend code obfuscation as a security mechanism.

Report potentially unsafe patterns and vulnerable dependencies.

# 12. Git and repository management

Use small, meaningful commits.

Follow Conventional Commits where practical:

- `docs:` documentation.
- `feat:` new functionality.
- `fix:` bug fixes.
- `test:` tests.
- `refactor:` code restructuring.
- `build:` build and dependency configuration.
- `chore:` maintenance.

Do not discard uncommitted changes.

Do not rewrite Git history without explicit authorization.

When implementation progress is substantial, ask the user whether they want to stage, commit and push the changes to the remote repository. Do not push without explicit confirmation.

Never commit generated dependencies, build output, secrets or local environment files.

# 13. Documentation maintenance

When implementation decisions reveal a discrepancy in the approved documentation:

1. Stop before introducing contradictory behavior.
2. Report the discrepancy.
3. Explain the affected files.
4. Propose the documentation changes.
5. Wait for authorization when an approved requirement or architectural decision must change.

Keep documentation synchronized with the implementation.

Do not claim that documentation is updated when it has not been modified.

# 14. Development workflow

Work incrementally.

Before each substantial task:

1. Inspect the relevant documentation.
2. Inspect existing project files.
3. Identify the relevant modules.
4. Identify associated tests.
5. Explain the proposed changes.
6. Implement only the agreed scope.
7. Execute relevant validation commands.
8. Report the actual results.

Avoid modifying unrelated files.

# 15. Final reporting

At the end of each implementation task, report:

- What was implemented.
- Which files were modified.
- Which tests were created or modified.
- Which commands were executed.
- Which tests passed or failed.
- Any known limitations.
- Any documentation changes required.

Never claim that the entire application works merely because it compiles.

---

**End of agent instructions.**
