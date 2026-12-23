
# Test-Plan.md

**Proyecto:** JuegoParejasFranand\
**Producto:** Couple Quiz\
**Versión:** 0.4\
**Fecha:** 23/12/2026\
**Estado:** Plan de pruebas definido, pendiente de ejecución.

---

# 1. Objetivo

Este documento establece la estrategia de pruebas para validar que Couple Quiz cumple los requisitos definidos en `requirements.md` y respeta las decisiones arquitectónicas de `architecture.md`.

Las pruebas permitirán verificar tanto los comportamientos esperados como la capacidad del programa para rechazar acciones incorrectas, datos inválidos y situaciones límite.

El objetivo no es demostrar únicamente que una partida funciona cuando todo sale bien. También debemos intentar romper el funcionamiento del programa para descubrir errores, incoherencias y comportamientos no contemplados.

## 1.1. Objetivos específicos

- Validar la integridad del banco de preguntas.
- Comprobar las reglas del juego.
- Verificar las transiciones entre fases.
- Validar el registro de respuestas y adivinanzas.
- Comprobar las puntuaciones.
- Validar el comportamiento de la interfaz.
- Comprobar el funcionamiento responsivo.
- Verificar la independencia de conexión a internet.
- Detectar vulnerabilidades.
- Comprobar la ausencia de almacenamiento persistente de respuestas.
- Evitar regresiones durante las modificaciones del código.

## 1.2. Documentos de referencia

| Documento | Responsabilidad |
|---|---|
| `requirements.md` | Define qué debe hacer el programa. |
| `architecture.md` | Define cómo se construirá. |
| `test-plan.md` | Define cómo se comprobará. |
| `traceability-matrix.md` | Relaciona cada requisito con sus pruebas. |
| `question-bank.md` | Define las preguntas y opciones del juego. |
| `decisions/` | Conserva las decisiones arquitectónicas. |

---

# 2. Principios de validación

Se aplicarán los siguientes principios:

1. No considerar implementada una funcionalidad hasta que funcione.
2. No considerar superada una prueba hasta haberla ejecutado.
3. No modificar un requisito únicamente para hacer pasar una prueba.
4. Corregir la causa de los errores, no solamente sus síntomas.
5. Validar las acciones tanto desde la interfaz como desde el dominio.
6. Comprobar que una acción incorrecta no modifica el estado de la partida.
7. Repetir las pruebas relacionadas después de cada corrección.
8. Mantener identificadores estables para requisitos y pruebas.
9. No eliminar pruebas fallidas sin documentar el motivo.
10. No considerar una auditoría automatizada como garantía absoluta de seguridad.

## 2.1. Niveles de pruebas

**Pruebas unitarias:** verifican funciones y reglas individuales del dominio.

**Pruebas de integración:** verifican la colaboración entre controlador, dominio, banco de preguntas y representación de la interfaz.

**Pruebas E2E:** simulan recorridos completos de los participantes en el navegador.

**Pruebas de interfaz:** verifican tarjetas, botones, indicadores y feedback.

**Pruebas de responsividad y accesibilidad:** comprueban la adaptación de la interfaz y la posibilidad de utilizarla mediante diferentes mecanismos de interacción.

**Pruebas offline:** comprueban el funcionamiento de la aplicación sin conexión y la gestión de actualizaciones.

**Pruebas de seguridad:** comprueban el tratamiento de entradas, el almacenamiento, las comunicaciones y las dependencias.

---

# 3. Herramientas

| Herramienta | Responsabilidad |
|---|---|
| TypeScript Compiler | Comprobación estática de tipos. |
| Vitest | Pruebas unitarias. |
| Playwright | Pruebas E2E y de navegador. |
| Vite | Ejecución y compilación. |
| ESLint | Análisis estático del código. |
| npm audit | Auditoría de dependencias. |
| Git | Control de versiones. |
| GitHub | Conservación del código, documentación y evidencias seleccionadas. |

Las herramientas y sus versiones se concretarán durante la preparación del proyecto.

## 3.1. Entornos

**Desarrollo:** servidor de Vite para desarrollar y realizar pruebas rápidas.

**Preproducción:** aplicación compilada mediante Vite y servida para comprobar el resultado de producción.

**Producción:** aplicación desplegada mediante HTTPS.

