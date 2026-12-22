
# Test-Plan.md

**Proyecto:** JuegoParejasFranand  
**Nombre provisional:** Couple Quiz  
**Versión:** 0.1  
**Fecha:** 22/12/2026  
**Estado:** Borrador para revisión  
**Tipo:** Plan de pruebas y validación.

---

# 1. Objetivo del documento

Este documento define la estrategia de pruebas que se utilizará para comprobar que la aplicación cumple los requisitos funcionales, no funcionales y técnicos establecidos en `requirements.md` y `architecture.md`.

Su objetivo es detectar errores antes, durante y después de la implementación.

Las pruebas deberán verificar tanto el funcionamiento esperado como el comportamiento de la aplicación ante acciones incorrectas, datos inválidos y situaciones límite.

El desarrollo no se considerará terminado hasta que se hayan ejecutado y superado las pruebas correspondientes.

## 1.1. Objetivos específicos

- Validar las reglas del juego.
- Comprobar la integridad de los datos.
- Verificar las transiciones entre fases.
- Validar los cálculos de puntuación.
- Detectar errores en la interfaz.
- Comprobar el funcionamiento en dispositivos móviles.
- Verificar la independencia de conexión a internet.
- Detectar posibles vulnerabilidades.
- Comprobar la ausencia de almacenamiento persistente de respuestas.
- Evitar regresiones cuando se modifique el código.

## 1.2. Documentos de referencia

| Documento | Relación |
|---|---|
| `requirements.md` | Define qué debe cumplir el producto. |
| `architecture.md` | Define cómo se construirá el producto. |
| `test-plan.md` | Define cómo se comprobará su funcionamiento. |

Los identificadores de criterios de aceptación `AC-001` a `AC-058` deberán mantenerse sincronizados con `requirements.md`.

Los identificadores de casos negativos `NEG-01` a `NEG-18` también deberán conservarse.

---

# 2. Estrategia general de pruebas

Se seguirá una estrategia de pruebas progresiva, comenzando por el núcleo lógico y avanzando hacia la interfaz completa.

No se desarrollará toda la aplicación para probarla únicamente al final.

Las pruebas deberán acompañar al desarrollo desde sus primeras etapas.

## 2.1. Niveles de pruebas

### Nivel 1. Pruebas unitarias

**Herramienta:** Vitest.

Comprobarán funciones y módulos individuales sin necesidad de ejecutar toda la aplicación.

Se utilizarán principalmente para:

- Validación del banco de preguntas.
- Validación de identificadores.
- Reglas de transición.
- Registro de respuestas.
- Registro de adivinanzas.
- Comparación de respuestas.
- Cálculo de puntuaciones.
- Rechazo de acciones inválidas.

El dominio deberá poder probarse independientemente de la interfaz gráfica.

### Nivel 2. Pruebas de integración

**Herramientas:** Vitest y dobles de prueba cuando sean necesarios.

Comprobarán la interacción entre diferentes módulos.

Se validarán:

- Comunicación entre controlador y dominio.
- Actualización del estado.
- Correspondencia entre estado y pantalla solicitada.
- Registro de respuestas.
- Evaluación de adivinanzas.
- Recuperación de resultados derivados.

No se incorporará una biblioteca adicional de pruebas de DOM salvo que resulte necesaria.

### Nivel 3. Pruebas de extremo a extremo (E2E)

**Herramienta:** Playwright.

Se ejecutará la aplicación en un navegador real controlado por Playwright.

Se comprobarán los recorridos completos del usuario:

- Inicio.
- Introducción de nombres.
- Respuestas de A.
- Adivinanzas de B.
- Respuestas de B.
- Adivinanzas de A.
- Resultados.
- Nueva partida.

También se comprobarán interacciones, botones, pantallas y navegación.

### Nivel 4. Pruebas de responsividad

**Herramienta:** Playwright y dispositivos físicos.

Se comprobará el comportamiento en diferentes tamaños de pantalla y orientaciones.

### Nivel 5. Pruebas offline

**Herramientas:** Playwright y pruebas manuales.

Se verificará:

- Primera carga con conexión.
- Preparación de la caché.
- Registro del Service Worker.
- Apertura sin conexión.
- Funcionamiento completo de una partida sin conexión.
- Actualizaciones de recursos.

### Nivel 6. Pruebas de seguridad

**Herramientas:** pruebas automatizadas, ESLint, auditorías de dependencias y revisión manual.

Se comprobarán:

- Entradas maliciosas.
- Inyección HTML.
- Ejecución de JavaScript no autorizado.
- Dependencias vulnerables.
- Exposición de datos.
- Acciones incompatibles con el estado del juego.
- Ausencia de secretos en el repositorio y en la compilación.

---

# 3. Entorno de pruebas

## 3.1. Herramientas previstas

| Herramienta | Uso |
|---|---|
| TypeScript Compiler | Comprobación de tipos. |
| Vitest | Pruebas unitarias. |
| Playwright | Pruebas E2E. |
| Vite | Servidor de desarrollo y producción. |
| ESLint | Análisis estático. |
| npm audit | Auditoría de dependencias. |
| Git | Control de versiones. |
| GitHub | Conservación del código y documentación. |

