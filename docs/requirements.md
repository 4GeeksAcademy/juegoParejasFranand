
# Requirements.md

**Proyecto:** JuegoParejasFranand  
**Nombre provisional del producto:** Couple Quiz  
**Versión:** 0.2  
**Fecha:** 22/12/2026  
**Estado:** Borrador para validación  
**Tipo de documento:** Especificación funcional y requisitos del producto.

---

# 1. Introducción

## 1.1. Propósito

Este documento define los requisitos funcionales, no funcionales y criterios de aceptación de una aplicación web interactiva cuyo objetivo es que dos personas puedan descubrir cuánto conocen las preferencias y elecciones de su pareja mediante un juego de preguntas.

El documento constituye la referencia funcional para:

- Diseñar la arquitectura técnica.
- Implementar las funcionalidades.
- Elaborar el plan de pruebas.
- Validar el funcionamiento del producto.
- Controlar futuras modificaciones.

Los requisitos aquí definidos deberán respetarse durante el desarrollo, salvo que se apruebe expresamente una modificación.

## 1.2. Descripción general

La aplicación permitirá que dos participantes respondan una batería de 8 preguntas sobre sus propias preferencias y, posteriormente, intenten adivinar las respuestas que ha seleccionado la otra persona.

El juego se desarrollará íntegramente en un único dispositivo móvil, que los participantes se irán intercambiando durante las distintas fases.

El sistema comparará automáticamente las respuestas, proporcionará información inmediata sobre los aciertos y errores y calculará la puntuación final de cada participante.

La aplicación deberá funcionar sin conexión a internet una vez descargados e instalados correctamente sus recursos.

## 1.3. Objetivo del producto

Construir una aplicación:

- Sencilla de utilizar.
- Visualmente agradable y moderna.
- Adaptada principalmente a dispositivos móviles.
- Rápida y ligera.
- Fácil de mantener y ampliar.
- Independiente de servicios externos durante la partida.
- Basada en reglas deterministas y verificables.
- Desarrollada siguiendo buenas prácticas de programación.

---

# 2. Alcance del producto

## 2.1. Funcionalidades incluidas en el MVP

La primera versión incluirá:

1. Pantalla de inicio.
2. Identificación opcional de ambos participantes mediante nombres.
3. Batería fija de 8 preguntas.
4. Cuatro opciones de respuesta por pregunta.
5. Registro de respuestas individuales.
6. Dos rondas de adivinanzas.
7. Evaluación automática de las respuestas.
8. Indicadores visuales de acierto y error.
9. Cálculo de puntuaciones individuales.
10. Pantallas de transición para intercambiar el dispositivo.
11. Pantalla final comparativa.
12. Reinicio de partida.
13. Diseño responsivo.
14. Funcionamiento offline después de la preparación inicial de la PWA.

## 2.2. Funcionalidades excluidas del MVP

No formarán parte de la primera versión:

- Registro de usuarios.
- Autenticación.
- Juego desde diferentes dispositivos.
- Multijugador online.
- Backend.
- APIs externas.
- Bases de datos.
- Historial de partidas.
- Sincronización en la nube.
- Creación o modificación de preguntas por los participantes.
- Generación de preguntas mediante inteligencia artificial.
- Cronómetros.
- Clasificaciones globales.
- Chat.
- Sistema de logros.
- Estadísticas históricas.

La exclusión de estas funcionalidades responde al objetivo de mantener un producto sencillo, funcional y mantenible.

Podrán considerarse en futuras versiones mediante una revisión de requisitos y arquitectura.

---

# 3. Usuarios y participantes

## 3.1. Número de participantes

El juego estará diseñado exclusivamente para dos participantes en su primera versión.

Se identificarán internamente mediante:

- Participante A.
- Participante B.

Los identificadores serán independientes de los nombres que introduzcan los usuarios.

## 3.2. Identificación

Los nombres serán opcionales.

Reglas:

- Ambos participantes podrán introducir un nombre o apodo.
- Los nombres no serán obligatorios.
- Si no se introduce ningún nombre, se utilizarán los valores predeterminados «Persona A» y «Persona B».
- Se eliminarán los espacios sobrantes al principio y al final.
- La longitud máxima será de 24 caracteres.
- Los nombres se utilizarán exclusivamente para identificar visualmente a los participantes.

