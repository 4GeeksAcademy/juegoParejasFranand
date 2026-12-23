
# Architecture.md

**Proyecto:** JuegoParejasFranand\
**Producto:** Couple Quiz\
**Versión:** 0.2\
**Fecha:** 23/12/2026\
**Estado:** Arquitectura revisada y ratificada como base de implementación.

---

# 1. Objetivo de la arquitectura

Definir una arquitectura sencilla, modular y mantenible para una aplicación web interactiva dirigida a dos participantes que comparten un único dispositivo.

La arquitectura deberá permitir:

- Ejecutar una partida completa en un único dispositivo.
- Funcionar sin conexión después de la preparación inicial de la PWA.
- Separar las reglas del juego de la interfaz gráfica.
- Evitar el almacenamiento persistente de datos personales.
- Facilitar las pruebas automatizadas.
- Permitir modificar el diseño sin alterar las reglas.
- Facilitar futuras ampliaciones sin introducir complejidad innecesaria.

## 1.1. Principio arquitectónico

La lógica del juego será independiente del navegador, de la interfaz gráfica y de las herramientas de construcción.

El dominio contendrá las reglas y restricciones.

La aplicación coordinará las operaciones.

Los datos proporcionarán el banco de preguntas.

La interfaz representará el estado y comunicará las acciones del usuario.

---

# 2. Arquitectura general

Se utilizará una arquitectura frontend modular, organizada por responsabilidades.

No se incorporará una arquitectura cliente-servidor, microservicios ni una arquitectura hexagonal completa.

Su complejidad no estaría justificada para el MVP.

```mermaid
flowchart TD
    A["Usuario"] --> B["Interfaz gráfica"]

    B --> C["Controlador de aplicación"]

    C --> D["Dominio del juego"]

    D --> E["Estado de partida"]
    D --> F["Reglas y transiciones"]
    D --> G["Validaciones"]
    D --> H["Cálculo de puntuaciones"]

    C --> I["Banco de preguntas"]

    C --> J["Actualización de interfaz"]

    K["Vite"] --> L["Aplicación compilada"]
    L --> M["PWA / Service Worker"]

    M --> B
```

## 2.1. Responsabilidades

**Interfaz gráfica:** presenta las preguntas, respuestas, transiciones y resultados.

**Controlador:** recibe las acciones de la interfaz, las coordina con el dominio y prepara los datos necesarios para la presentación.

**Dominio:** valida las acciones, administra el estado, aplica las transiciones y calcula los resultados.

**Banco de preguntas:** contiene los datos estáticos de las 20 preguntas.

**PWA:** conserva los recursos estáticos necesarios para ejecutar la aplicación sin conexión.

---

# 3. Estructura de carpetas

```text
couple-quiz/
│
├── public/
│   └── icons/
│       ├── icon-192.png
│       └── icon-512.png
│
├── src/
│   │
│   ├── app/
│   │   └── gameController.ts
│   │
│   ├── domain/
│   │   ├── model.ts
│   │   ├── gameReducer.ts
│   │   ├── scoring.ts
│   │   └── validation.ts
│   │
│   ├── data/
│   │   └── questions.ts
│   │
│   ├── ui/
│   │   ├── renderApp.ts
│   │   │
│   │   ├── screens/
│   │   │   ├── startScreen.ts
│   │   │   ├── questionScreen.ts
│   │   │   ├── handoffScreen.ts
│   │   │   └── resultsScreen.ts
│   │   │
│   │   └── components/
│   │       ├── questionCard.ts
│   │       ├── optionButton.ts
│   │       └── progressBar.ts
│   │
│   ├── styles/
│   │   └── main.css
│   │
│   └── main.ts
│
tests/
│
├── fixtures/
│   └── gameScenarios.ts
│
├── unit/
│   ├── gameReducer.test.ts
│   ├── scoring.test.ts
│   └── validation.test.ts
│
├── integration/
│   └── gameController.integration.test.ts
│
└── e2e/
|   ├── completeGame.spec.ts
|   ├── offline.spec.ts
|   ├── responsive.spec.ts
|   ├── ui.spec.ts
|   └── security.spec.ts
|
├── docs/
│   ├── requirements.md
│   ├── architecture.md
│   ├── test-plan.md
│   ├── traceability-matrix.md
│   ├── question-bank.md
│   ├── discovery-approval.md
│   │
│   └── decisions/
│       ├── ADR-001-no-backend.md
│       ├── ADR-002-volatile-memory.md
│       └── ADR-003-pwa-strategy.md
│
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
├── eslint.config.js
├── AGENTS.md
├── .gitignore
└── README.md
```