## 3.2. Entornos de ejecución

Se diferenciarán tres entornos:

**Desarrollo**

Aplicación ejecutada mediante el servidor de desarrollo de Vite.

Se utilizará para desarrollar funcionalidades y realizar comprobaciones rápidas.

**Preproducción**

Aplicación construida mediante Vite y servida mediante el servidor de previsualización.

Se utilizará para comprobar el resultado real de la compilación.

**Producción**

Versión desplegada y accesible mediante HTTPS.

Se utilizará para comprobar el comportamiento de la PWA en condiciones reales.

Las pruebas relacionadas con Service Worker y caché deberán realizarse sobre una aplicación compilada, no depender exclusivamente del servidor de desarrollo.

## 3.3. Navegadores y dispositivos

La compatibilidad definitiva deberá concretarse antes de la validación final.

Como referencia inicial se utilizarán:

| Entorno | Configuración |
|---|---|
| Escritorio | Google Chrome o Chromium |
| Móvil Android | Chrome |
| Móvil iOS | Safari, sujeto a validación de PWA |
| Tablet | Navegador móvil compatible |
| Ordenador | Pantalla de resolución amplia |

Playwright permitirá automatizar buena parte de las comprobaciones, pero no sustituirá las pruebas en dispositivos físicos.

---

# 4. Datos de prueba

Para conseguir resultados reproducibles, utilizaremos datos de prueba controlados y distintos del banco definitivo de preguntas.

## 4.1. Banco de preguntas de prueba

Se preparará un banco específico para las pruebas.

Características:

- 20 preguntas.
- Cuatro opciones por pregunta.
- Identificadores únicos.
- Textos válidos.
- Respuestas conocidas de antemano.

El banco de pruebas permitirá generar diferentes escenarios sin modificar el banco real del juego.

## 4.2. Escenarios de respuestas

Se utilizarán, como mínimo, estos escenarios:

| Escenario | Aciertos de A | Aciertos de B |
|---|---:|---:|
| Ambos aciertan todo | 20 | 20 |
| Ambos fallan todo | 0 | 0 |
| A gana | 15 | 12 |
| B gana | 9 | 17 |
| Empate parcial | 10 | 10 |
| A acierta todo y B nada | 20 | 0 |
| A nada y B todo | 0 | 20 |

Esto permitirá comprobar tanto los cálculos como la identificación correcta del ganador.

## 4.3. Datos de identificación

Se probarán:

- Nombres normales.
- Campos vacíos.
- Nombres con espacios iniciales y finales.
- Nombres repetidos.
- Nombres de 24 caracteres.
- Nombres que excedan los 24 caracteres.
- Nombres con caracteres especiales.
- Nombres con contenido HTML potencialmente malicioso.

---

# 5. Pruebas unitarias

Las pruebas unitarias se organizarán por módulos del dominio.

## 5.1. Validación del banco de preguntas

Archivo previsto: `validation.test.ts`.

| ID | Entrada | Resultado esperado |
|---|---|---|
| UNIT-001 | Banco válido de 20 preguntas | Validación correcta. |
| UNIT-002 | Banco con 19 preguntas | Validación rechazada. |
| UNIT-003 | Banco con 21 preguntas | Validación rechazada. |
| UNIT-004 | Pregunta sin identificador | Validación rechazada. |
| UNIT-005 | Preguntas con identificadores duplicados | Validación rechazada. |
| UNIT-006 | Pregunta sin enunciado | Validación rechazada. |
| UNIT-007 | Pregunta con tres opciones | Validación rechazada. |
| UNIT-008 | Pregunta con cinco opciones | Validación rechazada. |
| UNIT-009 | Opción sin identificador | Validación rechazada. |
| UNIT-010 | Opciones con identificadores duplicados | Validación rechazada. |
| UNIT-011 | Opción con texto vacío | Validación rechazada. |
| UNIT-012 | Opciones con textos duplicados | Validación rechazada. |

## 5.2. Gestión de transiciones

Archivo previsto: `gameReducer.test.ts`.

Se comprobarán las transiciones válidas y las acciones prohibidas.