No será necesario que los nombres sean únicos.

## 3.3. Dispositivo compartido

Los participantes utilizarán el mismo dispositivo móvil.

La aplicación deberá mostrar pantallas de transición que indiquen claramente cuándo corresponde entregar el dispositivo al otro participante.

No existirá autenticación ni separación de perfiles de seguridad. Las pantallas de transición servirán para facilitar el desarrollo ordenado del juego.

---

# 4. Banco de preguntas

## 4.1. Número de preguntas

Cada partida tendrá exactamente 8 preguntas.

Ambos participantes responderán las mismas 8 preguntas.

## 4.2. Opciones de respuesta

Cada pregunta contendrá exactamente cuatro opciones.

El participante deberá seleccionar una de ellas.

No existirán respuestas múltiples.

## 4.3. Estructura de las preguntas

Cada pregunta contendrá:

- Identificador único.
- Enunciado.
- Cuatro opciones de respuesta.

Cada opción contendrá:

- Identificador único en todo el banco de preguntas. No podrán existir dos opciones con el mismo identificador, aunque pertenezcan a preguntas diferentes.
- Texto descriptivo.

Los identificadores permitirán comparar las elecciones sin depender del contenido textual.

## 4.4. Validación del banco

El banco deberá cumplir las siguientes condiciones:

- Contener exactamente 8 preguntas.
- No contener identificadores de preguntas duplicados.
- Contener exactamente cuatro opciones por pregunta.
- No contener identificadores de opciones duplicados en todo el banco de preguntas.
- No contener enunciados vacíos.
- No contener opciones vacías.
- No contener textos de opciones duplicados dentro de una misma pregunta.

## 4.5. Naturaleza de las respuestas

No existirán respuestas universalmente correctas o incorrectas.

La respuesta considerada correcta será siempre la que haya seleccionado previamente el participante al que se intenta adivinar.

El banco de preguntas no contendrá una respuesta correcta predeterminada.

## 4.6. Contenido de las preguntas

Las preguntas deberán:

- Tener enunciados claros.
- Evitar interpretaciones ambiguas.
- Permitir una única selección.
- Ofrecer cuatro alternativas diferenciadas.
- Estar redactadas en español.
- Ser apropiadas para un juego de pareja.

Se propone organizar las preguntas en distintas categorías:

- Gustos y preferencias.
- Viajes y experiencias.
- Alimentación y ocio.
- Personalidad y hábitos.
- Relaciones y vida en pareja.

La distribución definitiva de las dimensiones y la redacción de las 8 preguntas se establecerán en una fase específica de diseño del contenido.

---

# 5. Flujo completo de la partida

El desarrollo del juego seguirá obligatoriamente este orden:

## 5.1. Fase inicial

La aplicación mostrará una pantalla de bienvenida.

Los participantes podrán introducir sus nombres o apodos.

Al iniciar la partida:

- Se crearán los datos de una nueva partida.
- Se inicializarán las respuestas de ambos participantes.
- Se inicializarán las adivinanzas.
- Se establecerá el primer participante activo.
- Se mostrará la primera pregunta de A.

## 5.2. Fase 1: participante A responde

A contestará las 8 preguntas sobre sus propias preferencias.

El programa registrará las respuestas en memoria.

Durante esta fase:

- Se mostrará una pregunta cada vez.
- Se mostrarán sus cuatro opciones.
- Se permitirá seleccionar una opción.
- Se permitirá cambiar la selección antes de confirmarla.
- No se podrá avanzar sin seleccionar una opción.
- Una vez confirmada, la respuesta quedará bloqueada.
- No se permitirá retroceder a preguntas anteriores.

Al confirmar la respuesta número 8, finalizará la fase.

## 5.3. Fase 2: transición hacia B

La aplicación mostrará una pantalla que solicitará entregar el dispositivo a B.

No se mostrarán en esta pantalla las respuestas personales almacenadas de A ni una puntuación agregada.

B deberá iniciar expresamente su fase mediante una acción en pantalla.

## 5.4. Fase 3: participante B adivina las respuestas de A

B intentará reproducir las respuestas que A ha seleccionado previamente.

