# Discovery & Approval

**Proyecto:** JuegoParejasFranand  
**Producto:** Couple Quiz  
**Versión:** 0.2  
**Fecha:** 22/12/2026  
**Estado:** Aprobado para iniciar implementación

---

# 1. Identificación del proyecto

| Atributo | Valor |
|---|---|
| Nombre del proyecto | JuegoParejasFranand |
| Nombre del producto | Couple Quiz |
| Tipo de producto | Aplicación web local-first, PWA, frontend sin backend |
| Propósito | Juego de preguntas para dos participantes en un único dispositivo |
| Público objetivo | Parejas que comparten un dispositivo móvil |
| Tecnologías previstas | TypeScript, Vite, Tailwind CSS 4, vite-plugin-pwa, Vitest, Playwright, ESLint |
| Repositorio | `juegoParejasFranand` (Git / GitHub) |
| Fase actual | Definición y validación de requisitos |

---

# 2. Alcance de la auditoría

## 2.1. Documentos auditados

| Documento | Versión | Estado |
|---|---|---|
| `README.md` | — | Sin contenido sustancial |
| `requirements.md` | 0.2 | Borrador para validación |
| `architecture.md` | 0.1 | Propuesta para revisión |
| `test-plan.md` | 0.2 | Plan definido, pendiente de ejecución |
| `traceability-matrix.md` | 0.2 | Cobertura definida, pendiente de ejecución |
| `question-bank.md` | 0.1 | Aprobado editorialmente |
| `decisions/ADR-001-no-backend.md` | — | Aceptado |
| `decisions/ADR-002-volatile-memory.md` | — | Aceptado |
| `decisions/ADR-003-pwa-strategy.md` | — | Aceptado |

## 2.2. Tipo de auditoría

- **Comprobación de existencia:** todos los documentos previstos existen.
- **Consistencia transversal:** los documentos se referencian mutuamente sin contradicciones.
- **Cobertura de requisitos:** cada requisito tiene pruebas asignadas (matriz de trazabilidad).
- **Completitud de arquitectura:** modelo de datos, acciones, transiciones, reglas y módulos están definidos.
- **Preparación para implementación:** se verifican condiciones previas para comenzar a codificar.

## 2.3. No forma parte de esta auditoría

- Implementación o código fuente (no existe aún).
- Pruebas automatizadas (no se han ejecutado).
- Auditoría de seguridad de dependencias (no hay `package.json` con dependencias instaladas).
- Validación de contenido del banco de preguntas (se da por aprobado editorialmente).

---

# 3. Resultado de auditoría

## 3.1. Resumen

| Área | Estado | Observaciones |
|---|---|---|
| Existencia de documentos | ✅ Completo | Los 7 documentos previstos existen |
| Definición de requisitos | ✅ Completo | Funcionales, no funcionales, negativos, offline, seguridad, responsividad |
| Modelo de datos | ✅ Definido | `GameState`, `GamePhase`, `GameAnswers`, `GameGuesses`, `pendingOptionId` |
| Transiciones y fases | ✅ Definido | 8 fases, 7 acciones, reglas por acción |
| Sistema de puntuación | ✅ Definido | Reglas, correspondencia, cálculo de porcentajes |
| Banco de preguntas | ✅ Aprobado | 20 preguntas, 4 opciones cada una, 5 categorías |
| Plan de pruebas | ✅ Definido | 63 UNIT, 8 INT, 13 UI, 10 E2E, 3 OFF, 7 SEC, 8 RES |
| Matriz de trazabilidad | ✅ Definida | 58 criterios y 18 casos negativos trazados |
| Decisiones arquitectónicas | ✅ Aceptadas | 3 ADR sin modificaciones pendientes |
| README | ⚠️ Pendiente | Solo contiene el nombre del proyecto |

## 3.2. Hallazgos críticos

No se detectan hallazgos críticos que bloqueen el inicio de la implementación.

## 3.3. Hallazgos importantes

| ID | Tipo | Descripción | Documento | Estado |
|---|---|---|---|---|
| H-01 | Omisión | El `README.md` carece de contenido informativo (descripción, comandos, enlaces a documentación). | `README.md` | Pendiente |
| H-02 | Consistencia | `architecture.md` tiene versión 0.1 mientras que `requirements.md` y `test-plan.md` están en 0.2. La arquitectura se actualizó durante la revisión pero no se incrementó su versión. | `architecture.md` | Menor |
| H-03 | Cobertura | No se ha definido una prueba específica para verificar que el botón «Siguiente» en fases de respuesta personal no está disponible (solo existe `CONFIRM_ANSWER`). | `test-plan.md` | Menor |

## 3.4. Hallazgos menores