Las pruebas de Service Worker, caché y actualización deberán efectuarse sobre una compilación apropiada, no depender exclusivamente del servidor de desarrollo.

## 3.2. Dispositivos objetivo

La validación contemplará:

- Chrome en Android.
- Safari en iOS.
- Chrome o Chromium en escritorio.
- Firefox y Edge en escritorio, como navegadores adicionales.

Las versiones mínimas concretas se fijarán al preparar la matriz de compatibilidad.

Playwright podrá cubrir una parte importante de estas comprobaciones, pero no sustituirá las pruebas en dispositivos físicos.

---

# 4. Datos y preparación de pruebas

Se utilizarán datos de prueba independientes del banco definitivo de preguntas.

El banco de pruebas deberá contener:

- 20 preguntas.
- Cuatro opciones por pregunta.
- Identificadores únicos globalmente para las opciones.
- Enunciados y opciones válidos.
- Respuestas previamente definidas para generar escenarios reproducibles.

## 4.1. Escenarios de puntuación

| Escenario | Puntos A | Puntos B | Resultado |
|---|---:|---:|---|
| Ambos aciertan todo | 20 | 20 | Empate |
| Ambos fallan todo | 0 | 0 | Empate |
| A obtiene más aciertos | 15 | 12 | Gana A |
| B obtiene más aciertos | 9 | 17 | Gana B |
| Ambos obtienen la misma puntuación | 10 | 10 | Empate |
| A acierta todo y B nada | 20 | 0 | Gana A |
| A falla todo y B acierta todo | 0 | 20 | Gana B |

Las pruebas deberán poder repetir estos escenarios con resultados idénticos.

Se permitirá utilizar fixtures y mecanismos de preparación de datos exclusivos del entorno de pruebas. No se incorporarán controles de manipulación de puntuaciones en la versión de producción.

## 4.4. Fixtures y escenarios deterministas

Se preparará el archivo:

`tests/fixtures/gameScenarios.ts`

Los fixtures utilizarán el banco de preguntas aprobado como fuente de datos. No duplicarán los enunciados ni las opciones en archivos de prueba independientes.

Las respuestas se construirán mediante los identificadores de opciones de cada pregunta, respetando su orden.

### Escenario principal: puntuaciones 15/20 y 12/20

Respuestas personales:

- A selecciona la primera opción en las 20 preguntas.
- B selecciona la segunda opción en las 20 preguntas.

Adivinanzas de A sobre B:

- Primeras 15 preguntas: segunda opción.
- Últimas 5 preguntas: tercera opción.

Resultado esperado: 15/20.

Adivinanzas de B sobre A:

- Primeras 12 preguntas: primera opción.
- Últimas 8 preguntas: cuarta opción.

Resultado esperado: 12/20.

### Escenarios adicionales

Se prepararán generadores para:

- Ambos participantes obtienen 20/20.
- Ambos participantes obtienen 0/20.
- A gana.
- B gana.
- Ambos empatan.

Los escenarios deberán ser deterministas y reutilizables en las pruebas unitarias, de integración y E2E.

Los fixtures solo se utilizarán en el entorno de pruebas y no formarán parte del comportamiento de producción.
---

# 5. Catálogo de pruebas unitarias

Las pruebas unitarias se organizarán en torno a los módulos del dominio.

Archivos previstos:

- `gameReducer.test.ts`
- `scoring.test.ts`
- `validation.test.ts`

## 5.1. Validación del banco de preguntas

| ID | Entrada o situación | Resultado esperado |
|---|---|---|
| UNIT-001 | Banco válido con 20 preguntas. | Validación correcta. |
| UNIT-002 | Banco con 19 preguntas. | Validación rechazada. |
| UNIT-003 | Banco con 21 preguntas. | Validación rechazada. |
| UNIT-004 | Pregunta sin identificador. | Validación rechazada. |
| UNIT-005 | Dos preguntas con el mismo identificador. | Validación rechazada. |
| UNIT-006 | Pregunta sin enunciado. | Validación rechazada. |
| UNIT-007 | Pregunta con tres opciones. | Validación rechazada. |
| UNIT-008 | Pregunta con cinco opciones. | Validación rechazada. |
| UNIT-009 | Opción sin identificador. | Validación rechazada. |
| UNIT-010 | Dos opciones con identificador duplicado en cualquier posición del banco. | Validación rechazada. |
| UNIT-011 | Opción con texto vacío. | Validación rechazada. |
| UNIT-012 | Dos opciones con texto duplicado dentro de una misma pregunta. | Validación rechazada. |

