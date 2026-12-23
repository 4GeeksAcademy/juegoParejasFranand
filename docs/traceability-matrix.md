
# Traceability-Matrix.md

**Proyecto:** JuegoParejasFranand\
**Producto:** Couple Quiz\
**Versión:** 0.3\
**Fecha:** 23/12/2026\
**Estado:** Cobertura documental revisada, pendiente de ejecución de las pruebas.

---

# 1. Objetivo

Este documento establece la relación entre los requisitos del producto y las pruebas definidas en `test-plan.md`.

Su objetivo es garantizar que:

- Cada criterio de aceptación tiene pruebas asociadas.
- Cada caso negativo dispone de una prueba identificada.
- Las pruebas utilizadas están definidas en el plan de pruebas.
- Los cambios de requisitos se reflejan en las pruebas.
- Ningún requisito importante queda sin cobertura.

La matriz constituye el índice de trazabilidad del MVP.

---

# 2. Convenciones

## 2.1. Identificadores de requisitos

| Prefijo | Significado |
|---|---|
| AC | Criterio de aceptación |
| NEG | Caso negativo |

## 2.2. Identificadores de pruebas

| Prefijo | Tipo |
|---|---|
| UNIT | Prueba unitaria |
| INT | Prueba de integración |
| UI | Prueba de interfaz |
| E2E | Prueba de extremo a extremo |
| OFF | Prueba offline |
| SEC | Prueba de seguridad |
| RES | Prueba de responsividad y accesibilidad |

## 2.3. Documentos relacionados

- `requirements.md`
- `architecture.md`
- `test-plan.md`
- `question-bank.md`

Los identificadores de esta matriz deberán coincidir exactamente con los definidos en `test-plan.md`.

---

# 3. Matriz de trazabilidad de criterios de aceptación

## 3.1. Inicio e identificación

| Criterio | Pruebas asociadas | Cobertura |
|---|---|---|
| AC-001 | UI-001, E2E-001 | Inicio de aplicación |
| AC-002 | UI-002 | Introducción de nombres |
| AC-003 | UI-002, E2E-002 | Nombres opcionales |
| AC-004 | UNIT-055, E2E-002 | Valores predeterminados |
| AC-005 | UI-003 | Identificación visual |
| AC-006 | UNIT-055 | Normalización de nombres |
| AC-007 | UNIT-056, UNIT-057 | Límites de longitud |
| AC-008 | UNIT-013, INT-001, UNIT-045 | Inicialización limpia |
| AC-060 | UNIT-059, INT-009 | Rechazo de bancos inválidos |

## 3.2. Preguntas y respuestas personales

| Criterio | Pruebas asociadas | Cobertura |
|---|---|---|
| AC-009 | UNIT-001, UNIT-002, UNIT-003, UNIT-059 | Número de preguntas |
| AC-010 | UNIT-001, UNIT-007, UNIT-008, UI-004 | Cuatro opciones |
| AC-011 | UI-005 | Una pregunta visible |
| AC-012 | UI-006 | Selección de opciones |
| AC-013 | UNIT-047 | Selección provisional modificable |
| AC-014 | UNIT-014, UI-014 | Bloqueo de avance sin selección |
| AC-015 | UNIT-015, UNIT-046, INT-003, UI-014 | Registro de respuestas |
| AC-016 | UNIT-062 | Inmutabilidad de respuestas confirmadas |
| AC-017 | UI-007 | Indicador de progreso |

## 3.3. Adivinanzas y evaluación automática

| Criterio | Pruebas asociadas | Cobertura |
|---|---|---|
| AC-018 | UNIT-018, UNIT-019, UNIT-020 | Condición de inicio de adivinanzas de B |
| AC-019 | UNIT-060 | Comparación de respuestas |
| AC-020 | UNIT-030, UNIT-033, UNIT-039 | Suma de puntos por acierto |
| AC-021 | UNIT-031, UNIT-034 | Ausencia de puntos por fallo |
| AC-022 | UI-008 | Feedback verde |
| AC-023 | UI-009 | Feedback rojo y verde |
| AC-024 | RES-007 | Indicadores independientes del color |
| AC-025 | UI-012 | Bloqueo de opciones evaluadas |
| AC-026 | UNIT-022, UNIT-043 | Prevención de duplicados |
| AC-027 | UNIT-051, UI-014 | Bloqueo de avance sin adivinanza |
| AC-028 | UNIT-024, UNIT-025, UNIT-063 | Condición de inicio de adivinanzas de A |