---

# 4. Contratos y dependencias entre módulos

Se establecerán reglas de importación para evitar dependencias circulares y responsabilidades mezcladas.

| Módulo | Puede depender de | No debe depender de |
|---|---|---|
| Domain | Otros módulos del dominio | UI, navegador, Vite |
| Data | Tipos del dominio | Controlador, UI |
| App | Domain y Data | Componentes visuales directamente |
| UI | Interfaces de presentación y tipos necesarios | Reglas de puntuación y validación del dominio |
| Main | App, UI y configuración | Lógica duplicada del dominio |

## 4.1. Regla fundamental

Las dependencias deben apuntar hacia el dominio, no al revés.

```text
Correcto:

UI → Controller → Domain

App → Data
App → Domain

Data → Domain (tipos)

Incorrecto:

Domain → UI
Domain → DOM
Domain → Browser Storage
Domain → Data/questions.ts
```

El dominio no debe conocer el archivo donde se almacenan las preguntas.

Recibirá únicamente la información necesaria para validar las operaciones de juego.

---

# 5. Modelo de datos y estado

El estado de la partida será único y vivirá en memoria.

Se utilizará TypeScript estricto y estructuras inmutables.

## 5.1. Identificadores de participantes

```typescript
type ParticipantId = "A" | "B";

interface Participant {
  readonly id: ParticipantId;
  readonly name: string;
}
```

Los identificadores internos no dependerán de los nombres visibles.

Dos participantes podrán utilizar el mismo nombre sin provocar confusión en el sistema.

## 5.2. Preguntas y opciones

```typescript
interface Option {
  readonly id: string;
  readonly text: string;
}

interface Question {
  readonly id: string;
  readonly text: string;
  readonly options: readonly Option[];
}
```

`Question` y `Option` representan el banco completo de contenido.

El banco será importado desde `data/questions.ts`.

## 5.3. Metadatos de preguntas

Se incorporará una estructura específica para representar la información mínima que necesita el dominio para validar las acciones.

```typescript
interface QuestionMetadata {
  readonly id: string;
  readonly optionIds: readonly string[];
}
```

Su función es permitir que el dominio:

- Identifique la pregunta actual.
- Compruebe que una opción pertenece a esa pregunta.
- Compruebe que todos los identificadores son válidos.
- Evite registrar opciones inexistentes.
- Mantenga la independencia respecto al contenido textual del banco.

Los metadatos no contendrán enunciados ni textos descriptivos de las opciones.

### Ejemplo conceptual

Una pregunta del banco:

```typescript
const question: Question = {
  id: "q01",
  text: "En un día libre, ¿qué plan elegiría?",
  options: [
    { id: "q01_a", text: "Descansar en casa" },
    { id: "q01_b", text: "Salir a pasear" },
    { id: "q01_c", text: "Practicar deporte" },
    { id: "q01_d", text: "Quedar con amigos" }
  ]
};
```

Sus metadatos serán:

```typescript
const metadata: QuestionMetadata = {
  id: "q01",
  optionIds: [
    "q01_a",
    "q01_b",
    "q01_c",
    "q01_d"
  ]
};
```

El dominio podrá validar las opciones sin necesitar conocer sus textos.

## 5.4. Fases del juego

```typescript
type GamePhase =
  | "idle"
  | "answering_A"
  | "handoff_to_B"
  | "guessing_A_by_B"
  | "answering_B"
  | "handoff_to_A"
  | "guessing_B_by_A"
  | "finished";
```