| ID | Situación | Resultado esperado |
|---|---|---|
| UNIT-013 | Iniciar partida desde `idle` | Pasa a `answering_A`. |
| UNIT-014 | Confirmar respuesta sin selección | Acción rechazada. |
| UNIT-015 | Confirmar respuesta válida | Respuesta registrada. |
| UNIT-016 | Intentar confirmar fuera de fase personal | Acción rechazada. |
| UNIT-017 | Completar las primeras 19 preguntas de A | Permanece en `answering_A`. |
| UNIT-018 | Completar pregunta 20 de A | Pasa a `handoff_to_B`. |
| UNIT-019 | Comenzar transición hacia B | Pasa a `guessing_A_by_B`. |
| UNIT-020 | Intentar adivinar sin respuestas de A | Acción rechazada. |
| UNIT-021 | Enviar una adivinanza válida | Adivinanza registrada. |
| UNIT-022 | Intentar repetir una adivinanza | Acción rechazada. |
| UNIT-023 | Completar 20 adivinanzas de B | Pasa a `answering_B`. |
| UNIT-024 | Completar respuestas de B | Pasa a `handoff_to_A`. |
| UNIT-025 | Comenzar transición hacia A | Pasa a `guessing_B_by_A`. |
| UNIT-026 | Completar adivinanzas de A | Pasa a `finished`. |
| UNIT-027 | Intentar finalizar anticipadamente | Acción rechazada. |
| UNIT-028 | Iniciar una nueva partida | Estado reiniciado. |
| UNIT-029 | Ejecutar una acción incompatible con la fase | Estado sin modificaciones. |

Las pruebas deberán verificar también que las acciones inválidas no alteren accidentalmente otras propiedades del estado.

## 5.3. Cálculo de puntuaciones

Archivo previsto: `scoring.test.ts`.

| ID | Situación | Resultado esperado |
|---|---|---|
| UNIT-030 | 20 coincidencias de A | 20 puntos. |
| UNIT-031 | 20 fallos de A | 0 puntos. |
| UNIT-032 | 10 coincidencias de A | 10 puntos. |
| UNIT-033 | 20 coincidencias de B | 20 puntos. |
| UNIT-034 | 20 fallos de B | 0 puntos. |
| UNIT-035 | 15 coincidencias frente a 12 | Ganador A. |
| UNIT-036 | 9 coincidencias frente a 17 | Ganador B. |
| UNIT-037 | 10 coincidencias frente a 10 | Empate. |
| UNIT-038 | Calcular porcentajes | Porcentaje correcto. |
| UNIT-039 | Modificar una adivinanza antes de registrarla | Puntuación coherente con los datos definitivos. |
| UNIT-040 | Datos incompletos | No se generan resultados finales válidos. |

## 5.4. Inmutabilidad y consistencia

| ID | Situación | Resultado esperado |
|---|---|---|
| UNIT-041 | Actualizar el estado | El estado anterior no se modifica. |
| UNIT-042 | Acción rechazada | Se conserva el estado anterior. |
| UNIT-043 | Registrar dos respuestas en una misma pregunta | La duplicidad se rechaza. |
| UNIT-044 | Calcular resultados sin alterar respuestas | Las estructuras originales permanecen intactas. |
| UNIT-045 | Reiniciar partida | Se crean estructuras nuevas y vacías. |


## 5.5. Pruebas de comportamiento temporal

Archivo previsto: `gameReducer.test.ts`.

| ID | Situación | Resultado esperado |
|---|---|---|
| UNIT-046 | Confirmar una respuesta personal | Registra la respuesta y avanza. |
| UNIT-047 | Cambiar una selección provisional | Conserva únicamente la última selección. |
| UNIT-048 | Registrar una adivinanza | El índice permanece sin cambios. |
| UNIT-049 | Mostrar feedback después de adivinar | El resultado permanece disponible. |
| UNIT-050 | Continuar después del feedback | Avanza exactamente una pregunta. |
| UNIT-051 | Continuar sin haber adivinado | Acción rechazada. |
| UNIT-052 | Completar la última adivinanza | Transición correcta después de CONTINUE. |
| UNIT-053 | Cambiar de fase | El índice se reinicia a cero. |
| UNIT-054 | Acceder a un índice fuera del intervalo | Acción rechazada. |

## 5.6. Pruebas adicionales de datos

Archivo previsto: `validation.test.ts`.

| ID | Situación | Resultado esperado |
|---|---|---|
| UNIT-055 | Nombre vacío después de normalizar | Se aplica nombre predeterminado. |
| UNIT-056 | Nombre de 24 caracteres | Aceptado. |
| UNIT-057 | Nombre de más de 24 caracteres | Rechazado. |
| UNIT-058 | Opciones con texto duplicado | Validación rechazada. |
| UNIT-059 | Banco de preguntas inválido al iniciar | No se inicia la partida. |



# 6. Pruebas de integración

Comprobarán la relación entre el controlador, el dominio y la representación de la aplicación.

## 6.1. Integración del controlador

| ID | Acción | Resultado esperado |
|---|---|---|
| INT-001 | Iniciar una partida | Estado e interfaz muestran el inicio de la ronda de A. |
| INT-002 | Seleccionar una respuesta | La interfaz refleja la selección provisional. |
| INT-003 | Confirmar una respuesta | El controlador registra la respuesta y avanza. |
| INT-004 | Enviar una adivinanza | Se registra la elección y se obtiene el resultado. |
| INT-005 | Acción rechazada por el dominio | La interfaz conserva el estado anterior. |
| INT-006 | Cambiar de fase | Se solicita la pantalla correspondiente. |
| INT-007 | Completar una partida | El controlador proporciona los resultados correctos. |
| INT-008 | Nueva partida | El controlador genera un estado inicial limpio. |