| ID | Tipo | Descripción | Documento |
|---|---|---|---|
| H-04 | Redacción | `requirements.md` sección 6.10 establece que no se usará aleatorización en el MVP, pero no hay una prueba que verifique el orden fijo de preguntas y opciones. | `requirements.md` / `test-plan.md` |
| H-05 | Redacción | `test-plan.md` sección 9 tiene OFF-001, OFF-002 y OFF-003 como IDs de tabla, pero OFF-002 se subdivide en OFF-002-A y OFF-002-B. Esto podría generar ambigüedad en la matriz de trazabilidad si se referenciasen a nivel de subapartado. | `test-plan.md` |
| H-06 | Documentación | La matriz de trazabilidad referencia `OFF-002` genéricamente; la expansión a OFF-002-A y OFF-002-B no se refleja en la matriz. | `traceability-matrix.md` |

---

# 4. Registro de hallazgos y correcciones

| ID | Hallazgo | Acción | Responsable | Estado |
|---|---|---|---|---|
| H-01 | README.md sin contenido | Redactar README con descripción, tecnologías, comandos y referencias a la documentación. | Equipo | Pendiente — antes de la primera publicación |
| H-02 | Versión de architecture.md desactualizada (0.1 vs 0.2) | Incrementar versión de `architecture.md` a 0.2 para alinearla con el resto de documentos. | Equipo | Pendiente — corrección menor |
| H-03 | Falta prueba para ausencia de «Siguiente» en respuesta personal | Añadir prueba UNIT o UI que verifique que no existe un botón «Siguiente» durante `answering_A` o `answering_B`. | Equipo | Pendiente — mejora del plan de pruebas |
| H-04 | Orden fijo sin prueba asignada | Añadir una prueba UNIT que verifique que el orden de preguntas no cambia entre fases. | Equipo | Pendiente — mejora del plan de pruebas |
| H-05 | Subdivisión OFF-002 no reflejada en IDs de tabla | Añadir filas OFF-002-A y OFF-002-B a la tabla de pruebas offline o aclarar que OFF-002 agrupa ambos subapartados. | Equipo | Pendiente — mejora del plan de pruebas |
| H-06 | Trazabilidad de OFF-002 incompleta | Actualizar `traceability-matrix.md` para reflejar OFF-002-A y OFF-002-B como pruebas asociadas a AC-042. | Equipo | Pendiente — mejora de la matriz |

Ninguno de estos hallazgos se considera bloqueante para iniciar la implementación. Pueden resolverse durante el desarrollo o antes de la primera publicación.

---

# 5. Lista de comprobación final

## 5.1. Requisitos

| # | Pregunta | Respuesta | Notas |
|---|---|---|---|
| R-01 | ¿Están definidos todos los requisitos funcionales del MVP? | ✅ Sí | 14 funcionalidades incluidas, 18 excluidas |
| R-02 | ¿Están cubiertos los flows principales (normal, error, límite)? | ✅ Sí | Flujo completo, casos negativos, límites documentados |
| R-03 | ¿Están definidos los criterios de aceptación? | ✅ Sí | 58 criterios en la matriz de trazabilidad |
| R-04 | ¿Están identificados los casos negativos? | ✅ Sí | 18 casos negativos documentados |
| R-05 | ¿Están definidos los requisitos offline? | ✅ Sí | Secciones 9.1 a 9.5 en requirements.md |
| R-06 | ¿Están definidos los requisitos de seguridad y privacidad? | ✅ Sí | Secciones 11.1 a 11.3 en requirements.md |
| R-07 | ¿Están definidos los requisitos de responsividad y accesibilidad? | ✅ Sí | Secciones 10.1 a 10.6 en requirements.md |

## 5.2. Arquitectura

| # | Pregunta | Respuesta | Notas |
|---|---|---|---|
| A-01 | ¿Está definido el modelo de datos? | ✅ Sí | `GameState`, interfaces, tipos |
| A-02 | ¿Están definidas las fases del juego? | ✅ Sí | 8 fases: `idle` → `answering_A` → `handoff_to_B` → `guessing_A_by_B` → `answering_B` → `handoff_to_A` → `guessing_B_by_A` → `finished` |
| A-03 | ¿Están definidas las acciones y transiciones? | ✅ Sí | 7 acciones discriminadas con reglas por acción |
| A-04 | ¿Están definidas las reglas de puntuación? | ✅ Sí | Correspondencia, cálculo, ganador/empate |
| A-05 | ¿Están definidas las dependencias entre módulos? | ✅ Sí | Tabla de dependencias permitidas y prohibidas |
| A-06 | ¿Están definidas las responsabilidades de cada capa? | ✅ Sí | Domain, App, Data, UI, Main |
| A-07 | ¿Está definida la estrategia PWA? | ✅ Sí | `generateSW`, `vite-plugin-pwa`, actualización controlada |
| A-08 | ¿Está definida la política de almacenamiento? | ✅ Sí | Memoria volátil, sin persistencia |