La nomenclatura se mantendrá estable durante todo el proyecto.

`guessing_A_by_B` significa que B está intentando adivinar las respuestas de A.

`guessing_B_by_A` significa que A está intentando adivinar las respuestas de B.

## 5.5. Estructuras de respuestas

```typescript
type AnswerMap = Readonly<Record<string, string>>;

interface GameAnswers {
  readonly A: AnswerMap;
  readonly B: AnswerMap;
}

interface GameGuesses {
  readonly A: AnswerMap;
  readonly B: AnswerMap;
}
```

Las claves serán identificadores de preguntas y los valores serán identificadores de opciones.

Correspondencia:

- `answers.A`: respuestas personales de A.
- `answers.B`: respuestas personales de B.
- `guesses.A`: adivinanzas realizadas por A.
- `guesses.B`: adivinanzas realizadas por B.

## 5.6. Estado global

```typescript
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

### Responsabilidades de cada propiedad

**phase:** identifica la fase actual de la partida.

**participants:** conserva los nombres e identificadores de ambos participantes.

**questionMetadata:** contiene los identificadores de las 20 preguntas y sus opciones.

**answers:** almacena las respuestas personales definitivas.

**guesses:** almacena las adivinanzas definitivas.

**currentQuestionIndex:** identifica la pregunta activa, cuando existe una fase de preguntas.

**pendingOptionId:** conserva la selección provisional de una respuesta personal antes de confirmarla.

### Reglas del estado

1. No se modificarán directamente los objetos existentes.
2. Las actualizaciones se realizarán mediante nuevas estructuras.
3. No se almacenarán datos derivados si pueden calcularse.
4. No existirá más de una fuente de verdad.
5. Las acciones deberán validarse antes de actualizar el estado.
6. `pendingOptionId` solamente podrá contener una selección provisional durante las fases de respuesta personal.
7. Las fases de adivinanza no utilizarán selecciones provisionales.
8. En las fases con preguntas activas, el índice estará comprendido entre 0 y 19.
9. En las fases sin pregunta activa, el índice se mantendrá en cero.
10. El estado `finished` conservará los datos necesarios para mostrar los resultados hasta que se inicie una nueva partida.

En el estado inicial `idle`, el banco de metadatos estará vacío y las estructuras de respuestas y adivinanzas estarán vacías.

---

# 6. Validaciones, inicialización y transiciones

`gameReducer.ts` será responsable de aplicar las acciones válidas sobre el estado de la partida.

`validation.ts` contendrá las funciones de validación necesarias.

El controlador será responsable de coordinar la validación del banco completo y el inicio de la partida.

## 6.1. Separación de responsabilidades de validación

Existirán dos niveles de validación.

### A. Validación del banco completo

Responsable: `domain/validation.ts`.

Función prevista:

```typescript
validateQuestionBank(questions)
```

Esta función recibirá el banco completo y comprobará:

- Existencia de exactamente 20 preguntas.
- Identificadores de preguntas no vacíos y únicos.
- Existencia de exactamente cuatro opciones por pregunta.
- Identificadores de opciones no vacíos y únicos globalmente.
- Enunciados no vacíos.
- Textos de opciones no vacíos.
- Textos de opciones no duplicados dentro de una misma pregunta.

Devolverá un resultado de validación que permita conocer si el banco es válido y, cuando no lo sea, identificar los errores encontrados.

### B. Validación de metadatos

Responsable: `domain/validation.ts`, utilizada por `gameReducer.ts`.

Función prevista:

```typescript
validateQuestionMetadata(metadata)
```

Esta función comprobará:

- Existencia de exactamente 20 elementos.
- Identificadores de preguntas válidos y únicos.
- Cuatro identificadores de opción por pregunta.
- Identificadores de opciones no vacíos.
- Identificadores de opciones únicos globalmente.

Esta validación protege el dominio frente a metadatos incompletos o inválidos.

No necesita conocer los textos de las preguntas.

### Diferencia entre ambas validaciones

| Validación | Qué comprueba | Cuándo |
|---|---|---|
| `validateQuestionBank()` | Estructura y contenido completo | Antes de iniciar la partida |
| `validateQuestionMetadata()` | Estructura mínima necesaria para el dominio | Al recibir `START_GAME` |

El dominio no confiará exclusivamente en el controlador.

Aunque el controlador valide previamente el banco, el dominio volverá a comprobar los metadatos que recibe.

---

## 6.2. Proceso de inicialización

El proceso será el siguiente:

```mermaid
flowchart TD
    A["Usuario pulsa comenzar"]
    B["gameController.ts"]
    C["Importar banco de preguntas"]
    D["validateQuestionBank()"]
    E{"¿Banco válido?"}
    F["Mostrar error controlado"]
    G["Extraer QuestionMetadata"]
    H["Construir START_GAME"]
    I["gameReducer.ts"]
    J["validateQuestionMetadata()"]
    K{"¿Metadatos válidos?"}
    L["Crear estado de partida"]
    M["Rechazar inicialización"]

    A --> B --> C --> D --> E
    E -->|No| F
    E -->|Sí| G --> H --> I --> J --> K
    K -->|Sí| L
    K -->|No| M