Se mostrarán las mismas 8 preguntas y las mismas cuatro opciones, manteniendo el orden original.

Por cada pregunta:

1. B seleccionará una opción.
2. El sistema comparará su elección con la respuesta almacenada de A.
3. El sistema determinará si existe coincidencia.
4. El sistema mostrará inmediatamente el resultado.
5. Se bloquearán las opciones.
6. B podrá continuar a la siguiente pregunta.

En caso de acierto:

- La opción seleccionada aparecerá en verde.
- Se mostrará un indicador de respuesta correcta.
- Se contabilizará un punto.

En caso de fallo:

- La opción seleccionada aparecerá en rojo.
- La opción que realmente seleccionó A aparecerá en verde.
- Se contabilizará cero puntos.

La evaluación será inmediata e irreversible.

Al finalizar las 8 adivinanzas, terminará esta fase.

## 5.5. Fase 4: participante B responde

B responderá las mismas 8 preguntas sobre sus propias preferencias.

El comportamiento será idéntico al de la primera fase de respuestas personales.

Las respuestas quedarán almacenadas temporalmente en memoria.

Al terminar las 8 preguntas, se mostrará una pantalla de transición.

## 5.6. Fase 5: transición hacia A

La aplicación indicará que corresponde entregar el dispositivo a A.

No se mostrarán las respuestas personales de B ni se presentará una puntuación agregada.

A iniciará expresamente la siguiente fase.

## 5.7. Fase 6: participante A adivina las respuestas de B

A intentará reproducir las respuestas que B haya seleccionado previamente.

El comportamiento será idéntico al de la fase de adivinanzas de B.

- 8 preguntas.
- Cuatro opciones.
- Evaluación inmediata.
- Una puntuación por cada acierto.
- Bloqueo de la respuesta después de evaluarla.

Al completar las 8 preguntas, finalizará la partida.

## 5.8. Fase 7: resultados

Se mostrará una pantalla final con:

- Nombre de A.
- Puntuación de A.
- Porcentaje de aciertos de A.
- Nombre de B.
- Puntuación de B.
- Porcentaje de aciertos de B.
- Identificación del ganador o empate.
- Opción para iniciar una nueva partida.

### 5.8.1. Detalle por pregunta

Para cada participante, se mostrará el detalle individual de cada una de las 8 preguntas, indicando:

- El texto completo de la pregunta.
- Si acertó (✓) o falló (✗) la adivinanza.
- La opción que seleccionó como adivinanza.
- La opción correcta que había seleccionado el otro participante (en caso de fallo).

Cada acierto se mostrará con una tarjeta de borde verde. Cada fallo se mostrará con una tarjeta de borde rojo.

El detalle por pregunta se mostrará únicamente al finalizar la partida, como parte de la pantalla de resultados.

La aplicación no deberá presentar una puntuación final antes de completar las dos rondas de adivinanzas.

---

# 6. Reglas de interacción

## 6.1. Tarjetas de preguntas

Las preguntas se representarán mediante tarjetas.

Cada tarjeta incluirá:

- Número de pregunta.
- Enunciado.
- Cuatro botones de respuesta.
- Indicador de progreso.

La tarjeta ocupará la mayor parte del espacio vertical disponible en el dispositivo móvil, manteniendo márgenes adecuados y evitando desbordamientos.

## 6.2. Modo de respuesta personal

Cuando un participante responda sobre sí mismo:

- Podrá seleccionar una opción.
- Podrá modificarla antes de confirmarla.
- Deberá confirmarla para avanzar.
- No recibirá feedback sobre si la respuesta es acertada o incorrecta.

El objetivo es registrar sus preferencias sin que el sistema las evalúe.

## 6.3. Modo de adivinanza

Cuando un participante adivine las respuestas de su pareja:

- La selección activará la evaluación inmediata.
- Se mostrará la respuesta correcta.
- Se indicará si ha acertado o fallado.
- Se bloquearán las opciones.
- Se habilitará el avance.

No existirá confirmación previa de las adivinanzas.

## 6.4. Navegación

Las preguntas seguirán un orden fijo.

No estará permitido:

- Saltarse preguntas.
- Retroceder a preguntas anteriores.
- Modificar respuestas personales confirmadas.
- Modificar adivinanzas ya evaluadas.
- Avanzar sin completar la interacción correspondiente.

