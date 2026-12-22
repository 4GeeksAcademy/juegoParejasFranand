
# Architecture.md

**Proyecto:** Couple Quiz  
**Versión:** 0.1  
**Estado:** Propuesta de arquitectura para revisión  
**Tipo:** Aplicación web local-first, PWA y frontend sin backend.

---

## 1. Objetivo de la arquitectura

Definir una arquitectura sencilla, modular y mantenible para una aplicación web de preguntas en pareja.

La arquitectura debe permitir:

- Ejecutar una partida completa en un único dispositivo.
- Funcionar sin conexión después de la carga e instalación inicial.
- Mantener separadas las reglas del juego y la interfaz.
- Evitar almacenamiento persistente de datos personales.
- Facilitar las pruebas automatizadas.
- Permitir modificar el diseño sin alterar las reglas.
- Facilitar la incorporación de nuevas funcionalidades en el futuro.

### Principio arquitectónico

La lógica del juego será independiente del navegador, de la interfaz gráfica y de las herramientas de construcción.

El dominio contendrá las reglas. La interfaz se limitará a representar los datos y transmitir las acciones del usuario.

---

## 2. Arquitectura general

Se utilizará una arquitectura modular por responsabilidades, con separación entre dominio, aplicación, datos e interfaz.

No se incorporará una arquitectura de microservicios, cliente-servidor ni una arquitectura hexagonal completa. Su complejidad no estaría justificada.

### Diagrama general

```mermaid
flowchart TD
    A["Usuario"] --> B["Interfaz gráfica"]

    B --> C["Controlador de aplicación"]

    C --> D["Dominio del juego"]

    D --> E["Estado de partida"]
    D --> F["Reglas y transiciones"]
    D --> G["Cálculo de puntuaciones"]

    C --> H["Banco de preguntas"]

    C --> I["Actualización de interfaz"]

    J["Vite"] --> K["Aplicación compilada"]
    K --> L["PWA / Service Worker"]

    L --> B
```

### Responsabilidades

**Interfaz gráfica:** presenta las preguntas, opciones, transiciones y resultados.

**Controlador:** recibe las acciones de la interfaz, las transmite al dominio y actualiza la presentación.

**Dominio:** valida las acciones, administra las transiciones y calcula los resultados.

**Banco de preguntas:** contiene los datos estáticos de las 20 preguntas.

**PWA:** conserva los recursos estáticos necesarios para ejecutar la aplicación sin conexión.

---

## 3. Estructura definitiva de carpetas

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
├── tests/
│   ├── unit/
│   │   ├── gameReducer.test.ts
│   │   ├── scoring.test.ts
│   │   └── validation.test.ts
│   │
│   └── e2e/
│       ├── completeGame.spec.ts
│       ├── offline.spec.ts
│       └── responsive.spec.ts
│
├── docs/
│   ├── requirements.md
│   ├── architecture.md
│   ├── test-plan.md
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
└── README.md
```

### Justificación de la estructura

#### `app/`

Contendrá la coordinación del funcionamiento general.

`gameController.ts` será el intermediario entre la interfaz y el dominio.

No contendrá directamente las reglas para calcular puntuaciones o determinar si una respuesta es correcta.

#### `domain/`

Contendrá la lógica central del juego.

- `model.ts`: tipos, interfaces y estructuras de datos.
- `gameReducer.ts`: operaciones permitidas y transiciones de estado.
- `scoring.ts`: cálculo de resultados.
- `validation.ts`: validación del banco de preguntas y de los datos.

Esta carpeta será independiente del navegador.

#### `data/`

`questions.ts` contendrá el banco estático de preguntas.

Se validará antes de iniciar una partida.

#### `ui/`

Contendrá exclusivamente la presentación.

**Screens:**

- `startScreen.ts`: inicio y nombres.
- `questionScreen.ts`: responder o adivinar.
- `handoffScreen.ts`: transición entre participantes.
- `resultsScreen.ts`: puntuaciones finales.

**Components:**

- `questionCard.ts`: tarjeta de pregunta.
- `optionButton.ts`: botón de respuesta.
- `progressBar.ts`: indicador de progreso.

Los componentes no implementarán reglas de negocio.

#### `styles/`

Contendrá Tailwind CSS y los estilos complementarios específicos de la aplicación.

#### `tests/`

Separará las pruebas de dominio de las pruebas de navegación completa.

#### `docs/`

Conservará los documentos que definen el proyecto.

#### `AGENTS.md`

Contendrá instrucciones que los agentes de programación deberán respetar.

#### Archivos de configuración

- `package.json`: dependencias y comandos.
- `package-lock.json`: versiones concretas de dependencias instaladas.
- `tsconfig.json`: configuración de TypeScript.
- `vite.config.ts`: construcción y configuración PWA.
- `eslint.config.js`: reglas de análisis estático.
- `index.html`: documento HTML de entrada.

El manifiesto PWA y el Service Worker se generarán mediante la configuración del proyecto y la herramienta PWA. No mantendremos copias manuales innecesarias en `public/`.

---

## 4. Contratos y dependencias entre módulos

Estableceremos unas reglas de importación para evitar que los archivos terminen dependiendo unos de otros sin control.

| Módulo | Puede depender de | No debe depender de |
|---|---|---|
| Domain | Otros módulos del dominio | UI, navegador, Vite |
| Data | Tipos del dominio | Controlador, UI |
| App | Domain y Data | Componentes visuales directamente |
| UI | Tipos y estructuras de presentación | Reglas de puntuación, almacenamiento |
| Main | App, UI y configuración | Lógica duplicada del dominio |

### Regla fundamental

Las dependencias deben apuntar hacia el dominio, no al revés.

Ejemplo:

```text
Correcto:

UI → Controller → Domain

Incorrecto:

Domain → UI
Domain → DOM
Domain → Browser Storage
```

El dominio no debe conocer cómo se muestran las preguntas.

---

## 5. Modelo de datos y estado

El estado de la partida será único y vivirá en memoria.

Se utilizarán tipos estrictos de TypeScript.

### Participantes

```typescript
type ParticipantId = "A" | "B";

interface Participant {
  id: ParticipantId;
  name: string;
}
```

### Preguntas y opciones

```typescript
interface Option {
  id: string;
  text: string;
}

interface Question {
  id: string;
  text: string;
  options: Option[];
}
```

### Fases del juego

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

La notación `guessing_A_by_B` significa que B está intentando adivinar las respuestas de A.

### Respuestas

```typescript
type AnswerMap = Record<string, string>;

interface GameAnswers {
  A: AnswerMap;
  B: AnswerMap;
}

interface GameGuesses {
  A: AnswerMap;
  B: AnswerMap;
}
```

Las claves serán los identificadores de las preguntas y los valores serán los identificadores de las opciones.

### Estado global

```typescript
interface GameState {
  phase: GamePhase;

  participants: {
    A: Participant;
    B: Participant;
  };

  answers: GameAnswers;

  guesses: GameGuesses;

  currentQuestionIndex: number;