## 6.2. Integridad visual y estado

Se comprobará que:

- La pregunta mostrada coincide con `currentQuestionIndex`.
- Las opciones corresponden a la pregunta activa.
- El progreso representa la fase actual.
- Los botones reflejan los estados habilitados y deshabilitados.
- Las respuestas confirmadas no pueden volver a modificarse.
- Los resultados mostrados coinciden con los cálculos del dominio.

La interfaz no deberá calcular puntuaciones por su cuenta.

---

# 7. Pruebas de extremo a extremo (E2E)

Archivo previsto: `completeGame.spec.ts`.

Se utilizará Playwright para ejecutar partidas completas.

## 7.1. E2E-001: partida completa con nombres personalizados

**Objetivo:** comprobar el flujo normal completo.

Preparación:

- Abrir la aplicación.
- Introducir un nombre para A.
- Introducir un nombre para B.

Ejecución:

1. Iniciar partida.
2. A responde las 20 preguntas.
3. Comprobar la transición.
4. B adivina las 20 respuestas de A.
5. B responde las 20 preguntas.
6. Comprobar la transición.
7. A adivina las 20 respuestas de B.
8. Llegar a resultados.

Resultado esperado:

- No se permite saltarse ninguna fase.
- Los participantes aparecen identificados correctamente.
- Las respuestas se corresponden con sus participantes.
- Las puntuaciones coinciden con el escenario preparado.
- Se muestra correctamente el ganador o empate.

## 7.2. E2E-002: partida sin nombres

**Objetivo:** comprobar la identificación predeterminada.

Resultado esperado:

- A aparece como Persona A.
- B aparece como Persona B.
- La partida funciona normalmente.

## 7.3. E2E-003: partida con todos los aciertos

**Objetivo:** verificar la puntuación máxima.

Resultado esperado:

- A obtiene 20 puntos.
- B obtiene 20 puntos.
- Se muestra empate.

## 7.4. E2E-004: partida con todos los fallos

**Objetivo:** verificar la puntuación mínima.

Resultado esperado:

- A obtiene 0 puntos.
- B obtiene 0 puntos.
- Se muestra empate.

## 7.5. E2E-005: victoria de A

**Objetivo:** comprobar la correspondencia entre respuestas, adivinanzas y resultados.

Resultado esperado:

- Las puntuaciones coinciden con los datos de prueba.
- A aparece como ganador.

## 7.6. E2E-006: victoria de B

Resultado esperado:

- Las puntuaciones coinciden con los datos de prueba.
- B aparece como ganador.

## 7.7. E2E-007: empate parcial

Resultado esperado:

- Ambos obtienen la misma puntuación.
- Se muestra empate.
- No se identifica incorrectamente un ganador.

## 7.8. E2E-008: reinicio de partida

Ejecución:

1. Completar una partida.
2. Iniciar una nueva.
3. Comprobar respuestas, adivinanzas y puntuaciones.

Resultado esperado:

- No existe información de la partida anterior.
- El juego comienza desde la primera pregunta.
- Los nombres pueden introducirse de nuevo.

## 7.9. E2E-009: protección de transiciones

Se intentará interactuar con controles de fases posteriores antes de alcanzar esas fases.

Resultado esperado:

- No se puede saltar de fase.
- No se pueden iniciar adivinanzas prematuramente.
- No se puede llegar a resultados con preguntas pendientes.

## 7.10. E2E-010: protección frente a pulsaciones repetidas

Se simularán pulsaciones rápidas sobre botones de selección, confirmación y continuación.

Resultado esperado:

- No se duplican respuestas.
- No se duplican puntos.
- No se omiten preguntas.
- No se generan transiciones incorrectas.

---

# 8. Matriz de pruebas de aceptación

Esta matriz relaciona los requisitos de `requirements.md` con las pruebas que aportarán evidencia de cumplimiento.

## 8.1. Inicio e identificación

| Criterio | Prueba principal | Nivel |
|---|---|---|
| AC-001 | E2E-001 / E2E-002 | E2E |
| AC-002 | INT-001 | Integración |
| AC-003 | E2E-002 | E2E |
| AC-004 | E2E-002 | E2E |
| AC-005 | E2E-001 | E2E |
| AC-006 | Prueba de normalización de nombres | Unit / E2E |
| AC-007 | Prueba de límite de 24 caracteres | Unit / E2E |
| AC-008 | INT-001 / E2E-008 | Integración / E2E |

## 8.2. Preguntas y respuestas personales

| Criterio | Prueba principal | Nivel |
|---|---|---|
| AC-009 | UNIT-001 / UNIT-002 / UNIT-003 | Unit |
| AC-010 | E2E-001 | E2E |
| AC-011 | INT-002 / E2E-001 | Integración / E2E |
| AC-012 | INT-002 | Integración |
| AC-013 | Prueba de selección múltiple provisional | Unit / E2E |
| AC-014 | UNIT-014 | Unit |
| AC-015 | UNIT-015 / INT-003 | Unit / Integración |
| AC-016 | UNIT-043 / E2E-009 | Unit / E2E |
| AC-017 | E2E-001 | E2E |