## 3.4. Transiciones

| Criterio | Pruebas asociadas | Cobertura |
|---|---|---|
| AC-029 | UNIT-018, UI-010 | Transición después de respuestas de A |
| AC-030 | UI-010 | Protección visual de respuestas |
| AC-031 | UNIT-023, INT-006 | Inicio de respuestas de B |
| AC-032 | UNIT-024, UI-010 | Transición después de respuestas de B |
| AC-033 | UNIT-026 | Finalización de la partida |

## 3.5. Resultados

| Criterio | Pruebas asociadas | Cobertura |
|---|---|---|
| AC-034 | UI-011, E2E-001 | Presentación de ambas puntuaciones |
| AC-035 | UNIT-030, UNIT-031, UNIT-033, UNIT-034 | Correspondencia de puntuaciones |
| AC-036 | UNIT-038 | Porcentajes |
| AC-037 | UNIT-035, UNIT-036 | Identificación del ganador |
| AC-038 | UNIT-037, E2E-007 | Empate |
| AC-039 | E2E-008 | Nueva partida |
| AC-040 | UNIT-028, UNIT-045, E2E-008 | Limpieza de datos anteriores |

## 3.6. Offline, almacenamiento y seguridad

| Criterio | Pruebas asociadas | Cobertura |
|---|---|---|
| AC-041 | OFF-001 | Preparación offline |
| AC-042 | OFF-002 | Partida sin conexión |
| AC-043 | SEC-001 | Independencia de servicios externos |
| AC-044 | SEC-002 | Ausencia de transmisión de respuestas |
| AC-045 | SEC-003 | Ausencia de almacenamiento persistente |
| AC-046 | SEC-004 | Pérdida de partida tras recarga |
| AC-047 | SEC-005 | Ausencia de secretos |
| AC-048 | SEC-006 | Prevención de inyección HTML |
| AC-049 | SEC-007 | Auditoría de dependencias |
| AC-050 | OFF-003 | Actualizaciones controladas |

## 3.7. Responsividad y accesibilidad

| Criterio | Pruebas asociadas | Cobertura |
|---|---|---|
| AC-051 | RES-001 | Móviles pequeños |
| AC-052 | RES-002 | Móviles estándar y grandes |
| AC-053 | RES-003 | Tablets y ordenadores |
| AC-054 | RES-004 | Ausencia de desbordamientos |
| AC-055 | RES-005 | Tamaño de botones |
| AC-056 | RES-006 | Textos largos |
| AC-057 | RES-007 | Indicadores de estado accesibles |
| AC-058 | RES-008 | Navegación por teclado |
| AC-059 | E2E-011 | Orden fijo de preguntas y opciones |

---

# 4. Matriz de trazabilidad de casos negativos

| Caso negativo | Prueba asociada | Resultado esperado |
|---|---|---|
| NEG-01 | UNIT-002 | Banco de 19 preguntas rechazado. |
| NEG-02 | UNIT-003 | Banco de 21 preguntas rechazado. |
| NEG-03 | UNIT-007 | Pregunta con tres opciones rechazada. |
| NEG-04 | UNIT-008 | Pregunta con cinco opciones rechazada. |
| NEG-05 | UNIT-004 | Pregunta sin identificador rechazada. |
| NEG-06 | UNIT-005 | Identificadores de preguntas duplicados rechazados. |
| NEG-07 | UNIT-010 | Identificadores de opciones duplicados rechazados. |
| NEG-08 | UNIT-011 | Opción vacía rechazada. |
| NEG-09 | UNIT-020 | B no puede adivinar antes de tiempo. |
| NEG-10 | UNIT-027 | No se puede finalizar una fase incompleta. |
| NEG-11 | UNIT-061 | Opción inexistente rechazada. |
| NEG-12 | UNIT-022, UNIT-043 | No se duplican registros ni puntos. |
| NEG-13 | E2E-010 | Las pulsaciones repetidas no duplican operaciones. |
| NEG-14 | UNIT-062 | Las respuestas confirmadas no se modifican. |
| NEG-15 | SEC-004 | Recarga sin recuperación de la partida. |
| NEG-16 | OFF-002 | La partida continúa sin conexión. |
| NEG-17 | SEC-006 | El contenido malicioso se representa como texto. |
| NEG-18 | RES-010 | Interfaz utilizable en pantalla de 280 px. |

