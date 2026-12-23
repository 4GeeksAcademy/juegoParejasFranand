# Couple Quiz

**Proyecto:** JuegoParejasFranand

Juego de preguntas para parejas en el que cada participante responde sobre sí mismo y después intenta adivinar las respuestas de la otra persona.

La aplicación está diseñada para utilizarse en un único dispositivo móvil, sin necesidad de crear cuentas ni disponer de conexión a Internet durante el uso habitual, una vez que los recursos de la PWA estén almacenados en caché.

## 1. Objetivo del proyecto

Desarrollar una aplicación web progresiva (PWA) sencilla, accesible y adaptable a dispositivos móviles que permita a dos participantes comprobar cuánto conocen las preferencias y respuestas del otro.

El proyecto prioriza:

- Una experiencia de uso sencilla e intuitiva.
- La privacidad de las respuestas personales.
- El funcionamiento offline después de la carga inicial.
- Una arquitectura modular y fácil de mantener.
- La posibilidad de verificar el comportamiento mediante pruebas automatizadas.

## 2. Funcionamiento del juego

Una partida consta de cuatro fases:

1. **Respuestas de A:** el primer participante responde a las 20 preguntas.
2. **Adivinanzas de B:** el segundo participante intenta adivinar las respuestas de A.
3. **Respuestas de B:** el segundo participante responde a las mismas 20 preguntas.
4. **Adivinanzas de A:** el primer participante intenta adivinar las respuestas de B.

Al finalizar se muestran las puntuaciones de ambos participantes y el resultado de la partida.

### Reglas principales

- Cada pregunta tiene cuatro opciones.
- El banco contiene 20 preguntas distribuidas en cinco categorías.
- Las preguntas y sus opciones siguen un orden fijo.
- Los nombres de los participantes son opcionales.
- Las respuestas personales deben confirmarse antes de avanzar.
- Las adivinanzas se evalúan inmediatamente al seleccionar una opción.
- El feedback de una adivinanza permanece visible hasta pulsar «Siguiente».
- Cada acierto suma un punto. La puntuación máxima es de 20 puntos por participante.

## 3. Alcance del MVP

El producto se desarrolla con un alcance inicial deliberadamente limitado.

No se incluyen:

- Backend, API remota ni base de datos.
- Registro de usuarios ni autenticación.
- Historial de partidas o estadísticas persistentes.
- Sincronización entre dispositivos.
- Aleatorización de preguntas.
- Funcionalidades que requieran servicios externos.

Las respuestas y el estado de la partida se mantienen en memoria volátil. Al recargar o cerrar la aplicación, la partida se pierde.

## 4. Tecnologías previstas

| Tecnología | Responsabilidad |
|---|---|
| TypeScript | Lógica y tipado de la aplicación |
| Vite | Herramienta de desarrollo y compilación |
| Tailwind CSS 4 | Estilos e interfaz |
| vite-plugin-pwa | Integración de capacidades PWA |
| Workbox / generateSW | Generación del Service Worker |
| Vitest | Pruebas unitarias y de integración |
| Playwright | Pruebas de interfaz y E2E |
| ESLint | Análisis estático y calidad del código |

La aplicación utilizará TypeScript nativo y la API DOM. No se utilizará React ni otro framework de componentes.

## 5. Arquitectura y documentación

La documentación técnica y funcional se encuentra en `docs/`.

| Documento | Contenido |
|---|---|
| [requirements.md](docs/requirements.md) | Requisitos funcionales, no funcionales y criterios del MVP |
| [architecture.md](docs/architecture.md) | Arquitectura, modelo de datos, módulos y transiciones |
| [test-plan.md](docs/test-plan.md) | Catálogo de pruebas planificadas |
| [traceability-matrix.md](docs/traceability-matrix.md) | Relación entre requisitos, criterios y pruebas |
| [question-bank.md](docs/question-bank.md) | Banco de preguntas del juego |
| [discovery-approval.md](docs/discovery-approval.md) | Registro de auditoría documental y aprobación |
| [ADR-001-no-backend.md](docs/decisions/ADR-001-no-backend.md) | Decisión de no incorporar backend |
| [ADR-002-volatile-memory.md](docs/decisions/ADR-002-volatile-memory.md) | Decisión sobre almacenamiento temporal |
| [ADR-003-pwa-strategy.md](docs/decisions/ADR-003-pwa-strategy.md) | Estrategia PWA y funcionamiento offline |
| [BOLT.md](BOLT.md) | Instrucciones operativas y orden de implementación para agentes de desarrollo |

