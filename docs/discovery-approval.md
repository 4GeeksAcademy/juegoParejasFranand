# Discovery & Approval

**Proyecto:** JuegoParejasFranand\
**Producto:** Couple Quiz\
**Versión:** 0.6\
**Fecha:** 23/12/2026\
**Estado:** Aprobado. Discovery cerrado e implementación autorizada.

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
| Fase actual | Discovery cerrado; implementación autorizada |

---

# 2. Alcance de la auditoría

## 2.1. Documentos auditados

| Documento | Versión | Estado |
|---|---:|---|
| `README.md` | — | Redactado; instrucciones de instalación pendientes de inicialización npm |
| `docs/requirements.md` | 0.2 | Definición de requisitos |
| `docs/architecture.md` | 0.2 | Arquitectura actualizada |
| `docs/test-plan.md` | 0.4 | Plan de pruebas actualizado; pendiente de ejecución |
| `docs/traceability-matrix.md` | 0.3 | Matriz actualizada |
| `docs/question-bank.md` | 0.1 | Banco aprobado editorialmente |
| `docs/decisions/ADR-001-no-backend.md` | — | Aceptado |
| `docs/decisions/ADR-002-volatile-memory.md` | — | Aceptado |
| `docs/decisions/ADR-003-pwa-strategy.md` | — | Aceptado |

`AGENTS.md` existe en la raíz del repositorio y contiene instrucciones para agentes de desarrollo. Se considera documentación auxiliar, no un sustituto de los documentos de requisitos, arquitectura o pruebas.

## 2.2. Tipo de auditoría

- **Existencia documental:** comprobación de los documentos previstos.
- **Consistencia transversal:** revisión de referencias, versiones, modelos y decisiones entre documentos.
- **Cobertura de requisitos:** comprobación de que los criterios de aceptación y casos negativos tienen pruebas asignadas.
- **Completitud arquitectónica:** revisión del modelo de datos, acciones, transiciones, responsabilidades y módulos.
- **Preparación para implementación:** identificación de condiciones documentales y técnicas pendientes.

## 2.3. Exclusiones de la auditoría

No se considera verificado lo siguiente:

- Implementación o código fuente de la aplicación.
- Ejecución de pruebas automatizadas.
- Cobertura real de código.
- Auditoría de seguridad de dependencias instaladas.
- Funcionamiento real de la PWA en navegadores y dispositivos.
- Validación técnica de la interfaz en dispositivos físicos.

El banco de preguntas se considera aprobado editorialmente, pero esto no equivale a una validación técnica automatizada.

---

# 3. Resultado de la auditoría

## 3.1. Resumen actualizado

| Área | Estado | Observaciones |
|---|---|---|
| Documentación principal | Completa; README redactado, instrucciones de instalación pendientes de inicialización npm |
| Requisitos | Definidos | 60 criterios de aceptación |
| Casos negativos | Definidos | 18 casos negativos |
| Modelo de datos | Definido | Incluye `GameState`, `GamePhase`, `GameAnswers`, `GameGuesses`, `QuestionMetadata` y `pendingOptionId` |
| Transiciones y fases | Definidas | 8 fases y 7 acciones |
| Sistema de puntuación | Definido | Correspondencia de respuestas, puntuación y resultados |
| Banco de preguntas | Aprobado editorialmente | 20 preguntas, 4 opciones cada una y 5 categorías |
| Plan de pruebas | Definido | 117 pruebas planificadas |
| Matriz de trazabilidad | Actualizada | 60 criterios y 18 casos negativos trazados |
| Decisiones arquitectónicas | Aceptadas | 3 ADR |
| Pruebas automatizadas | No ejecutadas | Todavía no existe implementación de las pruebas |
| Preparación del entorno | Pendiente | Proyecto Vite y dependencias todavía por configurar |

## 3.2. Distribución del plan de pruebas

La comprobación del catálogo de pruebas, aislando las definiciones de los casos y excluyendo las referencias cruzadas, arroja los siguientes resultados:

| Categoría | Cantidad |
|---|---:|
| UNIT | 63 |
| INT | 9 |
| UI | 14 |
| E2E | 11 |
| OFF | 3 |
| SEC | 7 |
| RES | 10 |
| **Total** | **117** |

Los identificadores del catálogo no presentan duplicados.

**Importante:** estas cifras representan pruebas planificadas, no pruebas ejecutadas ni superadas.

## 3.3. Hallazgos críticos

No se han identificado hallazgos críticos que invaliden la definición general del MVP.

Esto no significa que la aplicación esté validada técnicamente. La validación mediante código y pruebas queda pendiente.

## 3.4. Estado de los hallazgos iniciales

| ID | Hallazgo | Documento | Estado |
|---|---|---|---|
| H-01 | README sin descripción, instrucciones ni referencias documentales suficientes. | `README.md` | Resuelto |
| H-02 | Versión de arquitectura desactualizada respecto a sus modificaciones. | `architecture.md` | Resuelto |
| H-03 | Falta una prueba específica que compruebe la ausencia de «Siguiente» durante las fases de respuesta personal. | `test-plan.md` | Resuelto |
| H-04 | Orden fijo de preguntas y opciones sin prueba específica asignada. | `test-plan.md` | Resuelto mediante E2E-011 |
| H-05 | Posible ambigüedad entre OFF-002 y sus subescenarios. | `test-plan.md` | Resuelto |
| H-06 | Trazabilidad de OFF-002 y sus subescenarios. | `traceability-matrix.md` | Resuelto |

---

# 4. Registro de hallazgos y correcciones

## 4.1. Primera revisión: H-01 a H-06

| ID | Acción o resolución | Estado |
|---|---|---|
| H-01 | Redactar un README con descripción del producto, tecnologías, instalación, comandos y enlaces a documentación. | Resuelto |
| H-02 | Actualizar la versión de `architecture.md` a 0.2. | Resuelto |
| H-03 | Se añadió cobertura explícita para los controles de respuesta personal y adivinanza. | UI-014 verifica los controles por fase y UNIT-014 rechaza la confirmación sin selección provisional. | Resuelto |
| H-04 | Incorporar una prueba que compruebe que el orden fijo de preguntas y opciones se mantiene. Se ha identificado E2E-011 para esta cobertura. | Resuelto |
| H-05 | Aclarar que OFF-002 agrupa los subescenarios OFF-002-A y OFF-002-B, sin convertirlos en identificadores independientes del catálogo. | Resuelto |
| H-06 | Mantener OFF-002 como identificador de referencia en la matriz, incluyendo la cobertura de sus dos subescenarios. | Resuelto |

## 4.2. Segunda revisión: H-07 a H-11

Durante la revisión posterior se detectaron cinco problemas adicionales:

| ID | Hallazgo | Corrección aplicada | Estado |
|---|---|---|---|
| H-07 | UNIT-039 estaba ubicado en la sección de puntuación, pero su descripción no correspondía a una comprobación del cálculo de puntos. | Se reformuló para verificar que un acierto entre las 20 preguntas aporta exactamente un punto. | Resuelto |
| H-08 | UNIT-059 mezclaba responsabilidades del dominio y del controlador. | Se separó la validación de metadatos en el dominio de la validación del banco completo en el controlador. | Resuelto |
| H-09 | Faltaba una prueba de integración para comprobar que el controlador rechaza un banco inválido. | Se incorporó INT-009. | Resuelto |
| H-10 | La matriz no reflejaba adecuadamente la cobertura de AC-009 y AC-020. | Se actualizaron las referencias a las pruebas correspondientes. | Resuelto |
| H-11 | No estaba suficientemente especificada la condición de actualización controlada de la PWA durante una partida. | Se incorporó la condición CP-08 y se mantuvo su correspondencia con ADR-003. | Resuelto documentalmente; pendiente de implementación y verificación técnica |

## 4.3. Comprobaciones específicas realizadas

Se han contrastado los siguientes elementos:

- `UNIT-039`: comprueba que un acierto aporta exactamente un punto.
- `UNIT-059`: comprueba el rechazo de metadatos inválidos en `START_GAME`.
- `INT-009`: comprueba que el controlador rechaza un banco de preguntas inválido.
- `AC-060`: referencia `UNIT-059` e `INT-009`.
- `AC-009`: referencia las pruebas de validación correspondientes.
- `AC-020`: incluye la prueba de puntuación UNIT-039.
- El catálogo contiene 117 definiciones únicas.
- OFF-002 contiene los subescenarios OFF-002-A y OFF-002-B.
- La matriz mantiene la referencia a OFF-002 sin crear identificadores independientes para esos subescenarios.

---

# 5. Lista de comprobación final

## 5.1. Requisitos

| ID | Comprobación | Estado | Observaciones |
|---|---|---|---|
| R-01 | Requisitos funcionales del MVP definidos. | Sí | 14 funcionalidades incluidas y 18 excluidas. |
| R-02 | Flujos principales, errores y límites definidos. | Sí | Documentados en requisitos y casos negativos. |
| R-03 | Criterios de aceptación definidos. | Sí | 60 criterios. |
| R-04 | Casos negativos identificados. | Sí | 18 casos. |
| R-05 | Requisitos offline definidos. | Sí | Documentados en `requirements.md`. |
| R-06 | Seguridad y privacidad definidas. | Sí | Documentadas en `requirements.md`. |
| R-07 | Responsividad y accesibilidad definidas. | Sí | Documentadas en `requirements.md`. |

## 5.2. Arquitectura

| ID | Comprobación | Estado | Observaciones |
|---|---|---|---|
| A-01 | Modelo de datos definido. | Sí | Incluye `QuestionMetadata` y metadatos en `GameState`. |
| A-02 | Fases del juego definidas. | Sí | 8 fases. |
| A-03 | Acciones y transiciones definidas. | Sí | 7 acciones discriminadas. |
| A-04 | Reglas de puntuación definidas. | Sí | Aciertos, puntuación y resultados. |
| A-05 | Dependencias entre módulos definidas. | Sí | Dependencias permitidas y prohibidas. |
| A-06 | Responsabilidades de las capas definidas. | Sí | Domain, App, Data, UI y Main. |
| A-07 | Estrategia PWA definida. | Sí | `generateSW` y actualización controlada. |
| A-08 | Política de almacenamiento definida. | Sí | Memoria volátil, sin persistencia. |

## 5.3. Pruebas

| ID | Comprobación | Estado | Observaciones |
|---|---|---|---|
| P-01 | Plan de pruebas documentado. | Sí | 117 pruebas planificadas. |
| P-02 | Pruebas unitarias del dominio definidas. | Sí | 63 UNIT. |
| P-03 | Pruebas de integración definidas. | Sí | 9 INT. |
| P-04 | Pruebas de interfaz definidas. | Sí | 14 UI. |
| P-05 | Pruebas E2E definidas. | Sí | 11 E2E. |
| P-06 | Pruebas offline definidas. | Sí | 3 OFF, con dos subescenarios dentro de OFF-002. |
| P-07 | Pruebas de seguridad definidas. | Sí | 7 SEC. |
| P-08 | Pruebas de responsividad y accesibilidad definidas. | Sí | 10 RES. |
| P-09 | Ausencia de «Siguiente» durante las respuestas personales cubierta explícitamente. | Sí | UI-014 verifica los controles por fase y UNIT-014 comprueba el rechazo de confirmación sin selección. Pruebas definidas, pendientes de ejecución. |
| P-10 | Pruebas automatizadas ejecutadas. | No | Todavía no hay implementación. |

## 5.4. Trazabilidad

| ID | Comprobación | Estado | Observaciones |
|---|---|---|---|
| T-01 | Criterios de aceptación relacionados con pruebas. | Sí | 60 criterios trazados. |
| T-02 | Casos negativos relacionados con pruebas. | Sí | 18 casos trazados. |
| T-03 | Módulos relacionados con pruebas. | Sí | Referencias documentadas en la matriz. |
| T-04 | Identificadores únicos en el catálogo de pruebas. | Sí | Verificación sin duplicados. |
| T-05 | Coherencia de OFF-002 con sus subescenarios. | Sí | OFF-002-A y OFF-002-B. |