## 5.3. Pruebas

| # | Pregunta | Respuesta | Notas |
|---|---|---|---|
| P-01 | ¿Existe un plan de pruebas? | ✅ Sí | `test-plan.md` completo |
| P-02 | ¿Hay pruebas unitarias planificadas para el dominio? | ✅ Sí | 63 UNIT en 6 categorías |
| P-03 | ¿Hay pruebas de integración? | ✅ Sí | 8 INT |
| P-04 | ¿Hay pruebas de interfaz? | ✅ Sí | 13 UI |
| P-05 | ¿Hay pruebas E2E? | ✅ Sí | 10 E2E |
| P-06 | ¿Hay pruebas offline? | ✅ Sí | OFF-001, OFF-002-A, OFF-002-B, OFF-003 |
| P-07 | ¿Hay pruebas de seguridad? | ✅ Sí | 7 SEC |
| P-08 | ¿Hay pruebas de responsividad y accesibilidad? | ✅ Sí | 8 RES |

## 5.4. Trazabilidad

| # | Pregunta | Respuesta | Notas |
|---|---|---|---|
| T-01 | ¿Todos los criterios de aceptación tienen pruebas? | ✅ Sí | Matriz completa |
| T-02 | ¿Todos los casos negativos tienen pruebas? | ✅ Sí | 18 negativos trazados |
| T-03 | ¿Los módulos del programa tienen pruebas asignadas? | ✅ Sí | Tabla orientativa en la matriz |

## 5.5. Decisiones técnicas

| # | Pregunta | Respuesta | Notas |
|---|---|---|---|
| D-01 | ¿Se ha decidido no usar backend? | ✅ Sí | ADR-001 aceptado |
| D-02 | ¿Se ha decidido usar memoria volátil? | ✅ Sí | ADR-002 aceptado |
| D-03 | ¿Se ha decidido la estrategia PWA? | ✅ Sí | ADR-003 aceptado |
| D-04 | ¿Las decisiones están documentadas y aceptadas? | ✅ Sí | 3 ADR en estado Aceptado |

## 5.6. Preparación del proyecto

| # | Pregunta | Respuesta | Notas |
|---|---|---|---|
| PR-01 | ¿Existe estructura de carpetas definida? | ✅ Sí | En architecture.md sección 3 |
| PR-02 | ¿Están definidas las herramientas y versiones? | ✅ Sí | En test-plan.md sección 3 y architecture.md sección 14 |
| PR-03 | ¿Están definidos los comandos del proyecto? | ✅ Sí | 8 comandos en architecture.md sección 15 |
| PR-04 | ¿Existe un banco de preguntas completo? | ✅ Sí | 20 preguntas aprobadas editorialmente |
| PR-05 | ¿Está definido el banco de datos de prueba? | ⚠️ Parcial | Se mencionan los requisitos (20 preguntas, opciones, identificadores) pero no hay un banco de prueba explícito |

---

# 6. Decisiones aprobadas

| ID | Decisión | Fundamento | Documento |
|---|---|---|---|
| DA-01 | Sin backend en el MVP | Toda la lógica se ejecuta en el navegador; no hay necesidad de servidor, API ni base de datos remota. | ADR-001 |
| DA-02 | Estado de partida en memoria volátil | No se necesita persistencia; se evita almacenar respuestas personales en LocalStorage, SessionStorage, IndexedDB o cookies. | ADR-002 |
| DA-03 | PWA con `generateSW` | Las necesidades offline se cubren con precache de recursos estáticos; no se necesita un Service Worker personalizado. | ADR-003 |
| DA-04 | Arquitectura modular (Domain / App / Data / UI) | Separación de responsabilidades para facilitar pruebas, mantenimiento y evolución. | architecture.md |
| DA-05 | `pendingOptionId` como nombre único de propiedad | Coherencia en el modelo de datos, acciones y reglas. No se usarán nombres alternativos. | architecture.md |
| DA-06 | Sin framework de componentes (sin React) | TypeScript nativo y API DOM son suficientes para el alcance del MVP. | architecture.md |
| DA-07 | Evaluación inmediata de adivinanzas | Al seleccionar una opción en fase de adivinanza se registra y evalúa al instante, sin confirmación previa. | requirements.md, architecture.md |
| DA-08 | Actualización controlada de PWA | No se fuerza una recarga durante una partida activa. La nueva versión se aplica desde la pantalla inicial o al finalizar. | ADR-003, architecture.md |
| DA-09 | Banco de preguntas estático y fijo | 20 preguntas, 5 categorías, sin aleatorización en el MVP. Mismo orden para ambos participantes. | requirements.md, question-bank.md |
| DA-10 | Sin historial ni estadísticas | Los datos de la partida se pierden al recargar o cerrar la aplicación. No hay almacenamiento persistente. | ADR-002 |