  pendingOptionId: string | null;
}
```

`pendingOptionId` representa la selección provisional de una respuesta personal antes de confirmarla.

El nombre de esta propiedad es siempre `pendingOptionId`, tanto en el modelo de datos (`GameState`) como en las acciones (`SELECT_ANSWER` la establece, `CONFIRM_ANSWER` la consume y la limpia) y en las reglas del controlador. No se utilizarán nombres alternativos como `selectedOptionId`, `tempSelection` o `currentSelection` en ningún módulo del dominio, del controlador ni de la interfaz.

Las adivinanzas se registrarán al seleccionarlas y se evaluarán inmediatamente.

La corrección se podrá derivar comparando la adivinanza almacenada con la respuesta de la pareja. No necesitamos guardar una segunda copia del resultado.

### Principios de gestión del estado

1. No modificar directamente objetos compartidos.
2. Utilizar actualizaciones controladas e inmutables.
3. No guardar datos derivados si pueden calcularse.
4. No mantener dos fuentes diferentes de verdad.
5. Validar todas las acciones antes de modificar el estado.

---

## 6. Gestión de transiciones

`gameReducer.ts` será responsable de aplicar las acciones válidas.

Las acciones se definirán mediante un tipo discriminado:

```typescript
type GameAction =
  | {
      type: "START_GAME";
      names: {
        A: string;
        B: string;
      };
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

Las acciones estarán sujetas al estado actual.

Ejemplos:

- `CONFIRM_ANSWER` solo se permitirá en fases de respuesta personal.
- `SUBMIT_GUESS` solo se permitirá en fases de adivinanza.
- `CONTINUE` solo se permitirá cuando exista una respuesta o adivinanza registrada.
- `CONTINUE_HANDOFF` solo se permitirá durante una transición.
- `NEW_GAME` solo iniciará una partida vacía.

La función de transición devolverá un resultado controlado:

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

Una acción inválida no modificará el estado actual.

No dependeremos únicamente de que los botones estén desactivados en la interfaz para proteger las reglas.


### 6.1. Reglas de ejecución de acciones

**CONFIRM_ANSWER**

- Solo se permitirá durante `answering_A` o `answering_B`.
- Será obligatorio disponer de una selección provisional válida.
- Registrará la respuesta personal.
- Eliminará la selección provisional.
- Incrementará el índice de pregunta.
- Si se ha completado la pregunta número 20, realizará la transición correspondiente.

**SUBMIT_GUESS**

- Solo se permitirá durante las fases de adivinanza.
- Comprobará que existe una respuesta original de la pareja.
- Validará el identificador de la opción.
- Registrará una única adivinanza.
- No incrementará el índice.
- El resultado se derivará comparando la adivinanza con la respuesta original.

**CONTINUE**

- Solo se permitirá durante una fase de adivinanza.
- Requerirá que la pregunta actual tenga una adivinanza registrada.
- Incrementará el índice cuando existan preguntas pendientes.
- Si se ha completado la última pregunta, realizará la transición correspondiente.

**CONTINUE_HANDOFF**

- Solo se permitirá durante `handoff_to_B` o `handoff_to_A`.
- Activará la siguiente fase.
- Reiniciará el índice de pregunta a cero.

**START_GAME**

- Solo se permitirá desde `idle`.
- Requerirá nombres normalizados y un banco de preguntas válido.
- Inicializará todas las estructuras de la partida.

**NEW_GAME**

- Solo se permitirá desde `finished`.
- Eliminará lógicamente todas las respuestas y adivinanzas de la partida anterior.
- Devolverá la aplicación a `idle`.
- Reiniciará el índice.
- Permitirá introducir nuevos nombres.

### 6.2. Gestión del feedback

Durante las fases de adivinanza no se almacenará un resultado independiente por pregunta.

La interfaz obtendrá el feedback mediante la comparación entre:

- La respuesta original de la pareja.
- La adivinanza registrada del participante actual.
- El identificador de la pregunta activa.

La existencia de una adivinanza para la pregunta actual determinará si el resultado ya debe mostrarse.

El feedback permanecerá visible hasta ejecutar `CONTINUE`.

### 6.3. Gestión del índice

El índice de pregunta se reiniciará a cero al comenzar cada fase de preguntas.

Durante una fase de adivinanza no avanzará al registrar la respuesta, sino al ejecutar `CONTINUE`.

Durante una fase de respuesta personal avanzará al confirmar la selección mediante `CONFIRM_ANSWER`.

El dominio impedirá cualquier índice fuera del intervalo válido de preguntas.

### 6.4. Error de inicialización

Si el banco de preguntas no supera la validación, no se permitirá iniciar una partida.

La aplicación mostrará un estado de error controlado y no permitirá ejecutar operaciones sobre un banco inválido.


## 7. Gestión de puntuaciones

`scoring.ts` contendrá las funciones necesarias para comparar respuestas.

Las reglas serán:

- A obtiene puntos al adivinar las respuestas de B.
- B obtiene puntos al adivinar las respuestas de A.
- Un acierto equivale a un punto.
- Un fallo equivale a cero puntos.
- No existen puntos negativos.

Las puntuaciones se calcularán a partir de las estructuras `answers` y `guesses`.

No se almacenará una variable independiente con la puntuación acumulada.

La función de cálculo recibirá los datos necesarios y devolverá un resultado:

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

Esta función solo deberá utilizarse para una partida completa.

---

## 8. Flujo interno de datos

Ejemplo de una selección de respuesta durante una adivinanza:

```mermaid
sequenceDiagram
    actor User as Usuario
    participant UI as Interfaz
    participant C as Controller
    participant D as Domain
    participant S as Estado

    User->>UI: Selecciona opción
    UI->>C: SUBMIT_GUESS
    C->>D: Validar y evaluar acción
    D->>S: Actualizar adivinanza
    D-->>C: Nuevo estado
    C->>UI: Solicitar renderizado
    UI-->>User: Mostrar respuesta y feedback
```

El recorrido será siempre:

1. El usuario interactúa con un elemento visual.
2. La interfaz comunica la acción al controlador.
3. El controlador transmite la acción al dominio.
4. El dominio comprueba las condiciones.
5. El estado se actualiza si la acción es válida.
6. La interfaz representa el nuevo estado.

---

## 9. Arquitectura de la interfaz gráfica

Utilizaremos TypeScript nativo y la API DOM del navegador.

No incorporaremos React ni otra biblioteca de componentes.

### Renderizado

`renderApp.ts` identificará la fase de la partida y mostrará la pantalla correspondiente.

Cada pantalla recibirá los datos necesarios para su representación y las funciones de interacción correspondientes.

### Una tarjeta, dos modalidades

`questionScreen.ts` utilizará el mismo componente de pregunta en dos modalidades:

**answer:** responder sobre uno mismo.

**guess:** intentar adivinar la respuesta de la pareja.

La diferencia estará en el comportamiento de selección y evaluación, no en la estructura visual principal.

### Renderizado de elementos

Se utilizarán elementos HTML semánticos y métodos seguros del DOM.

Los datos proporcionados por los participantes y los textos de las preguntas se insertarán mediante `textContent`, evitando interpretar contenido no confiable como HTML.

Los botones tendrán estados accesibles y controles de teclado.

El feedback incluirá:

- Color.
- Icono.
- Texto descriptivo.

No dependerá exclusivamente del color.

### Actualización de pantalla

Se utilizará un renderizado completo de la pantalla activa cuando cambie el estado relevante.

Dada la pequeña dimensión de la aplicación, esta solución será suficientemente eficiente y mucho más sencilla de mantener que incorporar un motor de renderizado o una biblioteca de estado.

---

## 10. Diseño y estilos

Tecnologías:

- HTML5.
- TypeScript.
- Tailwind CSS 4.
- CSS complementario.

Tailwind se instalará mediante su plugin oficial para Vite.

El archivo `main.css` contendrá la importación de Tailwind y los estilos específicos que no resulte conveniente expresar mediante utilidades.

Se evitarán clases generadas mediante concatenaciones dinámicas que Tailwind no pueda detectar durante la compilación.

El diseño seguirá estos principios:

1. Mobile-first.
2. Botones grandes y cómodos.
3. Tarjetas de pregunta de altura adaptable.
4. Contraste suficiente.
5. Diseño sin desplazamientos horizontales innecesarios.
6. Animaciones discretas y no intrusivas.
7. Compatibilidad con orientación vertical y horizontal.

---

## 11. Arquitectura offline y PWA

Se utilizará:

- Vite.
- `vite-plugin-pwa`.
- Estrategia `generateSW`.
- Manifiesto PWA.
- Service Worker generado.
- Caché de archivos estáticos.

### ¿Por qué generateSW?

Porque la aplicación no necesita comportamientos complejos de red ni operaciones personalizadas en el Service Worker.

La generación automática reduce código propio y posibles errores.

No utilizaremos `injectManifest` salvo que en el futuro necesitemos un control personalizado que justifique escribir nuestro propio Service Worker.

### Política de actualización

Se utilizará una estrategia de actualización mediante aviso, no una actualización automática que recargue la aplicación durante una partida.

Si existe una nueva versión:

- Se detectará la actualización disponible.
- Se podrá informar al usuario.
- No se forzará una recarga durante una partida activa.
- Se permitirá aplicar la actualización desde el inicio o después de finalizar la partida.

Esto evita perder accidentalmente el estado en memoria debido a una actualización.

### Recursos almacenados

Se conservarán los recursos estáticos:

- HTML.
- JavaScript.
- CSS.
- Iconos.
- Manifiesto.
- Archivos necesarios para abrir la aplicación.

No se almacenarán las respuestas personales en la caché del Service Worker.

### Condición inicial

La primera carga y la instalación de los recursos offline necesitarán conexión, salvo que se utilice una instalación local previamente preparada.

El despliegue de producción utilizará HTTPS.

---

## 12. Almacenamiento y privacidad

Se utilizará exclusivamente memoria de ejecución para los datos de las partidas.

No se utilizarán:

- Backend.
- API externa.
- Base de datos.
- LocalStorage.
- SessionStorage.
- IndexedDB.
- Sincronización en la nube.

Las respuestas existirán mientras la aplicación mantenga el estado de la partida en memoria.

Al recargar la página o cerrar la aplicación, la partida no podrá recuperarse.

El navegador y el sistema operativo gestionan la memoria del proceso. Por tanto, la arquitectura garantiza ausencia de persistencia intencional de respuestas, no un borrado físico verificable de cada dato en el instante de salir de la aplicación.

No será necesario cifrar las respuestas porque no se guardarán de forma persistente.

La caché PWA almacenará recursos de ejecución, no los datos de los participantes.

---

## 13. Seguridad

Se aplicarán estas medidas:

- No incorporar claves privadas ni secretos en el frontend.
- No interpretar como HTML los nombres y demás entradas.
- Validar los identificadores de las opciones.
- Rechazar estados y transiciones no válidos.
- Evitar dependencias innecesarias.
- Mantener el archivo de bloqueo de dependencias.
- Ejecutar auditorías de dependencias.
- Evitar recursos externos y scripts de terceros.
- Utilizar HTTPS en producción.
- Evaluar una política CSP compatible con los recursos de la aplicación y las restricciones del alojamiento.

No se utilizarán técnicas de ofuscación o cifrado del código como supuestas medidas de protección.

El código frontend será inspeccionable.

---

## 14. Herramientas y dependencias

### Desarrollo y construcción

| Dependencia | Responsabilidad |
|---|---|
| TypeScript | Tipado estático |
| Vite | Servidor de desarrollo y compilación |
| Tailwind CSS | Estilos |
| @tailwindcss/vite | Integración de Tailwind con Vite |
| vite-plugin-pwa | Generación de PWA y Service Worker |

### Calidad y pruebas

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

## 15. Comandos de proyecto previstos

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

El comando de construcción deberá incorporar la comprobación de tipos y las validaciones establecidas antes de generar la versión final.

Las pruebas E2E se ejecutarán sobre una versión de producción cuando corresponda, especialmente para validar el Service Worker y el comportamiento offline.

---

## 16. Criterios de calidad arquitectónica

Consideraremos que la arquitectura se ha respetado cuando:

1. El dominio no dependa de la interfaz gráfica.
2. No existan reglas de puntuación dentro de componentes visuales.
3. Todas las transiciones estén validadas.
4. El estado de la partida tenga una única fuente de verdad.
5. Las puntuaciones sean resultados derivados.
6. No existan datos de respuestas almacenados persistentemente.
7. La aplicación pueda funcionar sin servicios externos.
8. Se pueda modificar el diseño sin alterar las reglas.
9. El banco de preguntas pueda modificarse sin rehacer el controlador.
10. Las principales funcionalidades dispongan de pruebas automatizadas.

---

## 17. Decisión final

Se aprueba como arquitectura de referencia una aplicación web frontend modular, desarrollada con TypeScript, Vite y Tailwind CSS, con PWA y funcionamiento offline.

No se incorporará backend, base de datos ni inteligencia artificial en el producto final del MVP.

La arquitectura prioriza simplicidad, separación de responsabilidades, facilidad de pruebas y mantenimiento.

**Estado:** pendiente de validación antes de iniciar la implementación.