## 6.5. Progreso

Se mostrará el progreso de cada fase mediante un indicador visual.

Ejemplo:

Pregunta 7 de 8.

El indicador deberá actualizarse correctamente después de cada pregunta.

## 6.6. Acciones repetidas

Las pulsaciones repetidas no podrán producir:

- Respuestas duplicadas.
- Puntos duplicados.
- Saltos de preguntas.
- Transiciones incorrectas.
- Registros inconsistentes.


## 6.7. Comportamiento temporal de las respuestas

### Respuestas personales

Durante las fases de respuesta personal, la opción seleccionada será provisional hasta que el participante pulse el botón de confirmación.

El participante podrá cambiar su selección mientras no haya confirmado la respuesta.

Al confirmar:

1. La selección se registrará como respuesta definitiva.
2. La selección provisional se eliminará.
3. El índice de pregunta avanzará.
4. Se mostrará la siguiente pregunta o la pantalla de transición correspondiente.

### Adivinanzas

Durante las fases de adivinanza, la respuesta se registrará inmediatamente después de seleccionar una opción.

La evaluación se mostrará en la pantalla actual y permanecerá visible hasta que el participante pulse el botón «Siguiente».

Durante ese intervalo:

- Las opciones permanecerán bloqueadas.
- La respuesta correcta seguirá identificada.
- La respuesta incorrecta seleccionada seguirá identificada.
- No se permitirá registrar otra adivinanza.
- No se incrementará el índice de pregunta.

Al pulsar «Siguiente», se incrementará el índice o se realizará la transición correspondiente si se ha completado la última pregunta.

## 6.8. Validación de nombres

Los nombres se normalizarán eliminando los espacios sobrantes al principio y al final.

Si después de normalizar el nombre está vacío, se utilizará el identificador predeterminado del participante.

Si el nombre supera los 24 caracteres, no se permitirá iniciar la partida hasta corregirlo.

No se truncarán silenciosamente los nombres introducidos.

## 6.9. Validación inicial del banco de preguntas

El banco de preguntas deberá superar todas las validaciones antes de permitir iniciar una partida.

Si la validación falla:

- La partida no podrá comenzar.
- No se crearán respuestas ni adivinanzas.
- Se mostrará un mensaje de error controlado.
- No se expondrán detalles técnicos innecesarios al usuario.

El error deberá poder identificarse mediante los registros de desarrollo o las pruebas automatizadas.

## 6.10. Fijación del orden de preguntas

Las preguntas y sus opciones mantendrán un orden fijo durante todas las fases de una partida.

No se utilizará aleatorización en el MVP.

Ambos participantes deberán responder exactamente al mismo banco, con los mismos identificadores y el mismo orden.


# 7. Sistema de puntuación

## 7.1. Reglas

Cada acierto sumará un punto.

Cada fallo sumará cero puntos.

No existirán puntos negativos.

Cada participante podrá obtener entre 0 y 8 puntos.

## 7.2. Correspondencia de puntuaciones

La puntuación de A dependerá exclusivamente de sus aciertos al adivinar las respuestas de B.

La puntuación de B dependerá exclusivamente de sus aciertos al adivinar las respuestas de A.

Por tanto:

- A obtiene puntos comparando sus adivinanzas con las respuestas personales de B.
- B obtiene puntos comparando sus adivinanzas con las respuestas personales de A.

## 7.3. Cálculo

La puntuación se calculará como el número de coincidencias entre las respuestas y las adivinanzas correspondientes.

El porcentaje de acierto será:

Porcentaje = (Aciertos / 8) × 100

## 7.4. Resultado final

Se considerará ganador al participante que obtenga más puntos.

Si ambos consiguen la misma puntuación, se declarará empate.

El resultado representará exclusivamente cuánto han coincidido sus predicciones con las respuestas de esta batería de preguntas. No se interpretará como una medida objetiva de la calidad de la relación.

---

# 8. Gestión de la partida y datos

## 8.1. Almacenamiento

Todos los datos de la partida se mantendrán exclusivamente en memoria durante la ejecución de la aplicación.

No se utilizarán sistemas de almacenamiento persistente para las respuestas.