La validación deberá distinguir entre identificadores duplicados y textos duplicados.

Los identificadores de opciones serán únicos globalmente. Los textos deberán ser diferentes dentro de cada pregunta.

## 5.2. Gestión de transiciones

Archivo previsto: `gameReducer.test.ts`.

| ID | Situación | Resultado esperado |
|---|---|---|
| UNIT-013 | Iniciar partida desde `idle`. | Pasa a `answering_A`. |
| UNIT-014 | Confirmar respuesta sin selección provisional. | Acción rechazada. |
| UNIT-015 | Confirmar una respuesta personal válida. | Respuesta registrada. |
| UNIT-016 | Confirmar respuesta fuera de una fase personal. | Acción rechazada. |
| UNIT-017 | A ha respondido 19 preguntas. | Permanece en `answering_A`, con índice 19. |
| UNIT-018 | A confirma su vigésima respuesta. | Pasa a `handoff_to_B`, con índice reiniciado. |
| UNIT-019 | B confirma la transición. | Pasa a `guessing_A_by_B`, con índice 0. |
| UNIT-020 | B intenta adivinar antes de que A termine de responder. | Acción rechazada. |
| UNIT-021 | B registra una adivinanza válida. | Adivinanza registrada. |
| UNIT-022 | Intentar registrar dos veces una adivinanza para la misma pregunta. | Segunda acción rechazada. |
| UNIT-023 | B registra su vigésima adivinanza y pulsa «Siguiente». | Pasa a `answering_B`, con índice 0. |
| UNIT-024 | B confirma su vigésima respuesta personal. | Pasa a `handoff_to_A`, con índice reiniciado. |
| UNIT-025 | A confirma la transición. | Pasa a `guessing_B_by_A`, con índice 0. |
| UNIT-026 | A registra su vigésima adivinanza y pulsa «Siguiente». | Pasa a `finished`. |
| UNIT-027 | Intentar finalizar una fase con preguntas pendientes. | Acción rechazada. |
| UNIT-028 | Iniciar una nueva partida desde `finished`. | Vuelve a `idle` con datos vacíos. |
| UNIT-029 | Ejecutar una acción incompatible con la fase actual. | Acción rechazada sin alterar el estado. |

En las pruebas UNIT-023 y UNIT-026 se comprobará expresamente que la selección de la última adivinanza no provoca por sí misma la transición.

El cambio de fase sucede al pulsar «Siguiente».

## 5.3. Cálculo de puntuaciones

Archivo previsto: `scoring.test.ts`.

| ID | Situación | Resultado esperado |
|---|---|---|
| UNIT-030 | A acierta las 20 adivinanzas. | 20 puntos. |
| UNIT-031 | A falla las 20 adivinanzas. | 0 puntos. |
| UNIT-032 | A acierta 10 adivinanzas. | 10 puntos. |
| UNIT-033 | B acierta las 20 adivinanzas. | 20 puntos. |
| UNIT-034 | B falla las 20 adivinanzas. | 0 puntos. |
| UNIT-035 | A obtiene 15 puntos y B obtiene 12. | Ganador A. |
| UNIT-036 | A obtiene 9 puntos y B obtiene 17. | Ganador B. |
| UNIT-037 | A obtiene 10 puntos y B obtiene 10. | Empate. |
| UNIT-038 | Calcular porcentajes de acierto. | Valores correctos. |
| UNIT-039 | A obtiene exactamente un acierto entre las 20 preguntas. | 1 punto. |
| UNIT-040 | Calcular resultados con datos incompletos. | No se generan resultados finales válidos. |

## 5.4. Integridad e inmutabilidad

Archivo previsto: `gameReducer.test.ts` y `scoring.test.ts`.

| ID | Situación | Resultado esperado |
|---|---|---|
| UNIT-041 | Actualizar el estado mediante una acción válida. | El estado anterior permanece sin modificar. |
| UNIT-042 | Ejecutar una acción rechazada. | El estado anterior se conserva. |
| UNIT-043 | Repetir una acción de registro ya completada. | No se duplica la respuesta ni el registro de puntos. |
| UNIT-044 | Calcular puntuaciones. | No se modifican las respuestas ni las adivinanzas originales. |
| UNIT-045 | Crear una nueva partida. | Se generan estructuras nuevas y vacías. |