## 5.5. Decisiones técnicas

| ID | Comprobación | Estado | Observaciones |
|---|---|---|---|
| D-01 | Decisión de no usar backend. | Sí | ADR-001 aceptado. |
| D-02 | Estado de partida en memoria volátil. | Sí | ADR-002 aceptado. |
| D-03 | Estrategia PWA definida. | Sí | ADR-003 aceptado. |
| D-04 | Decisiones documentadas y aceptadas. | Sí | 3 ADR. |

## 5.6. Preparación del proyecto

| ID | Comprobación | Estado | Observaciones |
|---|---|---|---|
| PR-01 | Estructura de carpetas definida. | Sí | Documentada en arquitectura. |
| PR-02 | Herramientas y versiones previstas. | Sí | Documentadas en arquitectura y plan de pruebas. |
| PR-03 | Comandos previstos del proyecto. | Sí | Documentados en arquitectura. |
| PR-04 | Banco de preguntas completo. | Sí | 20 preguntas aprobadas editorialmente. |
| PR-05 | Fixtures para pruebas reproducibles. | Parcial | Se ha definido su ubicación y necesidad, pero los archivos de fixtures todavía deben crearse durante la implementación de las pruebas. |
| PR-06 | README informativo. | Sí | README redactado. Pendiente de completar instrucciones de instalación tras inicializar el proyecto npm. |

---

# 6. Decisiones aprobadas

| ID | Decisión | Fundamento | Documento |
|---|---|---|---|
| DA-01 | Sin backend en el MVP. | La lógica se ejecuta en el navegador; no se necesita servidor ni base de datos remota. | ADR-001 |
| DA-02 | Estado de partida en memoria volátil. | No se necesita persistencia de respuestas personales. | ADR-002 |
| DA-03 | PWA mediante `generateSW`. | El precache de recursos estáticos cubre las necesidades offline previstas. | ADR-003 |
| DA-04 | Arquitectura modular Domain / App / Data / UI. | Separación de responsabilidades y facilidad de mantenimiento. | architecture.md |
| DA-05 | `pendingOptionId` como nombre único de propiedad. | Coherencia del modelo de datos y las acciones. | architecture.md |
| DA-06 | Sin framework de componentes. | TypeScript nativo y API DOM son suficientes para el MVP. | architecture.md |
| DA-07 | Evaluación inmediata de adivinanzas. | La selección se registra y evalúa sin confirmación previa. | requirements.md, architecture.md |
| DA-08 | Actualización controlada de la PWA. | No se fuerza una recarga durante una partida activa. | ADR-003, architecture.md |
| DA-09 | Banco de preguntas estático y fijo. | 20 preguntas, 5 categorías y sin aleatorización en el MVP. | requirements.md, question-bank.md |
| DA-10 | Sin historial ni estadísticas persistentes. | Los datos se pierden al recargar o cerrar la aplicación. | ADR-002 |

---

# 7. Limitaciones conocidas

| ID | Limitación | Impacto | Mitigación |
|---|---|---|---|
| L-01 | Las respuestas se pierden al recargar. | Es necesario comenzar otra partida. | Comportamiento deliberado documentado en ADR-002. |
| L-02 | Sin soporte multidispositivo. | Ambos participantes comparten dispositivo. | Pantallas de transición para facilitar el intercambio. |
| L-03 | Sin historial de partidas. | No se consultan resultados anteriores. | Funcionalidad excluida del MVP. |
| L-04 | Sin autenticación. | No existe separación de usuarios. | Adecuado para el uso informal previsto. |
| L-05 | La primera carga requiere conexión. | No puede utilizarse offline antes de descargar los recursos. | Comportamiento habitual de una PWA. |
| L-06 | Sin aleatorización. | Las preguntas aparecen siempre en el mismo orden. | Decisión deliberada para el MVP. |
| L-07 | El navegador puede eliminar la caché. | Puede perderse la disponibilidad offline. | Limitación inherente al almacenamiento gestionado por el navegador. |
| L-08 | Sin pruebas automatizadas en dispositivos físicos. | La emulación no sustituye completamente a dispositivos reales. | Se contempla validación manual posterior. |
| L-09 | Sin instrucciones de instalación y ejecución verificables. | El proyecto npm no está inicializado; no pueden ejecutarse los comandos de instalación y desarrollo. | Se documentarán tras la configuración inicial del proyecto. |