Quedan excluidos:

- LocalStorage.
- SessionStorage.
- IndexedDB.
- Cookies para almacenar respuestas.
- Bases de datos.
- Servicios remotos.
- Sincronización en la nube.

## 8.2. Pérdida de partida

Si se cierra, recarga o interrumpe completamente la aplicación, la partida en curso se perderá.

Al volver a abrirla, se mostrará la pantalla inicial.

No existirá recuperación de partidas.

## 8.3. Nueva partida

Después de finalizar una partida, los participantes podrán iniciar otra.

La nueva partida:

- Comenzará desde el inicio.
- Tendrá un estado vacío.
- No conservará respuestas anteriores.
- No conservará adivinanzas anteriores.
- No conservará puntuaciones anteriores.

## 8.4. Ausencia de historial

La aplicación no conservará resultados de partidas anteriores.

No se ofrecerán estadísticas históricas en el MVP.

## 8.5. Pérdida de partida y memoria

La aplicación no proporcionará mecanismos para guardar o recuperar partidas.

Cuando el documento se recargue o el contexto de ejecución de la aplicación se destruya, la partida no podrá recuperarse mediante el programa.

La aplicación no garantiza el borrado físico inmediato de todos los datos de memoria gestionados por el navegador o el sistema operativo.

# 9. Requisitos de funcionamiento offline

## 9.1. Independencia de conexión

Una vez que los recursos de la aplicación hayan sido descargados y almacenados correctamente, deberá ser posible completar una partida sin conexión a internet.

## 9.2. Instalación

La aplicación deberá poder instalarse como PWA en dispositivos y navegadores compatibles.

La primera carga y la preparación inicial de los recursos podrán necesitar conexión a internet.

El funcionamiento posterior no dependerá de un servidor externo.

## 9.3. Recursos offline

Deberán estar disponibles sin conexión los recursos necesarios:

- Estructura HTML.
- Archivos JavaScript.
- Hojas de estilo.
- Fuentes locales o del sistema.
- Iconos.
- Recursos gráficos utilizados.
- Manifiesto de la aplicación.

## 9.4. Actualizaciones

La aplicación deberá gestionar las actualizaciones de sus recursos de forma controlada.

No se provocará una recarga forzada durante una partida activa por la disponibilidad de una nueva versión.

La actualización podrá aplicarse desde la pantalla inicial o después de finalizar la partida.

## 9.5. Comunicaciones externas

La ejecución de las funcionalidades del juego no dependerá de servicios externos.

No se enviarán las respuestas de los participantes a servidores remotos.

Podrán existir comprobaciones técnicas de actualización de la PWA fuera de la lógica de la partida, siempre que no sean necesarias para continuar jugando.

---

# 10. Requisitos de interfaz y experiencia de usuario

## 10.1. Diseño general

La interfaz deberá ser:

- Moderna.
- Amigable.
- Sencilla.
- Clara.
- Coherente.
- Intuitiva.
- Adaptable a diferentes tamaños de pantalla.

## 10.2. Diseño responsivo

Se aplicará una estrategia mobile-first.

La aplicación deberá adaptarse a:

- Móviles pequeños.
- Móviles grandes.
- Tablets.
- Ordenadores.

No deberán aparecer desplazamientos horizontales innecesarios.

## 10.3. Botones

Las opciones de respuesta se presentarán mediante botones visualmente diferenciados.

Deberán:

- Tener un tamaño cómodo para pulsar.
- Indicar visualmente la selección.
- Mostrar estados de interacción.
- Tener contraste suficiente.
- Evitar pulsaciones accidentales en opciones contiguas.

## 10.4. Feedback visual

Los resultados utilizarán:

- Verde para respuestas correctas.
- Rojo para respuestas incorrectas.
- Iconos complementarios.
- Textos descriptivos.

Los colores no serán el único mecanismo para distinguir los resultados.

## 10.5. Accesibilidad

Se procurará:

- Utilizar HTML semántico.
- Permitir la navegación mediante teclado.
- Mantener indicadores de foco visibles.
- Utilizar textos legibles.
- Garantizar contraste adecuado.
- Asociar correctamente los controles con sus etiquetas.
- Proporcionar información comprensible mediante tecnologías de asistencia cuando corresponda.