```

### Responsabilidad del controlador

`gameController.ts`:

1. Obtendrá el banco desde `data/questions.ts`.
2. Ejecutará `validateQuestionBank()`.
3. Si la validación falla, impedirá iniciar la partida.
4. Si la validación es correcta, extraerá los identificadores de preguntas y opciones.
5. Generará una estructura de `QuestionMetadata`.
6. Enviará la acción `START_GAME` al dominio.
7. Solicitará la actualización de la interfaz según el resultado.

La extracción de metadatos se realizará mediante una transformación de los datos validados:

```typescript
const questionMetadata = questions.map((question) => ({
  id: question.id,
  optionIds: question.options.map((option) => option.id)
}));
```

La transformación no modificará el banco original.

### Responsabilidad del dominio

`gameReducer.ts`:

1. Comprobará que la fase actual permite iniciar una partida.
2. Validará los metadatos recibidos.
3. Rechazará los metadatos inválidos.
4. Creará el nuevo estado únicamente si todas las comprobaciones son correctas.

El dominio no importará directamente `data/questions.ts`.

---

## 6.3. Acciones del juego

Se utilizará un tipo discriminado para identificar las acciones permitidas.

```typescript
type GameAction =
  | {
      type: "START_GAME";
      names: {
        A: string;
        B: string;
      };
      questionMetadata: readonly QuestionMetadata[];
    }
  | {
      type: "SELECT_ANSWER";
      optionId: string;
    }
  | {
      type: "CONFIRM_ANSWER";
    }
  | {
      type: "SUBMIT_GUESS";
      optionId: string;
    }
  | {
      type: "CONTINUE";
    }
  | {
      type: "CONTINUE_HANDOFF";
    }
  | {
      type: "NEW_GAME";
    };
```

## 6.4. Resultado de las transiciones

La función de transición devolverá un resultado controlado.

```typescript
type TransitionResult =
  | {
      success: true;
      state: GameState;
    }
  | {
      success: false;
      error: string;
    };