## 8.3. Adivinanzas y evaluación

| Criterio | Prueba principal | Nivel |
|---|---|---|
| AC-018 | UNIT-020 / E2E-009 | Unit / E2E |
| AC-019 | Pruebas de comparación de respuestas | Unit |
| AC-020 | UNIT-030 / UNIT-033 | Unit |
| AC-021 | UNIT-031 / UNIT-034 | Unit |
| AC-022 | Prueba visual de feedback correcto | E2E |
| AC-023 | Prueba visual de feedback incorrecto | E2E |
| AC-024 | Prueba de iconos y textos accesibles | E2E |
| AC-025 | Prueba de bloqueo de opciones | E2E |
| AC-026 | UNIT-022 / E2E-010 | Unit / E2E |
| AC-027 | Prueba de avance sin adivinanza | Unit / E2E |
| AC-028 | UNIT-023 / E2E-009 | Unit / E2E |

## 8.4. Transiciones

| Criterio | Prueba principal | Nivel |
|---|---|---|
| AC-029 | UNIT-018 / E2E-001 | Unit / E2E |
| AC-030 | Prueba de contenido de pantalla de transición | E2E |
| AC-031 | UNIT-023 / INT-006 | Unit / Integración |
| AC-032 | UNIT-024 / E2E-001 | Unit / E2E |
| AC-033 | UNIT-026 / E2E-001 | Unit / E2E |

## 8.5. Resultados

| Criterio | Prueba principal | Nivel |
|---|---|---|
| AC-034 | E2E-001 | E2E |
| AC-035 | UNIT-035 / UNIT-036 | Unit |
| AC-036 | UNIT-038 | Unit |
| AC-037 | UNIT-035 / UNIT-036 | Unit |
| AC-038 | UNIT-037 / E2E-007 | Unit / E2E |
| AC-039 | E2E-008 | E2E |
| AC-040 | E2E-008 | E2E |

## 8.6. Offline, almacenamiento y seguridad

| Criterio | Prueba principal | Nivel |
|---|---|---|
| AC-041 | OFF-001 | E2E / Manual |
| AC-042 | OFF-002 | E2E / Manual |
| AC-043 | SEC-001 | E2E |
| AC-044 | SEC-002 | E2E |
| AC-045 | SEC-003 | E2E |
| AC-046 | SEC-004 | E2E |
| AC-047 | SEC-005 | Revisión estática |
| AC-048 | SEC-006 | E2E |
| AC-049 | SEC-007 | Auditoría |
| AC-050 | OFF-003 | E2E / Manual |

## 8.7. Responsividad y accesibilidad

| Criterio | Prueba principal | Nivel |
|---|---|---|
| AC-051 | RES-001 | E2E |
| AC-052 | RES-002 | E2E |
| AC-053 | RES-003 | E2E |
| AC-054 | RES-004 | E2E |
| AC-055 | RES-005 | E2E |
| AC-056 | RES-006 | E2E |
| AC-057 | RES-007 | E2E |
| AC-058 | RES-008 | E2E / Manual |


## 8.8. Pruebas visuales adicionales

| Criterio | Prueba principal | Nivel |
|---|---|---|
| AC-022 | Feedback de acierto con opción verde e icono | E2E |
| AC-023 | Feedback de error con elección roja y respuesta correcta verde | E2E |
| AC-024 | Comprobación de texto descriptivo e iconos | E2E |
| AC-030 | Comprobar que la pantalla de transición no muestra respuestas | E2E |
| AC-055 | Comprobar tamaño y separación de controles | E2E / Manual |

### Validación del feedback

Se verificará expresamente que:

1. Después de registrar una adivinanza el índice no avanza.
2. Las opciones quedan bloqueadas.
3. El resultado permanece visible.
4. La acción siguiente avanza una sola pregunta.
5. No se registran puntos duplicados.

---

# 9. Pruebas negativas y de casos límite

Se comprobarán expresamente los 18 casos negativos identificados en `requirements.md`.

| ID | Acción de prueba | Resultado esperado |
|---|---|---|
| NEG-01 | Introducir un banco con 19 preguntas. | Rechazo de validación. |
| NEG-02 | Introducir un banco con 21 preguntas. | Rechazo de validación. |
| NEG-03 | Introducir una pregunta con tres opciones. | Rechazo de validación. |
| NEG-04 | Introducir una pregunta con cinco opciones. | Rechazo de validación. |
| NEG-05 | Eliminar el identificador de una pregunta. | Rechazo de validación. |
| NEG-06 | Repetir el identificador de una pregunta. | Rechazo de validación. |
| NEG-07 | Repetir el identificador de una opción. | Rechazo de validación. |
| NEG-08 | Introducir una opción vacía. | Rechazo de validación. |
| NEG-09 | Intentar adivinar antes de que A responda. | Acción rechazada. |
| NEG-10 | Intentar terminar con preguntas pendientes. | Acción rechazada. |
| NEG-11 | Introducir un identificador de opción inexistente. | Acción rechazada. |
| NEG-12 | Registrar varias veces la misma adivinanza. | No se duplican puntos. |
| NEG-13 | Simular pulsaciones repetidas. | Una sola operación válida. |
| NEG-14 | Modificar una respuesta confirmada. | Acción rechazada. |
| NEG-15 | Recargar durante una partida. | Vuelta al inicio sin recuperar la partida. |
| NEG-16 | Desconectar internet durante una partida. | El juego continúa. |
| NEG-17 | Introducir HTML o JavaScript en un nombre. | Se muestra como texto sin ejecutarse. |
| NEG-18 | Utilizar una pantalla extremadamente estrecha. | Interfaz utilizable y sin desbordamientos. |