---

# 5. Cobertura de los módulos del programa

Esta sección relaciona los futuros módulos de implementación con las pruebas que deberán ejecutarse cuando se modifiquen.

| Módulo | Pruebas relacionadas |
|---|---|
| `domain/validation.ts` | UNIT-001 a UNIT-012, UNIT-055 a UNIT-059 |
| `domain/gameReducer.ts` | UNIT-013 a UNIT-029, UNIT-041 a UNIT-063 |
| `domain/scoring.ts` | UNIT-030 a UNIT-040, UNIT-044 |
| `app/gameController.ts` | INT-001 a INT-009 |
| `data/questions.ts` | UNIT-001, UNIT-004 a UNIT-012, UNIT-058, UNIT-059 |
| `ui/renderApp.ts` | UI-001 a UI-013 |
| `ui/screens/` | UI-001 a UI-014, E2E-001 a E2E-011 |
| `ui/screens/questionScreen.ts` | UI-014 |
| E2E y banco de preguntas | E2E-011 |
| `ui/components/` | UI-004 a UI-009, UI-012, UI-013, RES-001 a RES-010 |
| Configuración PWA | OFF-001 a OFF-003 |
| Integridad y seguridad | SEC-001 a SEC-007 |

La relación es orientativa para seleccionar las pruebas de regresión; no sustituye la cobertura de requisitos.

---

# 6. Reglas de actualización

Cuando se modifique un requisito:

1. Identificar su código `AC` o `NEG`.
2. Consultar las pruebas asociadas.
3. Analizar qué pruebas necesitan cambios.
4. Revisar si aparecen nuevos casos negativos.
5. Actualizar `test-plan.md`.
6. Actualizar esta matriz.
7. Comprobar la coherencia con `architecture.md`.

Los identificadores existentes se mantendrán siempre que su significado siga vigente.

Los identificadores eliminados no deberán reutilizarse para requisitos diferentes.

---

# 7. Estados de validación

La matriz utilizará los siguientes estados:

| Estado | Significado |
|---|---|
| `NOT_IMPLEMENTED` | Funcionalidad todavía no implementada. |
| `NOT_TESTED` | Prueba todavía no ejecutada. |
| `PASSED` | Prueba ejecutada y superada. |
| `FAILED` | Prueba ejecutada y fallida. |
| `BLOCKED` | Prueba pendiente por una dependencia o bloqueo. |
| `NOT_APPLICABLE` | Prueba no aplicable, con justificación. |

En la versión inicial todos los criterios y pruebas estarán en estado `NOT_TESTED`, puesto que todavía no existe implementación.

La matriz no acredita que el programa funcione: acredita que existe un plan de cobertura para comprobarlo.

---

# 8. Condiciones de aprobación

La trazabilidad documental se considerará completa cuando:

- Los 58 criterios de aceptación estén representados.
- Los 18 casos negativos estén representados.
- Todos los identificadores utilizados existan en `test-plan.md`.
- No existan pruebas sin una finalidad definida.
- Los cambios de requisitos estén reflejados en la matriz.
- No existan contradicciones entre requisitos y pruebas.

La cobertura de ejecución se considerará completa únicamente después de implementar y ejecutar todas las pruebas aplicables.

---

# 9. Estado del documento

**Versión:** 0.2\
**Estado:** Matriz de trazabilidad consolidada, pendiente de validación mediante ejecución.

Este documento forma parte de la especificación de calidad del MVP y deberá mantenerse sincronizado con los requisitos y el plan de pruebas.