```

Una acción inválida no modificará el estado existente.

El controlador gestionará los errores devueltos y evitará que los mensajes técnicos internos se presenten directamente al usuario.

## 6.5. Identificación de la pregunta activa

Durante una fase de preguntas, el dominio obtendrá la pregunta activa mediante:

- `currentQuestionIndex`.
- `questionMetadata[currentQuestionIndex]`.

A partir de los metadatos podrá comprobar:

- El identificador de la pregunta.
- Los identificadores de las cuatro opciones permitidas.

El texto del enunciado y de las opciones se obtendrá del banco de preguntas validado, mediante la información preparada por el controlador para la interfaz.

De este modo, el dominio puede validar una opción sin conocer su contenido visual.

## 6.6. Reglas de ejecución de acciones

### START_GAME

Solo se permitirá desde `idle`.

Deberá:

- Recibir nombres normalizados.
- Recibir exactamente 20 elementos de metadatos.
- Validar todos los identificadores.
- Inicializar respuestas y adivinanzas vacías.
- Establecer `answering_A`.
- Establecer índice cero.
- Establecer `pendingOptionId` a `null`.

Si alguna comprobación falla, no se iniciará la partida.

### SELECT_ANSWER

Solo se permitirá durante:

- `answering_A`
- `answering_B`

Deberá:

- Identificar la pregunta activa.
- Comprobar que la opción pertenece a esa pregunta.
- Guardar o sustituir la selección provisional.
- No registrar todavía la respuesta definitiva.
- No incrementar el índice.

Se permitirá cambiar la selección antes de confirmar.

### CONFIRM_ANSWER

Solo se permitirá durante:

- `answering_A`
- `answering_B`

Deberá:

- Exigir una selección provisional válida.
- Comprobar que no existe una respuesta definitiva previa para la pregunta activa.
- Registrar la respuesta en el mapa del participante correspondiente.
- Eliminar la selección provisional.

Si quedan preguntas:

- Incrementará el índice exactamente una posición.

Si se confirma la pregunta número 20:

- Durante `answering_A`, pasará a `handoff_to_B`.
- Durante `answering_B`, pasará a `handoff_to_A`.
- Reiniciará el índice a cero.

### SUBMIT_GUESS

Solo se permitirá durante:

- `guessing_A_by_B`
- `guessing_B_by_A`

Deberá:

- Identificar la pregunta activa.
- Comprobar que la opción pertenece a esa pregunta.
- Comprobar que existe la respuesta original de la pareja.
- Comprobar que no existe una adivinanza previa para esa pregunta.
- Registrar inmediatamente la adivinanza.

La correspondencia será:

| Fase | Respuesta original | Adivinanza |
|---|---|---|
| `guessing_A_by_B` | `answers.A` | `guesses.B` |
| `guessing_B_by_A` | `answers.B` | `guesses.A` |

El índice no avanzará al registrar una adivinanza.

El resultado deberá permanecer disponible para la interfaz.

### CONTINUE

Solo se permitirá durante:

- `guessing_A_by_B`
- `guessing_B_by_A`

Deberá comprobar que existe una adivinanza para la pregunta activa.

Si existen preguntas pendientes:

- Incrementará el índice exactamente una posición.

Si se ha completado la última pregunta:

- Durante `guessing_A_by_B`, cambiará a `answering_B`.
- Durante `guessing_B_by_A`, cambiará a `finished`.
- Reiniciará el índice a cero.

No se permitirá continuar cuando la pregunta actual no haya sido adivinada.

### CONTINUE_HANDOFF

Solo se permitirá durante:

- `handoff_to_B`
- `handoff_to_A`

Comportamiento:

- Desde `handoff_to_B`, pasará a `guessing_A_by_B`.
- Desde `handoff_to_A`, pasará a `guessing_B_by_A`.

Reiniciará el índice a cero.

### NEW_GAME

Solo se permitirá desde `finished`.

Deberá:

- Eliminar las referencias al estado anterior.
- Reiniciar los mapas de respuestas.
- Reiniciar los mapas de adivinanzas.
- Vaciar los metadatos de la partida anterior.
- Restablecer los participantes.
- Volver a `idle`.
- Reiniciar el índice.
- Limpiar cualquier selección provisional.

No se utilizará almacenamiento persistente.

## 6.7. Reglas de integridad

El dominio deberá impedir:

1. Responder fuera de las fases personales.
2. Adivinar fuera de las fases de adivinanza.
3. Seleccionar una opción inexistente.
4. Seleccionar una opción perteneciente a otra pregunta.
5. Confirmar una respuesta sin selección provisional.
6. Confirmar una respuesta previamente registrada.
7. Registrar dos adivinanzas para una misma pregunta.
8. Adivinar sin que exista una respuesta original.
9. Continuar sin haber registrado la adivinanza.
10. Cambiar de fase prematuramente.
11. Finalizar una fase incompleta.
12. Utilizar índices fuera del rango permitido.

Una acción inválida no modificará el estado.

## 6.8. Gestión del feedback

Durante las fases de adivinanza no se almacenará un resultado independiente por pregunta.

La interfaz derivará el feedback a partir de:

- La respuesta original de la pareja.
- La adivinanza del participante actual.
- La pregunta activa.

Ejemplo:

```typescript
const isCorrect =
  guessedOptionId === correctOptionId;