En la raíz del repositorio también se encuentra `AGENTS.md`, con instrucciones y criterios de trabajo para los agentes de desarrollo.

## 6. Estructura actual del repositorio

juegoParejasFranand/
├── .gitignore
├── AGENTS.md
├── BOLT.md
├── README.md
└── docs/
    ├── architecture.md
    ├── discovery-approval.md
    ├── question-bank.md
    ├── requirements.md
    ├── test-plan.md
    ├── traceability-matrix.md
    └── decisions/
        ├── ADR-001-no-backend.md
        ├── ADR-002-volatile-memory.md
        └── ADR-003-pwa-strategy.md

Esta estructura corresponde a la fase actual de definición documental. Se ampliará durante la implementación para incorporar el código fuente, las pruebas y la configuración del proyecto.

## 7. Estado del proyecto

**Fase actual:** Discovery aprobado; implementación autorizada.

La documentación incluye:

- 60 criterios de aceptación.
- 18 casos negativos.
- Tres decisiones arquitectónicas aceptadas.
- Un banco de 20 preguntas aprobado editorialmente.
- 117 pruebas planificadas.

Las pruebas todavía no se han implementado ni ejecutado. Tampoco se ha inicializado el entorno de desarrollo con sus dependencias.

Las instrucciones de instalación, configuración y ejecución se incorporarán cuando se inicialice el proyecto y estén definidos sus comandos reales.

---

## 8. Publicación en App Store y Google Play

La aplicación es una **PWA (Progressive Web App)** y ya funciona offline. Para publicarla en las tiendas oficiales, necesitas envolverla en un "wrapper" nativo. Hay dos opciones principales:

### 🚀 Opción recomendada: Capacitor (apps nativas)

[Capacitor](https://capacitorjs.com/) es la herramienta oficial del equipo Ionic. Convierte la PWA en una aplicación Android/iOS nativa con un puente WebView.

**Requisitos previos:**

| Para Google Play | Para App Store |
|---|---|
| Android Studio (gratuito, Windows/macOS) | Xcode (solo macOS) |
| Cuenta de desarrollador Google (25$ única) | Cuenta de desarrollador Apple (99$/año) |

**Pasos:**

```bash
# 1. Instalar Capacitor
npm install @capacitor/core @capacitor/cli

# 2. Inicializar (cambia el bundleId por tu dominio real)
npx cap init "Couple Quiz" "com.tudominio.couplequiz"

# 3. Añadir plataformas
npx cap add android
npx cap add ios  # solo en macOS

# 4. Compilar la web y copiar a las plataformas nativas
npm run build
npx cap copy

# 5. Abrir el IDE nativo
npx cap open android   # Android Studio
npx cap open ios       # Xcode (macOS)
```

Desde Android Studio / Xcode, solo compilas la app en modo release y la subes a la tienda correspondiente.

> 💡 **Alternativa gratuita para iOS sin Mac:** Puedes usar servicios en la nube como [MacinCloud](https://www.macincloud.com/) o [Codemagic](https://codemagic.io/) para compilar la app iOS de forma remota.

### ⚡ Opción rápida: PWABuilder

[PWABuilder](https://www.pwabuilder.com/) genera los wrappers nativos sin instalar nada en tu máquina:

1. Ejecuta `npm run build` para generar la carpeta `dist/`
2. Sube la app a un servidor (p.ej., Netlify, Vercel, GitHub Pages)
3. Ve a [pwabuilder.com](https://www.pwabuilder.com/) e introduce la URL
4. Descarga los paquetes Android (APK/AAB) e iOS listos para firmar

**Ventaja:** No necesitas Android Studio ni Xcode para generar los paquetes.

**Desventaja:** Los paquetes iOS requieren una cuenta de desarrollador Apple para firmarlos.

### 📱 Consejos adicionales

- **Splash screen:** Capacitor permite configurar una pantalla de carga nativa con `@capacitor/splash-screen`
- **Iconos:** Asegúrate de tener iconos en todas las resoluciones (la PWA ya tiene 192×192 y 512×512)
- **Política de privacidad:** Tanto Google como Apple exigen un enlace a una política de privacidad en el formulario de publicación

---

Proyecto personal de desarrollo de una PWA con TypeScript.