---

# 7. Limitaciones conocidas

| ID | Limitación | Impacto | Mitigación |
|---|---|---|---|
| L-01 | Las respuestas se pierden al recargar la página | El participante debe comenzar una nueva partida. | Documentado en requisitos y ADR-002. Se asume como comportamiento deliberado. |
| L-02 | Sin soporte multidispositivo | Ambos participantes deben usar el mismo dispositivo. | Las pantallas de transición facilitan el intercambio del dispositivo. |
| L-03 | Sin historial de partidas | No se pueden consultar resultados anteriores. | Funcionalidad excluida del MVP; puede incorporarse en futuras versiones. |
| L-04 | Sin autenticación ni separación de usuarios | Cualquier persona con el dispositivo puede iniciar o continuar una partida. | El juego está diseñado para un uso informal en pareja; no se necesita autenticación. |
| L-05 | La preparación offline inicial requiere conexión | La primera carga necesita HTTPS/ internet para descargar los recursos. | Es una condición necesaria de las PWA; después de la preparación funciona sin conexión. |
| L-06 | Sin aleatorización de preguntas | El orden es fijo; dos partidas consecutivas presentan las mismas preguntas en el mismo orden. | Decisión deliberada para el MVP; la aleatorización puede añadirse en el futuro. |
| L-07 | Los navegadores pueden eliminar la caché PWA | El funcionamiento offline depende de que el navegador conserve los recursos almacenados. | No existe control sobre la política de almacenamiento del navegador; es una limitación aceptada de las PWA. |
| L-08 | Sin pruebas en dispositivos físicos automatizadas | Playwright cubre emulación, pero no sustituye las pruebas en dispositivos reales. | El plan de pruebas reconoce esta limitación; las pruebas físicas quedan fuera del alcance automatizado. |
| L-09 | README.md pendiente de completar | Falta documentación de entrada para nuevos desarrolladores. | Se completará antes de la primera publicación. |

---

# 8. Condiciones pendientes

| ID | Condición | Requisito | Prioridad | Previsto |
|---|---|---|---|---|
| CP-01 | Redactar README.md | Contenido mínimo: descripción, tecnologías, comandos, enlaces a documentación. | Media | Antes de la primera publicación |
| CP-02 | Actualizar versión de architecture.md a 0.2 | Coherencia con el resto de documentos. | Baja | Antes del inicio de implementación |
| CP-03 | Crear banco de datos de prueba | 20 preguntas con respuestas predefinidas para escenarios reproducibles (mencionado en `test-plan.md` sección 4). | Alta | Antes de implementar las primeras pruebas |
| CP-04 | Resolver subdivisión OFF-002 en la matriz | Actualizar `traceability-matrix.md` para reflejar OFF-002-A y OFF-002-B. | Baja | Antes de ejecutar pruebas offline |
| CP-05 | Inicializar proyecto con `npm init` y dependencias | Crear `package.json`, instalar Vite, TypeScript, Tailwind, Vitest, Playwright, ESLint. | Alta | Inicio de implementación |
| CP-06 | Configurar Vite con plugin PWA | Instalar y configurar `vite-plugin-pwa`. | Alta | Inicio de implementación |
| CP-07 | Configurar TypeScript estricto | Asegurar comprobación de tipos estricta desde el inicio. | Alta | Inicio de implementación |

---

# 9. Decisión de aprobación

**Resultado: APROBADO para iniciar la implementación.**

La definición del proyecto es completa, coherente y verificable. Los documentos auditados cubren:

- Todos los requisitos funcionales y no funcionales del MVP.
- Un modelo de datos y unas reglas de transición sin ambigüedades.
- Un plan de pruebas con 112 pruebas planificadas (63 UNIT, 8 INT, 13 UI, 10 E2E, 3 OFF, 7 SEC, 8 RES).
- Una matriz de trazabilidad que relaciona cada criterio con sus pruebas.
- Tres decisiones arquitectónicas documentadas y aceptadas.
- Un banco de 20 preguntas aprobado editorialmente.

Los hallazgos identificados son menores o mejorables y no bloquean el inicio del desarrollo. Las condiciones pendientes están identificadas y calendarizadas.

Se recomienda comenzar la implementación siguiendo el orden definido en la arquitectura: primero el dominio (`model.ts`, `validation.ts`, `gameReducer.ts`, `scoring.ts`), después el controlador, la interfaz, la configuración PWA y, finalmente, las pruebas automatizadas.

---

# 10. Registro de aprobación

| Rol | Nombre | Fecha | Decisión | Firmado |
|---|---|---|---|---|
| Auditor | Agente de revisión | 22/12/2026 | ✅ Aprobado | — |
| Espacio para firmas adicionales | | | | |

---

**Documento generado durante la fase de discovery y validación previa a la implementación.**