## 5.5. Comportamiento temporal

Archivo previsto: `gameReducer.test.ts`.

| ID | Situación | Resultado esperado |
|---|---|---|
| UNIT-046 | Confirmar respuesta personal. | Se registra y se avanza una posición, salvo final de fase. |
| UNIT-047 | Cambiar una selección provisional. | Se conserva únicamente la selección más reciente. |
| UNIT-048 | Registrar una adivinanza. | El índice permanece sin cambios. |
| UNIT-049 | Consultar el feedback después de registrar una adivinanza. | El resultado puede derivarse de las respuestas almacenadas. |
| UNIT-050 | Pulsar «Siguiente» después del feedback. | El índice avanza exactamente una posición o cambia de fase. |
| UNIT-051 | Intentar continuar sin haber registrado una adivinanza. | Acción rechazada. |
| UNIT-052 | Completar el último elemento de una fase de adivinanza. | No se alcanza un índice inexistente ni se salta el feedback. |
| UNIT-053 | Comenzar una nueva fase de preguntas. | Índice reiniciado a cero. |
| UNIT-054 | Acceder a un índice negativo o superior al límite permitido. | Acción rechazada. |

## 5.6. Validación de nombres y contenido

Archivo previsto: `validation.test.ts`.

| ID | Situación | Resultado esperado |
|---|---|---|
| UNIT-055 | Nombre vacío o compuesto únicamente por espacios. | Se aplica nombre predeterminado. |
| UNIT-056 | Nombre de 24 caracteres. | Aceptado. |
| UNIT-057 | Nombre superior a 24 caracteres. | Rechazado. |
| UNIT-058 | Opciones con texto duplicado en una pregunta. | Banco rechazado. |
| UNIT-059 | START_GAME recibe metadatos de preguntas inválidos o incompletos (número incorrecto, identificadores duplicados, número incorrecto de opciones, opciones duplicadas, identificadores vacíos). | Acción rechazada. |
| UNIT-060 | Comparar adivinanza con respuesta original. | Coincidencia o diferencia correctamente identificada. |
| UNIT-061 | Registrar una opción inexistente en la pregunta actual. | Acción rechazada. |
| UNIT-062 | Intentar modificar una respuesta personal confirmada. | Acción rechazada y estado intacto. |
| UNIT-063 | A intenta adivinar antes de que B haya completado sus respuestas personales. | Acción rechazada. |

---

# 6. Pruebas de integración

Las pruebas de integración comprobarán que los módulos colaboran correctamente.

Archivo previsto: `gameController.integration.test.ts`.

| ID | Acción | Resultado esperado |
|---|---|---|
| INT-001 | Inicializar y comenzar una partida. | Estado y pantalla muestran el inicio de A. |
| INT-002 | Seleccionar una respuesta provisional. | El estado y la interfaz reflejan la selección. |
| INT-003 | Confirmar una respuesta. | El controlador registra la respuesta y actualiza la pantalla. |
| INT-004 | Enviar una adivinanza. | Se registra la elección y se calcula el feedback correcto. |
| INT-005 | Ejecutar una acción rechazada. | No se modifica la interfaz ni el estado de forma indebida. |
| INT-006 | Completar las adivinanzas de B. | Se cambia a las respuestas personales de B tras continuar. |
| INT-007 | Completar una partida. | Se obtienen resultados coherentes con las respuestas registradas. |
| INT-008 | Reiniciar una partida. | Se presenta un nuevo estado vacío. |
| INT-009 | Intentar iniciar una partida con un banco de preguntas inválido. | El controlador rechaza la inicialización, muestra un error controlado y mantiene la partida en estado idle. |

También se comprobará que la interfaz no implemente por su cuenta las reglas de puntuación.

---

# 7. Pruebas de interfaz gráfica

Las pruebas de interfaz comprobarán las pantallas y los elementos visuales sin depender necesariamente de una partida completa.

Archivo previsto: `ui.spec.ts`.

