
# ADR-002: Almacenamiento temporal de la partida en memoria

**Proyecto:** JuegoParejasFranand  
**Fecha:** 22/12/2026  
**Estado:** Aceptado  
**Tipo:** Decisión de gestión de datos y privacidad.

## 1. Contexto

La aplicación necesita almacenar temporalmente diferentes datos durante una partida:

- Identificación de participantes.
- Respuestas personales de A.
- Respuestas personales de B.
- Adivinanzas de A.
- Adivinanzas de B.
- Fase actual.
- Índice de pregunta.
- Selección provisional, cuando corresponda.

Estos datos son necesarios para que el juego funcione, pero no existe una necesidad funcional de conservarlos después de terminar o abandonar la partida.

La aplicación se utilizará en un único dispositivo compartido.

## 2. Problema

Debemos decidir dónde y durante cuánto tiempo conservar los datos de una partida.

Las alternativas incluyen:

- Memoria volátil de JavaScript.
- LocalStorage.
- SessionStorage.
- IndexedDB.
- Base de datos remota.

Necesitamos equilibrar sencillez, privacidad y fiabilidad.

## 3. Decisión

Se decide utilizar exclusivamente memoria volátil de ejecución para almacenar los datos de la partida.

El estado permanecerá en memoria mientras se mantenga la ejecución de la aplicación.

No se implementará ningún mecanismo de persistencia o recuperación de partidas.

Quedan excluidos del MVP:

- LocalStorage.
- SessionStorage.
- IndexedDB.
- Cookies para almacenamiento de respuestas.
- Bases de datos.
- Servicios remotos.
- Sincronización en la nube.

## 4. Alternativas consideradas

### Alternativa A: Memoria de ejecución de JavaScript

Los datos se mantienen en el estado de la aplicación.

Ventajas:

- Sencillez.
- No requiere configuración adicional.
- No genera persistencia intencional.
- Facilita el cumplimiento del objetivo de privacidad.
- No depende de almacenamiento externo.
- No requiere cifrado de datos persistentes.

Inconvenientes:

- Una recarga destruye el estado de la partida.
- No existe recuperación ante cierres accidentales.
- No permite continuar una partida después de abandonar la aplicación.

### Alternativa B: LocalStorage

Almacenaría información en el navegador.

Ventajas:

- Persistencia sencilla.
- Facilidad de implementación.
- Permitiría recuperar una partida después de cerrar y abrir el navegador.

Inconvenientes:

- Conserva información después de terminar.
- Exige gestionar borrados y caducidad.
- Introduce datos persistentes innecesarios.
- Aumenta la exposición de respuestas personales.

### Alternativa C: SessionStorage

Permitiría conservar información durante una sesión de navegación.

Ventajas:

- Es más limitado temporalmente que LocalStorage.
- Puede facilitar la recuperación tras algunas recargas.

Inconvenientes:

- Sigue utilizando almacenamiento persistente del navegador.
- No garantiza que toda la información desaparezca inmediatamente.
- No es necesario para los requisitos actuales.

### Alternativa D: IndexedDB

Permitiría almacenar estructuras de datos más complejas.

No se considera apropiado porque no necesitamos persistencia ni consultas sobre partidas anteriores.

### Alternativa E: Base de datos remota

Se descarta por las razones documentadas en ADR-001.

## 5. Consecuencias

### Consecuencias positivas

- Menor complejidad de gestión de datos.
- Menor exposición de respuestas personales.
- Ausencia de necesidad de cifrado en reposo para las respuestas.
- No existe una recuperación accidental de partidas anteriores.
- El reinicio de partida es sencillo.
- No se necesita una política de retención de datos.

### Consecuencias negativas

- Las recargas producen la pérdida de la partida.
- Los cierres accidentales no permiten recuperar respuestas.
- No habrá historial de resultados.
- El sistema operativo o el navegador podrán finalizar el proceso y liberar la memoria en cualquier momento.

## 6. Gestión del estado

El estado se gestionará mediante una estructura centralizada.

Deberá contener exclusivamente la información necesaria para la partida actual.

Las puntuaciones se calcularán a partir de las respuestas y adivinanzas registradas.

No se mantendrá una segunda copia independiente de los resultados.

Las respuestas definitivas serán inmutables una vez confirmadas o registradas.

Los datos provisionales se eliminarán cuando se confirme una respuesta o se reinicie la partida.

## 7. Privacidad y límites de la decisión

La aplicación garantizará que no existe almacenamiento persistente de respuestas implementado intencionadamente por el programa.

No garantizará el borrado físico inmediato de todos los datos de memoria gestionados por JavaScript, el navegador o el sistema operativo.

Tampoco impedirá que una persona con acceso completo al dispositivo pueda inspeccionar la memoria o el funcionamiento de la aplicación.

No se incorporará cifrado artificial de datos que únicamente viven en memoria y que el propio navegador necesita procesar.

## 8. Reinicio de partida

Cuando se inicie una nueva partida:

1. Se eliminarán las referencias lógicas al estado anterior.
2. Se inicializarán nuevas estructuras vacías.
3. Se reiniciarán las fases.
4. Se reiniciará el índice de preguntas.
5. Se solicitarán de nuevo los nombres de los participantes.

La aplicación no conservará respuestas, adivinanzas ni puntuaciones anteriores.

## 9. Condiciones para revisar esta decisión

La decisión podrá revisarse si se solicita:

- Recuperación de partidas.
- Historial.
- Persistencia de configuraciones.
- Guardado de resultados.
- Continuación de partidas interrumpidas.

Cualquier persistencia nueva deberá analizar sus implicaciones de privacidad y seguridad antes de implementarse.

## 10. Criterios de cumplimiento

La decisión se considerará respetada cuando:

- Las respuestas existan exclusivamente en memoria durante la partida.
- No se utilice almacenamiento persistente para datos de juego.
- La recarga impida recuperar la partida.
- El reinicio cree un estado nuevo.
- Las puntuaciones se deriven de los datos registrados.
- La caché PWA no contenga respuestas personales.

---

**Resultado:** estado de partida temporal, sin persistencia intencional.