## 10.6. Animaciones

Podrán utilizarse animaciones discretas para mejorar la experiencia.

No deberán retrasar innecesariamente las interacciones ni dificultar el uso de la aplicación.

Se respetará, cuando sea posible, la preferencia del sistema para reducir el movimiento.

---

# 11. Requisitos de seguridad y privacidad

## 11.1. Seguridad del frontend

La aplicación deberá:

- Evitar la ejecución de contenido HTML no confiable.
- Representar los nombres introducidos como texto.
- Validar las opciones seleccionadas.
- Rechazar acciones incompatibles con la fase actual.
- Evitar duplicidades en las operaciones.
- Minimizar las dependencias externas.
- Mantener actualizadas las dependencias utilizadas.
- Evitar incorporar secretos o credenciales en el código público.

## 11.2. Privacidad

Las respuestas personales no deberán transmitirse a terceros.

La aplicación no deberá recopilar información personal mediante servicios de analítica o seguimiento en el MVP.

Los únicos datos introducidos serán los nombres opcionales y las respuestas del juego, utilizados en memoria durante la partida.

## 11.3. Protección de archivos

No será necesario cifrar los archivos HTML, CSS o JavaScript.

El código frontend será público e inspeccionable.

Tampoco será necesario implementar cifrado de las respuestas porque no se guardarán de forma persistente.

El objetivo de seguridad será minimizar la superficie de ataque, proteger la lógica frente a acciones inválidas y evitar exposiciones innecesarias de datos.

---

# 12. Requisitos de mantenibilidad y calidad

El desarrollo deberá respetar los siguientes principios:

- Separación de responsabilidades.
- Código legible.
- Tipado estático estricto.
- Funciones pequeñas y con responsabilidades claras.
- Evitar duplicidad de código.
- Validación de datos.
- Nombres descriptivos.
- Componentes visuales reutilizables.
- Separación entre lógica y presentación.
- Dependencias justificadas.
- Documentación técnica.
- Control de versiones mediante Git.

La aplicación deberá permitir cambiar el banco de preguntas sin modificar las reglas generales del juego.

También deberá permitir modificar la interfaz sin tener que modificar el funcionamiento del dominio.

---

# 13. Requisitos tecnológicos

Las tecnologías previstas son:

| Tecnología | Responsabilidad |
|---|---|
| HTML5 | Estructura de la aplicación |
| TypeScript | Lógica y tipado |
| Tailwind CSS 4 | Diseño y estilos |
| Vite | Desarrollo y construcción |
| vite-plugin-pwa | Generación de la PWA |
| Service Worker | Disponibilidad offline |
| Vitest | Pruebas unitarias |
| Playwright | Pruebas E2E |
| ESLint | Análisis estático |
| Git / GitHub | Control de versiones |

No se incorporará un framework frontend adicional ni un backend para el MVP.

---

# 14. Criterios de aceptación

Cada criterio tendrá un identificador permanente para permitir su vinculación con los casos de prueba.

## 14.1. Inicio e identificación

| ID | Criterio |
|---|---|
| AC-001 | Al abrir la aplicación aparece la pantalla inicial. |
| AC-002 | Se pueden introducir los nombres de ambos participantes. |
| AC-003 | Se puede iniciar la partida dejando los nombres vacíos. |
| AC-004 | Los nombres vacíos se sustituyen por Persona A y Persona B. |
| AC-005 | Los nombres se muestran correctamente durante la partida. |
| AC-006 | Los nombres con espacios sobrantes se normalizan. |
| AC-007 | Los nombres no pueden superar los 24 caracteres. |
| AC-008 | Al iniciar se crea una partida nueva y vacía. |

## 14.2. Preguntas y respuestas personales

| ID | Criterio |
|---|---|
| AC-009 | La partida contiene exactamente 8 preguntas. |
| AC-010 | Cada tarjeta muestra una pregunta y cuatro opciones. |
| AC-011 | Solo se muestra una pregunta a la vez. |
| AC-012 | El usuario puede seleccionar una opción. |
| AC-013 | Puede cambiar su selección antes de confirmarla. |
| AC-014 | No puede continuar sin seleccionar una opción. |
| AC-015 | Al continuar se registra la respuesta y se avanza. |
| AC-016 | No puede volver a modificar una respuesta confirmada. |
| AC-017 | El indicador de progreso refleja la pregunta actual. |