| ID | Prueba | Resultado esperado |
|---|---|---|
| UI-001 | Abrir la aplicación. | Se muestra la pantalla inicial. |
| UI-002 | Comprobar los campos de identificación. | Los nombres son opcionales y respetan el límite establecido. |
| UI-003 | Cambiar de participante. | Se muestran las identificaciones correspondientes. |
| UI-004 | Mostrar una tarjeta de pregunta. | Aparecen enunciado y cuatro botones. |
| UI-005 | Mostrar una pregunta. | No aparecen preguntas adicionales. |
| UI-006 | Seleccionar una respuesta personal. | La opción seleccionada queda visualmente destacada. |
| UI-007 | Avanzar de pregunta. | El indicador refleja el progreso real. |
| UI-008 | Obtener un acierto. | Opción correcta identificada en verde, con icono y texto. |
| UI-009 | Obtener un fallo. | Elección incorrecta roja y respuesta correcta verde. |
| UI-010 | Mostrar una transición. | No se revelan las respuestas personales. |
| UI-011 | Mostrar resultados. | Se presentan puntuaciones, porcentajes y ganador o empate. |
| UI-012 | Evaluar una adivinanza. | Los botones de opciones quedan bloqueados. |
| UI-013 | Mantener el feedback. | El resultado permanece visible hasta pulsar «Siguiente». |
| UI-014 | Comprobar los controles disponibles en cada modalidad y fase. | En `answering_A` y `answering_B` se muestra «Confirmar respuesta» y no aparece «Siguiente». En `guessing_A_by_B` y `guessing_B_by_A`, «Siguiente» no está disponible antes de evaluar la adivinanza y queda habilitado después de mostrar el feedback. |

Las comprobaciones de interfaz deberán utilizar selectores accesibles y evitar depender de detalles internos frágiles del HTML.

---

# 8. Pruebas de extremo a extremo (E2E)

Archivo previsto: `completeGame.spec.ts`.

Los escenarios utilizarán datos de prueba controlados, de modo que las puntuaciones esperadas sean conocidas.

| ID | Escenario | Resultado esperado |
|---|---|---|
| E2E-001 | Partida completa con nombres personalizados. | Juego finalizado y resultados correctos. |
| E2E-002 | Partida completa sin nombres. | Se muestran Persona A y Persona B. |
| E2E-003 | Ambos participantes aciertan todo. | 20/20 y empate. |
| E2E-004 | Ambos participantes fallan todo. | 0/20 y empate. |
| E2E-005 | A obtiene una puntuación superior. | A aparece como ganador. |
| E2E-006 | B obtiene una puntuación superior. | B aparece como ganador. |
| E2E-007 | Ambos obtienen la misma puntuación parcial. | Se muestra empate. |
| E2E-008 | Completar una partida y comenzar otra. | No se conserva información anterior. |
| E2E-009 | Intentar acceder a fases posteriores prematuramente. | No se permite saltar fases. |
| E2E-010 | Realizar pulsaciones rápidas y repetidas. | No se duplican registros, puntos ni transiciones. |
| E2E-011 | Comprobar el orden del banco de preguntas y opciones durante las cuatro fases. | Ambos participantes reciben exactamente las mismas 20 preguntas, con las mismas cuatro opciones y en idéntico orden. |

## 8.1. Requisitos de la E2E-001

Deberá comprobar:

1. Inicio con nombres personalizados.
2. Veinte respuestas de A.
3. Transición hacia B.
4. Veinte adivinanzas de B.
5. Veinte respuestas de B.
6. Transición hacia A.
7. Veinte adivinanzas de A.
8. Pantalla de resultados.
9. Puntuaciones correctas.

Los demás escenarios podrán compartir parte de este flujo mediante funciones auxiliares de prueba, sin duplicar innecesariamente código.

---

# 9. Pruebas de funcionamiento offline

Archivo previsto: `offline.spec.ts`.

| ID | Prueba | Resultado esperado |
|---|---|---|
| OFF-001 | Primera carga y preparación de caché. | Service Worker activo y recursos esenciales disponibles. |
| OFF-002 | Completar partida sin conexión. | Toda la partida funciona sin internet. |
| OFF-003 | Aplicar actualización de la PWA. | No se interrumpe una partida activa y la nueva versión se aplica de forma controlada. |

## 9.1. OFF-001: preparación inicial

1. Abrir la aplicación con conexión.
2. Esperar al registro y activación del Service Worker.
3. Comprobar la disponibilidad de los recursos esenciales.
4. Verificar que la aplicación queda preparada para trabajar offline.

## 9.2. OFF-002: partida sin conexión

La prueba se divide en dos situaciones complementarias.