```

Se utilizarán los identificadores:

- `correctOptionId`: opción original de la pareja.
- `guessedOptionId`: opción registrada por quien adivina.

No se mantendrá una segunda copia del resultado.

El feedback permanecerá visible hasta ejecutar `CONTINUE`.

Las opciones quedarán bloqueadas después de registrar una adivinanza.

---

# 7. Gestión de puntuaciones

`scoring.ts` contendrá las funciones de cálculo.

Las puntuaciones se derivarán exclusivamente de `answers` y `guesses`.

## 7.1. Reglas

- A obtiene puntos al adivinar las respuestas de B.
- B obtiene puntos al adivinar las respuestas de A.
- Cada acierto suma un punto.
- Cada fallo suma cero puntos.
- No existen puntos negativos.
- Máximo de 20 puntos por participante.

## 7.2. Resultado

```typescript
interface ParticipantScore {
  participantId: ParticipantId;
  correctAnswers: number;
  totalQuestions: number;
  percentage: number;
}

interface GameResults {
  A: ParticipantScore;
  B: ParticipantScore;
  winner: ParticipantId | "tie";
}
```

El cálculo de resultados solo se considerará válido para una partida completa.

No se incorporará una propiedad `score` independiente a `GameState`.

## 7.3. Funciones previstas

- `calculateParticipantScore()`
- `calculateGameResults()`
- `calculatePercentage()`

Estas funciones deberán ser puras y comprobables mediante pruebas unitarias.

---

# 8. Flujo interno de datos

Ejemplo de una adivinanza:

```mermaid
sequenceDiagram
    actor User as Usuario
    participant UI as Interfaz
    participant C as Controller
    participant D as Domain

    User->>UI: Selecciona opción
    UI->>C: SUBMIT_GUESS
    C->>D: Validar acción
    D->>D: Comprobar pregunta y opción
    D->>D: Registrar adivinanza
    D-->>C: Nuevo estado
    C->>C: Obtener respuesta original
    C->>C: Derivar feedback
    C->>UI: Actualizar presentación
    UI-->>User: Mostrar acierto o error