## 14.3. Adivinanzas y evaluación automática

| ID | Criterio |
|---|---|
| AC-018 | B puede comenzar a adivinar únicamente después de que A responda las 8 preguntas. |
| AC-019 | El sistema compara cada adivinanza con la respuesta almacenada de su pareja. |
| AC-020 | Una respuesta coincidente suma exactamente un punto. |
| AC-021 | Una respuesta incorrecta no suma puntos. |
| AC-022 | La respuesta correcta aparece en verde. |
| AC-023 | Una respuesta incorrecta seleccionada aparece en rojo. |
| AC-024 | Los estados incluyen indicadores textuales o iconos. |
| AC-025 | Las opciones quedan bloqueadas después de evaluar. |
| AC-026 | No se puede puntuar dos veces una misma pregunta. |
| AC-027 | No se puede avanzar sin adivinar la pregunta actual. |
| AC-028 | A puede comenzar a adivinar únicamente después de que B haya contestado las 8 preguntas. |

## 14.4. Transiciones

| ID | Criterio |
|---|---|
| AC-029 | Después de las respuestas de A aparece la transición hacia B. |
| AC-030 | La transición no muestra las respuestas personales de A. |
| AC-031 | Después de que B adivine a A, comienza la fase de respuestas de B. |
| AC-032 | Después de que B responda aparece la transición hacia A. |
| AC-033 | Después de que A adivine a B, la partida finaliza. |

## 14.5. Resultados

| ID | Criterio |
|---|---|
| AC-034 | Se muestra la puntuación de ambos participantes. |
| AC-035 | La puntuación de cada uno corresponde a sus adivinanzas acertadas. |
| AC-036 | Se muestran los porcentajes de acierto. |
| AC-037 | El ganador se determina mediante comparación de puntuaciones. |
| AC-038 | Cuando ambas puntuaciones coinciden se muestra un empate. |
| AC-039 | Se puede iniciar una nueva partida. |
| AC-040 | Una nueva partida no conserva respuestas ni puntuaciones anteriores. |

## 14.6. Offline, almacenamiento y seguridad

| ID | Criterio |
|---|---|
| AC-041 | Después de la preparación inicial de la PWA, la aplicación puede abrirse sin conexión. |
| AC-042 | Se puede completar una partida sin conexión. |
| AC-043 | La lógica del juego no depende de peticiones a servidores externos. |
| AC-044 | Las respuestas no se envían a ningún servicio remoto. |
| AC-045 | Las respuestas no se almacenan en LocalStorage ni SessionStorage. |
| AC-046 | Al recargar la página se pierde la partida en curso. |
| AC-047 | La aplicación no incorpora secretos ni claves privadas en el frontend. |
| AC-048 | Las entradas de usuario se representan sin interpretar HTML. |
| AC-049 | Las dependencias se someten a auditorías de vulnerabilidades. |
| AC-050 | La aplicación permite actualizar los recursos almacenados en caché de forma controlada. |

## 14.7. Responsividad y accesibilidad

| ID | Criterio |
|---|---|
| AC-051 | La interfaz funciona en móviles pequeños. |
| AC-052 | La interfaz funciona en móviles grandes. |
| AC-053 | La interfaz se adapta a tablets y ordenadores. |
| AC-054 | No aparecen desplazamientos horizontales innecesarios. |
| AC-055 | Los botones tienen un tamaño cómodo para pulsar. |
| AC-056 | Los textos largos no rompen el diseño. |
| AC-057 | Los estados de acierto y error no dependen exclusivamente del color. |
| AC-058 | Los controles principales pueden utilizarse mediante teclado. |
| AC-059 | El orden de las 8 preguntas y de sus cuatro opciones se mantiene idéntico durante las cuatro fases de preguntas y adivinanzas. |
| AC-060 | La aplicación no permite iniciar una partida si el banco de preguntas no supera todas las validaciones estructurales. |

---

# 15. Casos negativos y condiciones límite

Las siguientes situaciones deberán contemplarse durante la validación del producto.