### 9.2.1. OFF-002-A: apertura sin conexión con caché precargada

Verifica que la aplicación funciona sin conexión desde el momento en que se abre, siempre que la caché se haya preparado previamente.

1. Preparar previamente la aplicación con conexión y esperar al registro del Service Worker.
2. Cerrar la aplicación.
3. Desactivar la conexión.
4. Abrir la aplicación.
5. Comenzar una partida.
6. Completar las cuatro fases de preguntas y adivinanzas.
7. Llegar a resultados.

La prueba deberá demostrar que ninguna funcionalidad necesaria depende de una petición externa y que la aplicación se carga íntegramente desde la caché del Service Worker.

### 9.2.2. OFF-002-B: pérdida de conexión durante una partida

Verifica que una interrupción de la red mientras se juega no impide completar la partida. Esta situación es especialmente relevante porque simula condiciones reales de movilidad.

1. Abrir la aplicación con conexión.
2. Comenzar una partida.
3. Avanzar hasta una fase intermedia (por ejemplo, mitad de las respuestas de A o durante las adivinanzas de B).
4. Desactivar la conexión mientras la partida está en curso.
5. Continuar jugando: completar las fases restantes (responder, adivinar, transiciones).
6. Llegar a resultados y verificar que las puntuaciones son correctas.
7. Reactivar la conexión y comprobar que la aplicación se recupera sin errores.

La prueba deberá demostrar que una pérdida de red durante cualquier fase no interrumpe el juego, no corrompe los datos de la partida y no impide la visualización de resultados.

## 9.3. OFF-003: actualizaciones

1. Cargar una versión de producción.
2. Publicar o simular una versión nueva.
3. Detectar la actualización.
4. Mantener una partida en curso.
5. Verificar que no se produce una recarga forzada.
6. Finalizar la partida.
7. Aplicar la nueva versión.
8. Comprobar su funcionamiento.

---

# 10. Pruebas de seguridad y privacidad

Archivo previsto: `security.spec.ts`, junto con comprobaciones estáticas y auditorías.

| ID | Prueba | Resultado esperado |
|---|---|---|
| SEC-001 | Inspeccionar peticiones durante el juego. | La lógica no depende de servicios externos. |
| SEC-002 | Inspeccionar transmisión de respuestas. | Ninguna respuesta se envía a terceros. |
| SEC-003 | Inspeccionar almacenamiento persistente. | No hay respuestas en LocalStorage, SessionStorage, IndexedDB o cookies. |
| SEC-004 | Recargar durante una partida. | Se vuelve al inicio sin recuperar la partida. |
| SEC-005 | Revisar secretos y credenciales. | No hay secretos en el repositorio ni en el frontend compilado. |
| SEC-006 | Introducir contenido HTML o JavaScript malicioso. | Se representa como texto y no se ejecuta. |
| SEC-007 | Auditar dependencias. | Se analizan y documentan las vulnerabilidades detectadas. |

## 10.1. SEC-001 y SEC-002

Se distinguirá entre la descarga de recursos estáticos, comprobaciones técnicas de actualización y el envío de información de los participantes.

Se comprobará que la lógica del juego puede ejecutarse sin servicios externos y que las respuestas no se envían a terceros.

## 10.2. SEC-003

Se inspeccionarán:

- LocalStorage.
- SessionStorage.
- IndexedDB.
- Cookies.
- Cachés controladas por la aplicación.

El Service Worker podrá almacenar recursos estáticos, pero nunca respuestas personales.

## 10.3. SEC-004

Se registrarán varias respuestas durante una partida y se recargará la aplicación.

El resultado esperado será el inicio limpio.

## 10.4. SEC-005

Se revisarán archivos, configuración, dependencias y compilación.

No deberán existir tokens, claves privadas ni credenciales incorporadas al frontend.

## 10.5. SEC-006

Se utilizará una entrada de prueba:

```html
<img src=x onerror="window.__xssExecuted=true">
```

Se comprobará que:

- Se muestra como texto.
- No se crea un elemento HTML procedente de la entrada.
- No se ejecuta el código.
- El indicador de prueba `window.__xssExecuted` no cambia a `true`.

## 10.6. SEC-007

La auditoría de dependencias se realizará mediante las herramientas disponibles en el proyecto.

Las alertas detectadas deberán analizarse, corregirse o justificarse.