```

El recorrido será:

1. El usuario selecciona una opción.
2. La interfaz comunica la acción al controlador.
3. El controlador transmite la acción al dominio.
4. El dominio valida las condiciones.
5. El estado se actualiza si la acción es correcta.
6. El controlador obtiene los datos necesarios para presentar el resultado.
7. La interfaz muestra el feedback.
8. El participante pulsa «Siguiente».
9. El controlador envía `CONTINUE`.
10. El dominio avanza o realiza la transición correspondiente.

---

# 9. Arquitectura de la interfaz gráfica

Se utilizarán HTML5, TypeScript nativo y API DOM.

No se incorporará React ni otro framework de componentes.

## 9.1. Renderizado

`renderApp.ts` identificará la fase de la partida y solicitará la pantalla correspondiente.

Cada pantalla recibirá los datos y las acciones necesarias para su representación.

## 9.2. Una tarjeta, dos modalidades

`questionScreen.ts` utilizará el mismo componente de pregunta en dos modalidades:

**answer:** responder sobre uno mismo.

**guess:** intentar adivinar la respuesta de la pareja.

La estructura visual principal será reutilizada.

## 9.3. Diferencias de interacción

### Modo answer

- Seleccionar opción.
- Modificar selección provisional.
- Pulsar «Confirmar respuesta».
- Registrar y avanzar inmediatamente.

No se mostrará un botón independiente «Siguiente» para esta modalidad.

### Modo guess

- Seleccionar opción.
- Evaluar inmediatamente.
- Mostrar feedback.
- Bloquear opciones.
- Pulsar «Siguiente» para avanzar.

## 9.4. Representación segura

Los datos introducidos por los participantes y los textos de las preguntas se representarán mediante métodos seguros del DOM.

Se utilizará `textContent` para contenido textual.

Se evitará insertar contenido no confiable mediante `innerHTML`.

Los estados visuales incluirán color, iconos y texto descriptivo.

No dependerán únicamente del color.

## 9.5. Actualización de pantalla

Se utilizará un renderizado de la pantalla activa cuando cambie el estado relevante.

Para el alcance del MVP esta solución será suficientemente eficiente y sencilla.

No se incorporará un motor de renderizado adicional.

---

# 10. Diseño y estilos

Tecnologías:

- HTML5.
- TypeScript.
- Tailwind CSS 4.
- CSS complementario.

Tailwind se instalará mediante su plugin oficial para Vite.

El archivo `main.css` contendrá la importación de Tailwind y los estilos complementarios específicos.

Se seguirá una estrategia mobile-first.

El diseño deberá contemplar:

- Botones grandes y cómodos.
- Tarjetas adaptables.
- Contraste suficiente.
- Espaciado adecuado.
- Diseño vertical y horizontal.
- Textos largos.
- Accesibilidad mediante teclado.
- Respeto a la preferencia de movimiento reducido.

Se evitarán clases generadas mediante concatenaciones dinámicas que Tailwind no pueda detectar durante la compilación.

---

# 11. Arquitectura offline y PWA

Se utilizará:

- Vite.
- `vite-plugin-pwa`.
- Estrategia `generateSW`.
- Manifiesto PWA.
- Service Worker generado.
- Caché de archivos estáticos.

## 11.1. Estrategia

Se empleará `generateSW` porque la aplicación no necesita comportamientos complejos de red ni operaciones personalizadas en el Service Worker.

La generación automática reducirá el código propio que necesitamos mantener.

## 11.2. Recursos almacenados

Se conservarán los recursos estáticos necesarios:

- HTML.
- JavaScript.
- CSS.
- Iconos.
- Manifiesto.
- Otros recursos necesarios para abrir la aplicación.

No se almacenarán respuestas personales ni puntuaciones en la caché.

## 11.3. Primera carga

La primera visita y preparación de los recursos podrá necesitar conexión.

La versión de producción utilizará HTTPS.

Después de preparar correctamente los recursos y activar el Service Worker, la aplicación deberá poder abrirse sin conexión.

## 11.4. Actualizaciones

Se utilizará una estrategia de actualización mediante aviso.

El comportamiento previsto será:

1. Detectar una nueva versión.
2. Mantener la versión actual durante una partida.
3. Informar al usuario cuando corresponda.
4. Permitir aplicar la actualización desde `idle` o `finished`.
5. Aplicar los nuevos recursos de manera controlada.
6. Evitar mezclas incompatibles de recursos de diferentes versiones.

No se provocará una recarga automática durante una partida activa.

La configuración concreta deberá verificarse mediante las pruebas offline.

---

# 12. Almacenamiento y privacidad

Se utilizará exclusivamente memoria de ejecución de JavaScript.

No se utilizarán:

- Backend.
- API externa.
- Base de datos.
- LocalStorage.
- SessionStorage.
- IndexedDB.
- Cookies para respuestas.
- Sincronización en la nube.

Las respuestas existirán mientras la aplicación mantenga el estado de la partida en memoria.

Al recargar o destruir completamente el contexto de ejecución, la partida no podrá recuperarse mediante el programa.

La aplicación no garantizará el borrado físico inmediato de todos los datos de memoria gestionados por el navegador o el sistema operativo.

La caché PWA almacenará recursos de ejecución, nunca datos de juego.

---

# 13. Seguridad

Se aplicarán estas medidas:

- No incorporar claves privadas ni secretos.
- No transmitir respuestas a servicios remotos.
- Utilizar métodos seguros para representar entradas.
- Validar opciones e identificadores.
- Rechazar transiciones inválidas.
- Evitar dependencias innecesarias.
- Mantener el archivo de bloqueo de dependencias.
- Ejecutar auditorías de dependencias.
- Evitar recursos externos innecesarios.
- Utilizar HTTPS en producción.
- Evaluar una política CSP compatible con la aplicación.

No se utilizarán técnicas de ofuscación o cifrado del código como medidas de protección.

El código frontend será inspeccionable.

---

# 14. Herramientas y dependencias

## 14.1. Desarrollo y construcción

| Dependencia | Responsabilidad |
|---|---|
| TypeScript | Tipado estático |
| Vite | Servidor de desarrollo y compilación |
| Tailwind CSS | Estilos |
| @tailwindcss/vite | Integración de Tailwind |
| vite-plugin-pwa | Generación de PWA y Service Worker |

## 14.2. Calidad y pruebas

| Dependencia | Responsabilidad |
|---|---|
| Vitest | Pruebas unitarias |
| Playwright | Pruebas de navegador |
| ESLint | Análisis estático |
| typescript-eslint | Análisis de código TypeScript |
| TypeScript Compiler | Comprobación de tipos |

Se evitarán bibliotecas adicionales mientras no exista una necesidad concreta.

Las dependencias y versiones se fijarán mediante `package-lock.json`.

---

# 15. Comandos de proyecto previstos

El proyecto ofrecerá, como mínimo, los siguientes comandos:

| Comando | Propósito |
|---|---|
| `npm run dev` | Iniciar entorno de desarrollo |
| `npm run build` | Construir aplicación de producción |
| `npm run preview` | Probar la construcción |
| `npm run typecheck` | Comprobar tipos |
| `npm run lint` | Analizar código |
| `npm run test` | Ejecutar pruebas unitarias |
| `npm run test:e2e` | Ejecutar pruebas de navegador |
| `npm run test:e2e:ui` | Ejecutar pruebas E2E en modo visual |

La construcción deberá incorporar comprobación de tipos y las validaciones establecidas.

Las pruebas de Service Worker se realizarán sobre una versión compilada cuando corresponda.

---

# 16. Criterios de calidad arquitectónica

Consideraremos que la arquitectura se ha respetado cuando:

1. El dominio no dependa de la interfaz.
2. El dominio no dependa directamente del banco de datos.
3. El controlador valide el banco antes de iniciar la partida.
4. El dominio valide los metadatos recibidos.
5. Los identificadores de opciones sean únicos globalmente.
6. Todas las transiciones estén protegidas.
7. Las respuestas y adivinanzas se registren correctamente.
8. El feedback permanezca visible hasta continuar.
9. Las puntuaciones sean resultados derivados.
10. El estado tenga una única fuente de verdad.
11. No existan respuestas almacenadas persistentemente.
12. La aplicación pueda funcionar sin servicios externos.
13. El banco pueda modificarse sin rehacer el controlador.
14. La interfaz pueda modificarse sin alterar las reglas.
15. Las principales funcionalidades dispongan de pruebas automatizadas.

---

# 17. Decisión final

Se establece como arquitectura de referencia una aplicación web frontend modular, desarrollada con TypeScript, Vite y Tailwind CSS, con PWA y funcionamiento offline.

La arquitectura incorpora una separación explícita entre:

- Validación del banco completo.
- Preparación de metadatos.
- Validación de metadatos en el dominio.
- Registro de respuestas.
- Registro de adivinanzas.
- Presentación del feedback.
- Cálculo de puntuaciones.

No se incorporará backend, base de datos ni inteligencia artificial en el producto final del MVP.

La arquitectura prioriza simplicidad, separación de responsabilidades, facilidad de pruebas y mantenimiento.