---

# 8. Condiciones pendientes

Las condiciones se dividen entre tareas documentales y tareas de implementación. No deben confundirse con defectos de la definición arquitectónica.

## 8.1. Pendientes documentales

No quedan condiciones documentales previas pendientes. CP-01 (README) y CP-02 (cobertura de controles) se han resuelto.

## 8.2. Pendientes de implementación

| ID | Condición | Prioridad | Momento previsto |
|---|---|---|---|
| CP-03 | Crear fixtures de prueba reproducibles. | Alta | Antes de implementar las primeras pruebas automatizadas. |
| CP-04 | Inicializar el proyecto y sus dependencias. | Alta | Inicio de implementación. |
| CP-05 | Configurar Vite y TypeScript. | Alta | Inicio de implementación. |
| CP-06 | Configurar Tailwind CSS 4. | Alta | Inicio de implementación. |
| CP-07 | Configurar Vitest, Playwright y ESLint. | Alta | Durante la preparación del entorno de pruebas. |
| CP-08 | Configurar `vite-plugin-pwa` y `generateSW`. | Alta | Durante la configuración de Vite. |
| CP-09 | Implementar y verificar la actualización controlada de la PWA. | Alta | Durante la implementación PWA; sin interrumpir partidas activas. |
| CP-10 | Ejecutar las pruebas automatizadas planificadas. | Alta | A medida que se implemente cada módulo. |
| CP-11 | Realizar validaciones manuales en dispositivos físicos. | Media | Antes de la primera publicación. |

La resolución de CP-03 a CP-11 corresponde a la fase de implementación y validación técnica. Su estado pendiente no significa que la arquitectura esté incompleta.

---

# 9. Decisión de aprobación

**Resultado: APROBADO. Fase Discovery cerrada e implementación autorizada.**

El propietario del proyecto ha ratificado formalmente la documentación y autorizado el inicio de la implementación el 23/12/2026.

La aprobación comprende la definición funcional, la arquitectura propuesta, el banco de preguntas, las decisiones arquitectónicas y el plan de pruebas.

Esta aprobación no implica que el código esté implementado ni que las pruebas técnicas hayan sido ejecutadas o superadas.

Las condiciones CP-03 a CP-11 corresponden a la fase de implementación y validación técnica.

---

# 10. Registro de aprobación

| Rol | Nombre | Fecha | Decisión |
|---|---|---|---|
| Revisión documental | Asistente de revisión | 23/12/2026 | Revisión completada |
| Aprobación del proyecto | Propietario del proyecto | 23/12/2026 | Ratificado. Discovery cerrado e implementación autorizada |
---

# 11. Historial de revisiones

| Versión | Fecha | Cambios |
|---|---|---|
| 0.2 | 22/12/2026 | Primera versión del registro de auditoría y aprobación. |
| 0.3 | 23/12/2026 | Actualización de versiones documentales, cifras de requisitos y pruebas, registro de H-01 a H-11, correcciones de trazabilidad y separación de pendientes documentales y de implementación. |
| 0.4 | 23/12/2026 | Cierre de H-01 (README redactado), H-03 (cobertura UI-014 + UNIT-014) y CP-01 (README). Actualización de PR-06, L-09 y apartado 9. Sin condiciones documentales pendientes. |
| 0.5 | 23/12/2026 | Ratificación formal del propietario del proyecto. Cierre de Discovery y autorización de inicio de implementación. |
| 0.6 | 23/12/2026 | Reconciliación final del registro de auditoría con la ratificación del Discovery, el README actualizado y las versiones vigentes de los documentos. |