Una auditoría sin alertas no equivale a una garantía absoluta de seguridad.

---

# 11. Pruebas de responsividad y accesibilidad

Archivo previsto: `responsive.spec.ts`.

| ID | Prueba | Resultado esperado |
|---|---|---|
| RES-001 | Móvil pequeño de 320 px. | Interfaz utilizable. |
| RES-002 | Móviles de 360, 390 y 430 px. | Diseño adaptado. |
| RES-003 | Tablet y escritorio. | Diseño proporcionado. |
| RES-004 | Comprobar desbordamientos. | Sin desplazamiento horizontal innecesario. |
| RES-005 | Comprobar botones. | Objetivo táctil de diseño de aproximadamente 44 × 44 px como mínimo. |
| RES-006 | Mostrar textos largos. | Sin solapamientos ni roturas visuales. |
| RES-007 | Comprobar feedback. | No depende exclusivamente del color. |
| RES-008 | Navegación con teclado. | Controles principales utilizables. |
| RES-009 | Cambiar orientación. | Interfaz utilizable en vertical y horizontal. |
| RES-010 | Móvil extremadamente estrecho de 280 px. | Interfaz utilizable y sin desplazamiento horizontal innecesario. |

## 11.1. Comprobaciones de accesibilidad

Se comprobarán:

- Visibilidad del foco.
- Orden lógico de navegación.
- Activación de controles mediante teclado.
- Etiquetas accesibles.
- Contraste.
- Comunicación del resultado de las adivinanzas.
- Actualización del foco después de cambios de pantalla.
- Preferencia de movimiento reducido cuando existan animaciones.

Se utilizará una región accesible para comunicar el resultado de una adivinanza.

El objetivo táctil de 44 × 44 píxeles será una decisión de diseño del proyecto, no una afirmación de cumplimiento automático de todas las normas de accesibilidad.

---

# 12. Casos negativos y relación con las pruebas

| ID | Situación | Prueba asociada | Resultado esperado |
|---|---|---|---|
| NEG-01 | Banco con 19 preguntas. | UNIT-002 | Rechazo. |
| NEG-02 | Banco con 21 preguntas. | UNIT-003 | Rechazo. |
| NEG-03 | Pregunta con tres opciones. | UNIT-007 | Rechazo. |
| NEG-04 | Pregunta con cinco opciones. | UNIT-008 | Rechazo. |
| NEG-05 | Pregunta sin identificador. | UNIT-004 | Rechazo. |
| NEG-06 | Preguntas con identificadores duplicados. | UNIT-005 | Rechazo. |
| NEG-07 | Opciones con identificadores duplicados. | UNIT-010 | Rechazo. |
| NEG-08 | Opción vacía. | UNIT-011 | Rechazo. |
| NEG-09 | B intenta adivinar antes de tiempo. | UNIT-020 | Rechazo. |
| NEG-10 | Intentar finalizar con preguntas pendientes. | UNIT-027 | Rechazo. |
| NEG-11 | Introducir un identificador de opción inexistente. | UNIT-061 | Rechazo. |
| NEG-12 | Registrar repetidamente la misma adivinanza. | UNIT-022 | No se duplican puntos. |
| NEG-13 | Pulsaciones rápidas y repetidas. | E2E-010 | No se duplican acciones. |
| NEG-14 | Modificar respuesta confirmada. | UNIT-062 | Rechazo. |
| NEG-15 | Recargar durante una partida. | SEC-004 | Vuelta al inicio. |
| NEG-16 | Desconectar internet durante una partida. | OFF-002 | La partida continúa. |
| NEG-17 | Nombre con contenido malicioso. | SEC-006 | Se representa como texto. |
| NEG-18 | Utilizar pantalla de 280 px. | RES-010 | Interfaz utilizable. |

Además de estas situaciones, se probarán estados internos artificiales que no deberían poder producirse mediante la interfaz normal.

---

# 13. Orden de ejecución

Las pruebas se desarrollarán y ejecutarán progresivamente.

## Etapa 1. Análisis estático

- Comprobación de TypeScript.
- ESLint.
- Revisión de errores de compilación.

## Etapa 2. Pruebas unitarias

- Validación del banco.
- Reglas del juego.
- Transiciones.
- Puntuaciones.
- Integridad del estado.

## Etapa 3. Pruebas de integración