| ID | Situación | Resultado esperado |
|---|---|---|
| NEG-01 | Banco con 19 preguntas | Se rechaza el banco. |
| NEG-02 | Banco con 21 preguntas | Se rechaza el banco. |
| NEG-03 | Pregunta con 3 opciones | La validación falla. |
| NEG-04 | Pregunta con 5 opciones | La validación falla. |
| NEG-05 | Pregunta sin identificador | La validación falla. |
| NEG-06 | Dos preguntas con el mismo identificador | La validación falla. |
| NEG-07 | Dos opciones con el mismo identificador | La validación falla. |
| NEG-08 | Texto de opción vacío | La validación falla. |
| NEG-09 | Intentar adivinar antes de tiempo | La transición se rechaza. |
| NEG-10 | Intentar finalizar con preguntas pendientes | La transición se rechaza. |
| NEG-11 | Enviar una opción inexistente | La acción se rechaza. |
| NEG-12 | Intentar sumar puntos varias veces | No se duplican puntos. |
| NEG-13 | Pulsar repetidamente el mismo botón | Solo se registra una respuesta. |
| NEG-14 | Intentar modificar una respuesta confirmada | La acción se rechaza. |
| NEG-15 | Recargar durante una partida | La aplicación vuelve al inicio. |
| NEG-16 | Desconectar internet durante la partida | La partida continúa funcionando. |
| NEG-17 | Nombre con contenido HTML o JavaScript | Se representa como texto sin ejecutarse. |
| NEG-18 | Pantalla extremadamente estrecha | La interfaz sigue siendo utilizable. |

Además, se probarán estados internos imposibles de alcanzar mediante la interfaz normal para verificar que el dominio rechaza las operaciones inválidas.

---

# 16. Condiciones de finalización del MVP

Se considerará que el MVP está terminado cuando se cumplan conjuntamente estas condiciones:

1. Las 8 preguntas funcionan correctamente.
2. Ambos participantes pueden completar todas las fases.
3. Las respuestas se almacenan correctamente en memoria.
4. Las adivinanzas se evalúan automáticamente.
5. Las puntuaciones son correctas.
6. Las transiciones respetan el orden establecido.
7. La pantalla final refleja los resultados reales.
8. El reinicio genera una partida limpia.
9. La aplicación funciona sin conexión después de la preparación inicial.
10. No se necesitan servicios externos para jugar.
11. Las pruebas unitarias e integración se superan.
12. Las pruebas E2E principales se superan.
13. Las pruebas de responsividad se superan.
14. Se han revisado los aspectos de seguridad.
15. La documentación técnica y funcional está actualizada.

No se considerará terminado un requisito únicamente porque la funcionalidad parezca funcionar durante una prueba manual aislada.

Deberá existir evidencia de validación adecuada para cada requisito.

---

# 17. Gestión de cambios

Cualquier modificación de los requisitos deberá:

1. Identificarse y documentarse.
2. Justificar su necesidad.
3. Analizar su impacto sobre otros requisitos.
4. Revisar la arquitectura cuando sea necesario.
5. Actualizar los criterios de aceptación afectados.
6. Actualizar el plan de pruebas.
7. Registrar la decisión correspondiente.

Los identificadores AC deberán mantenerse estables mientras el criterio siga existiendo.

Los requisitos y documentos deberán mantenerse versionados en Git.

---

# 18. Documentos relacionados

Este documento está vinculado a:

- `architecture.md`: arquitectura y organización técnica.
- `test-plan.md`: estrategia y casos detallados de validación.
- `decisions/ADR-001-no-backend.md`: decisión de no incorporar backend.
- `decisions/ADR-002-volatile-memory.md`: decisión de utilizar memoria volátil.
- `decisions/ADR-003-pwa-strategy.md`: decisión sobre funcionamiento offline y PWA.
- `AGENTS.md`: instrucciones para los agentes de programación.

---

# 19. Estado del documento

**Versión:** 0.2  
**Estado:** Borrador para revisión y aprobación.

Este documento establece la referencia funcional del MVP de Couple Quiz.

La implementación no deberá comenzar hasta que los requisitos, la arquitectura y el plan de pruebas hayan sido revisados y sean coherentes entre sí.