Cada caso deberá disponer de una prueba reproducible o de una comprobación manual documentada.

---

# 10. Pruebas específicas de funcionamiento offline

Se utilizará el archivo previsto `offline.spec.ts`.

## 10.1. OFF-001: primera carga y preparación de caché

Procedimiento:

1. Iniciar la aplicación con conexión.
2. Esperar a que se registre y active el Service Worker.
3. Comprobar que los recursos necesarios se han almacenado correctamente.
4. Comprobar que la aplicación está preparada para funcionar offline.

Resultado esperado:

Los recursos necesarios para abrir y utilizar la aplicación están disponibles localmente.

## 10.2. OFF-002: partida completa sin conexión

Procedimiento:

1. Realizar la preparación inicial con conexión.
2. Desactivar la conexión de red.
3. Recargar la aplicación.
4. Iniciar una partida.
5. Completar las dos rondas de respuestas.
6. Completar las dos rondas de adivinanzas.
7. Acceder a los resultados.

Resultado esperado:

La aplicación funciona íntegramente sin conexión.

No aparecen errores que impidan continuar la partida.

## 10.3. OFF-003: actualización de la aplicación

Procedimiento:

1. Preparar una versión inicial de la aplicación.
2. Simular o desplegar una nueva versión.
3. Detectar la actualización.
4. Mantener una partida en curso.
5. Comprobar que no se produce una recarga forzada.
6. Finalizar la partida.
7. Aplicar la actualización.
8. Volver a abrir la aplicación.

Resultado esperado:

La actualización no interrumpe una partida activa.

La nueva versión se carga correctamente cuando se autoriza el cambio.

## 10.4. OFF-004: recursos ausentes

Se comprobará el comportamiento cuando un recurso estático no pueda recuperarse desde la red ni desde la caché.

Resultado esperado:

La aplicación no deberá presentar una pantalla de juego aparentemente funcional cuando falten recursos esenciales.

Se mostrará un error controlado cuando no sea posible iniciar correctamente.

---

# 11. Pruebas específicas de seguridad y privacidad

Se utilizará un bloque de pruebas identificadas como `SEC`.

## 11.1. SEC-001: independencia de servicios externos

Se inspeccionarán las peticiones generadas durante una partida.

Resultado esperado:

Las operaciones del juego no dependen de APIs o servidores externos.

## 11.2. SEC-002: ausencia de transmisión de respuestas

Se observarán las peticiones de red durante todas las fases.

Resultado esperado:

Las respuestas y adivinanzas no se transmiten a servicios remotos.

La carga de recursos estáticos se diferenciará de cualquier envío de datos de participantes.

## 11.3. SEC-003: almacenamiento de información

Se inspeccionarán:

- LocalStorage.
- SessionStorage.
- IndexedDB.
- Cookies.
- Otras estructuras de almacenamiento controladas por la aplicación.

Resultado esperado:

No existen respuestas personales almacenadas persistentemente en el dispositivo.

La caché del Service Worker podrá contener recursos estáticos, pero nunca respuestas de la partida.

## 11.4. SEC-004: recarga y pérdida de información

Procedimiento:

1. Iniciar una partida.
2. Registrar varias respuestas.
3. Recargar la aplicación.
4. Comprobar el estado.

Resultado esperado:

La aplicación vuelve al inicio y no recupera las respuestas anteriores.

## 11.5. SEC-005: ausencia de secretos

Se revisarán:

- Archivos del repositorio.
- Variables de entorno.
- Configuraciones.
- Código compilado.
- Dependencias.

Resultado esperado:

No existen claves privadas, tokens ni credenciales incorporadas al frontend.

## 11.6. SEC-006: prueba de inyección HTML

Se introducirá un nombre con contenido potencialmente malicioso.

Ejemplo de entrada de prueba:

```html
<img src=x onerror="window.__xssExecuted=true">
```

Resultado esperado:

- El contenido aparece representado como texto.
- No se crea un elemento HTML procedente del nombre.
- No se ejecuta JavaScript introducido por el usuario.

La prueba deberá utilizar un indicador controlado para comprobar que no se ha ejecutado el código.

## 11.7. SEC-007: auditoría de dependencias

Se ejecutarán las auditorías disponibles sobre las dependencias del proyecto.

Resultado esperado:

- Se identifican dependencias vulnerables.
- Se documentan los resultados.
- Se corrigen o justifican los riesgos detectados.
- No se incorporan dependencias innecesarias.

Una alerta de auditoría no se considerará resuelta simplemente porque el programa siga funcionando.

---

# 12. Pruebas de responsividad y accesibilidad

Se utilizará `responsive.spec.ts`.

## 12.1. RES-001: móvil pequeño

Ancho orientativo: 320 píxeles.

Comprobar:

- Tarjetas.
- Enunciados.
- Botones.
- Espaciado.
- Progreso.
- Navegación.

Resultado esperado:

La interfaz puede utilizarse sin desplazamiento horizontal.

## 12.2. RES-002: móvil estándar y grande

Anchos orientativos:

- 360 píxeles.
- 390 píxeles.
- 430 píxeles.

Resultado esperado:

Los elementos mantienen proporciones y espacios adecuados.

## 12.3. RES-003: tablet y escritorio

Se probarán tamaños orientativos:

- 768 píxeles.
- 1024 píxeles.
- 1280 píxeles.

Resultado esperado:

La interfaz se adapta sin deformaciones ni espacios desproporcionados.

## 12.4. RES-004: desbordamientos

Se comprobarán:

- Ancho del documento.
- Ancho de tarjetas.
- Ancho de botones.
- Textos largos.

Resultado esperado:

No existen desbordamientos horizontales innecesarios.

## 12.5. RES-005: tamaño de botones

Se establecerá como objetivo de diseño un área interactiva de aproximadamente 44 × 44 píxeles CSS como mínimo para los controles principales.

Resultado esperado:

Los botones resultan cómodos para la interacción táctil.

## 12.6. RES-006: textos largos

Se probarán:

- Enunciados extensos.
- Opciones largas.
- Nombres de participantes largos.

Resultado esperado:

Los textos se adaptan y no rompen la tarjeta ni se superponen con otros elementos.

## 12.7. RES-007: información visual

Se comprobará que el feedback de aciertos y errores incorpora color, iconos y texto.

Resultado esperado:

La información es comprensible incluso sin distinguir los colores.

## 12.8. RES-008: teclado

Se comprobará:

- Navegación entre controles.
- Orden lógico del foco.
- Activación de botones.
- Visibilidad del foco.
- Acceso a las funciones principales.

Resultado esperado:

Las operaciones principales no dependen exclusivamente de pulsaciones táctiles.

## 12.9. RES-009: orientación

Se comprobará el comportamiento en orientación vertical y horizontal.

Resultado esperado:

Las tarjetas y controles siguen siendo utilizables.

## 12.10. Pruebas de accesibilidad adicionales

Se comprobarán:

- Visibilidad del foco.
- Orden lógico de navegación mediante teclado.
- Actualización del foco al cambiar de pantalla.
- Anuncio comprensible de los resultados de una adivinanza.
- Identificación accesible de los botones.
- Respeto a la preferencia de movimiento reducido del sistema cuando existan animaciones.

---

# 13. Pruebas adicionales de robustez

Además de los casos identificados, se realizarán pruebas para descubrir comportamientos no contemplados.

## 13.1. Pruebas de secuencia

Se intentará:

- Iniciar una partida varias veces consecutivas.
- Continuar sin responder.
- Repetir acciones.
- Ejecutar transiciones fuera de orden.
- Terminar fases prematuramente.
- Reiniciar desde diferentes pantallas.

La aplicación deberá mantener siempre un estado coherente.

## 13.2. Pruebas de integridad

Se introducirán estados artificiales que no deberían poder producirse durante una partida normal.

Ejemplos:

- Índice de pregunta negativo.
- Índice superior a 19.
- Preguntas incompletas.
- Adivinanzas sin respuestas originales.
- Opciones inexistentes.
- Fases incompatibles con los datos almacenados.

El dominio deberá rechazar las operaciones que no cumplan las reglas establecidas.

## 13.3. Pruebas de regresión

Cada vez que se modifique una funcionalidad existente, deberán ejecutarse las pruebas relacionadas.

Antes de considerar terminada una modificación relevante, se ejecutará el conjunto completo de pruebas definido para la fase correspondiente.

---

# 14. Trazabilidad de las pruebas

La relación entre requisitos, implementación y pruebas deberá conservarse durante todo el desarrollo.

La estructura de trazabilidad será:

```mermaid
flowchart TD
    A["Requisitos AC-001 a AC-058"]
    B["Casos negativos NEG-01 a NEG-18"]
    C["Pruebas unitarias"]
    D["Pruebas de integración"]
    E["Pruebas E2E"]
    F["Pruebas de seguridad y offline"]
    G["Evidencias de ejecución"]
    H["Validación del MVP"]

    A --> C
    A --> D
    A --> E
    A --> F
    B --> C
    B --> E
    B --> F
    C --> G
    D --> G
    E --> G
    F --> G
    G --> H
```

Cada criterio deberá tener:

1. Identificador.
2. Prueba relacionada.
3. Resultado esperado.
4. Resultado obtenido.
5. Estado de validación.