- Controlador.
- Dominio.
- Actualización de estado.
- Representación de datos.

## Etapa 4. Pruebas de interfaz y E2E

- Pantallas.
- Tarjetas.
- Botones.
- Transiciones.
- Partidas completas.
- Reinicio.

## Etapa 5. Offline y seguridad

- Caché.
- Service Worker.
- Desconexión.
- Actualizaciones.
- Entradas maliciosas.
- Auditoría de dependencias.

## Etapa 6. Pruebas de dispositivos físicos

- Android.
- iOS.
- Tablet.
- Escritorio.

## Etapa 7. Regresión final

Ejecución del conjunto completo de pruebas después de las correcciones finales.

---

# 14. Comandos de validación previstos

Los comandos se configurarán en `package.json` durante la inicialización del proyecto.

| Comando | Función |
|---|---|
| `npm run typecheck` | Comprobar tipos. |
| `npm run lint` | Analizar el código. |
| `npm run test` | Ejecutar pruebas unitarias. |
| `npm run test:e2e` | Ejecutar pruebas E2E. |
| `npm run build` | Construir la aplicación. |
| `npm run preview` | Probar la compilación. |
| `npm audit` | Auditar dependencias. |

Las pruebas se diseñarán para que sean repetibles y no necesiten introducir manualmente las 80 decisiones de cada partida.

---

# 15. Registro de resultados

Cada ejecución relevante registrará:

- Fecha.
- Commit probado.
- Entorno.
- Identificador de prueba.
- Resultado obtenido.
- Incidencias.
- Correcciones realizadas.

Se utilizarán los siguientes estados:

| Estado | Significado |
|---|---|
| `NOT_IMPLEMENTED` | Funcionalidad no implementada. |
| `NOT_TESTED` | Prueba todavía no ejecutada. |
| `PASSED` | Prueba superada con evidencia. |
| `FAILED` | Prueba fallida. |
| `BLOCKED` | Prueba bloqueada por otra dependencia. |
| `NOT_APPLICABLE` | No aplicable, con justificación. |

Las pruebas E2E fallidas podrán conservar capturas, trazas, mensajes de error y registros de consola.

No se marcarán pruebas como superadas por el mero hecho de haber escrito su definición.

---

# 16. Gestión de errores

Cuando una prueba falle:

1. Reproducir el error.
2. Identificar el módulo responsable.
3. Analizar la causa.
4. Documentar la incidencia.
5. Corregir la implementación.
6. Ejecutar nuevamente la prueba.
7. Ejecutar las pruebas relacionadas.
8. Comprobar que no aparecen regresiones.

Cuando el error revele un requisito ambiguo, se revisará primero `requirements.md`.

Cuando afecte a la estructura técnica, se revisará `architecture.md`.

No se introducirán excepciones que contradigan las reglas generales del producto simplemente para conseguir que una prueba pase.

---

# 17. Criterios de finalización

El MVP podrá considerarse validado cuando:

- Todos los criterios de aceptación aplicables hayan superado sus pruebas.
- Los 18 casos negativos estén comprobados.
- No existan errores críticos o altos sin resolver.
- Las pruebas unitarias se ejecuten correctamente.
- Las pruebas de integración se ejecuten correctamente.
- Los recorridos E2E principales finalicen correctamente.
- Se haya validado el funcionamiento offline.
- Se haya comprobado la privacidad de las respuestas.
- Se hayan revisado las dependencias.
- La interfaz sea utilizable en los tamaños previstos.
- Se hayan realizado pruebas en dispositivos físicos.
- La documentación refleje el estado real de implementación.

Los riesgos aceptados deberán quedar documentados.

---

# 18. Trazabilidad

La relación detallada entre criterios de aceptación, casos negativos y pruebas se encuentra en:

`traceability-matrix.md`

Este documento complementa el plan de pruebas y forma parte de la documentación de referencia.

Cualquier modificación de un criterio deberá comprobar su impacto en la matriz.

---

# 19. Estado del documento

**Versión:** 0.2\
**Estado:** Plan de pruebas definido, pendiente de ejecución.

Las pruebas descritas son especificaciones de validación y todavía no constituyen resultados de ejecución.

Su implementación comenzará durante las fases de desarrollo correspondientes.

El proyecto utilizará las pruebas como instrumento para orientar la programación, detectar errores y demostrar que cada funcionalidad satisface sus requisitos.