Estados permitidos:

- `NOT_IMPLEMENTED`: funcionalidad todavía no implementada.
- `NOT_TESTED`: prueba pendiente de ejecución.
- `PASSED`: prueba superada.
- `FAILED`: prueba fallida.
- `BLOCKED`: prueba bloqueada por una dependencia.
- `NOT_APPLICABLE`: prueba no aplicable, con justificación.

No se marcarán pruebas como superadas sin evidencia de ejecución.

---

# 15. Proceso de ejecución y validación

El orden general será el siguiente:

## Etapa 1. Validación estática

Antes de ejecutar pruebas funcionales:

- Comprobar tipos.
- Analizar código.
- Revisar dependencias.
- Detectar errores de compilación.

## Etapa 2. Pruebas unitarias

Ejecutar las pruebas del dominio.

Si fallan, se corregirá la lógica antes de continuar.

## Etapa 3. Pruebas de integración

Comprobar que controlador y dominio trabajan correctamente.

## Etapa 4. Pruebas de interfaz y E2E

Ejecutar los recorridos completos de usuario.

## Etapa 5. Offline y seguridad

Comprobar la PWA y las medidas de seguridad.

## Etapa 6. Dispositivos físicos

Validar las condiciones reales de utilización en móvil.

## Etapa 7. Regresión final

Volver a ejecutar el conjunto completo de pruebas.

---

# 16. Comandos de validación previstos

Los siguientes comandos se incorporarán al proyecto mediante `package.json`:

| Comando | Función |
|---|---|
| `npm run typecheck` | Comprobar los tipos TypeScript. |
| `npm run lint` | Analizar el código. |
| `npm run test` | Ejecutar pruebas unitarias. |
| `npm run test:e2e` | Ejecutar pruebas de navegador. |
| `npm run build` | Construir la aplicación. |
| `npm run preview` | Servir la compilación para revisión. |
| `npm audit` | Auditar dependencias. |

Las pruebas deberán poder ejecutarse de manera repetible.

No dependerán de que una persona tenga que introducir manualmente todas las respuestas en cada ejecución.

Los escenarios E2E se automatizarán siempre que resulte viable.

---

# 17. Evidencias y registro de resultados

Cada ejecución relevante deberá dejar constancia de:

- Fecha.
- Versión o commit probado.
- Entorno.
- Comando ejecutado o procedimiento manual.
- Pruebas realizadas.
- Resultado obtenido.
- Errores encontrados.
- Correcciones realizadas.

Para las pruebas E2E fallidas se conservarán, cuando sea útil:

- Capturas de pantalla.
- Trazas de Playwright.
- Mensajes de error.
- Registros de consola.
- Información de la ejecución.

Los resultados de las pruebas se utilizarán para justificar el estado de cada criterio de aceptación.

---

# 18. Criterios de finalización de las pruebas

El MVP podrá considerarse validado cuando:

1. Todos los criterios de aceptación aplicables hayan superado sus pruebas.
2. Los casos negativos hayan sido comprobados.
3. No existan errores críticos o altos sin resolver.
4. Las pruebas unitarias se ejecuten correctamente.
5. Las pruebas de integración se ejecuten correctamente.
6. Los recorridos E2E principales finalicen correctamente.
7. Se haya validado el funcionamiento offline.
8. No se transmitan respuestas a servicios remotos.
9. No se almacenen respuestas persistentemente.
10. Se hayan revisado las dependencias.
11. La interfaz sea utilizable en los tamaños de pantalla previstos.
12. Se hayan realizado pruebas manuales en dispositivos físicos.
13. La documentación refleje el estado real de implementación.

No se exigirá que todas las advertencias de herramientas externas sean inexistentes, pero cualquier riesgo detectado deberá analizarse y documentarse.

---

# 19. Gestión de errores encontrados durante las pruebas

Cuando una prueba falle:

1. Se identificará el módulo responsable.
2. Se reproducirá el error.
3. Se documentará la causa.
4. Se analizará si el problema afecta a otros módulos.
5. Se corregirá la implementación.
6. Se repetirá la prueba que falló.
7. Se ejecutarán las pruebas relacionadas para comprobar que no se han introducido regresiones.

Si el error revela un requisito incompleto o contradictorio, se revisará `requirements.md` antes de modificar arbitrariamente el comportamiento.

Si afecta a la estructura técnica, se revisará `architecture.md`.

Los errores no deberán solucionarse introduciendo excepciones que contradigan las reglas generales del juego.

---

# 20. Estado del documento

**Versión:** 0.1  
**Estado:** Borrador para revisión.

Este documento establece la estrategia de validación del MVP de Couple Quiz.

Las pruebas aquí definidas todavía no se han ejecutado.

Su implementación comenzará una vez que la especificación funcional y la arquitectura hayan sido aprobadas.

El desarrollo seguirá una estrategia de pruebas progresiva, utilizando las pruebas para orientar la implementación y detectar errores antes de considerar terminada cada funcionalidad.
