
# ADR-003: PWA y funcionamiento offline mediante Service Worker

**Proyecto:** JuegoParejasFranand  
**Fecha:** 22/12/2026  
**Estado:** Aceptado  
**Tipo:** Decisión de arquitectura y disponibilidad offline.

## 1. Contexto

La aplicación deberá poder instalarse y utilizarse como una Progressive Web App (PWA).

Su funcionamiento no deberá depender de una conexión permanente a internet.

Una vez descargados los recursos necesarios, los participantes deberán poder iniciar y completar partidas sin conexión.

La aplicación se desarrollará mediante Vite y TypeScript.

No se necesitan operaciones de red complejas, sincronización ni comunicación con servicios remotos.

## 2. Problema

Debemos decidir cómo proporcionar disponibilidad offline sin introducir complejidad innecesaria.

Una aplicación web convencional necesita recuperar sus recursos desde un servidor.

Para permitir su utilización sin conexión será necesario:

- Registrar un Service Worker.
- Almacenar recursos estáticos en caché.
- Gestionar las visitas posteriores sin conexión.
- Controlar las actualizaciones de la aplicación.
- Evitar que una actualización interrumpa una partida.

## 3. Decisión

Se decide implementar la aplicación como PWA utilizando `vite-plugin-pwa`.

Se utilizará la estrategia de generación automática del Service Worker mediante `generateSW`.

No se desarrollará manualmente un Service Worker personalizado para el MVP.

Los recursos necesarios para ejecutar la aplicación se precargarán mediante la estrategia de precache.

La aplicación deberá disponer de:

- Manifiesto PWA.
- Iconos.
- Service Worker.
- Recursos estáticos almacenados en caché.
- Estrategia de actualización controlada.

## 4. Alternativas consideradas

### Alternativa A: PWA con Service Worker generado automáticamente

Se utilizará `vite-plugin-pwa` con estrategia `generateSW`.

Ventajas:

- Menor cantidad de código propio.
- Integración con Vite.
- Generación automática del Service Worker.
- Gestión del precache.
- Mantenimiento más sencillo.
- Menor probabilidad de errores en código personalizado.

Inconvenientes:

- Menor control sobre comportamientos avanzados.
- Algunas necesidades futuras podrían exigir una estrategia personalizada.

### Alternativa B: Service Worker personalizado mediante injectManifest

Permitiría controlar manualmente la lógica del Service Worker.

Ventajas:

- Mayor flexibilidad.
- Control detallado de estrategias de caché.
- Posibilidad de incorporar comportamientos específicos.

Inconvenientes:

- Mayor complejidad.
- Más código que mantener.
- Mayor responsabilidad sobre la actualización y la caché.

Se descarta porque las necesidades del MVP no justifican esa complejidad.

### Alternativa C: Aplicación web sin PWA

La aplicación dependería de conexión para recuperar sus recursos.

Se descarta porque incumpliría el requisito fundamental de funcionamiento offline.

## 5. Estrategia de almacenamiento en caché

Se utilizará una estrategia de precache para los recursos esenciales de la aplicación.

Se incluirán:

- Documento HTML principal.
- Archivos JavaScript compilados.
- Hojas de estilo.
- Iconos.
- Manifiesto.
- Recursos estáticos necesarios.

No se incorporará una estrategia de caché para almacenar respuestas o datos de juego.

No se utilizará una estrategia de red como requisito para completar las funcionalidades del producto.

Las actualizaciones del Service Worker podrán necesitar conexión, pero no serán necesarias para ejecutar una versión ya preparada de la aplicación.

## 6. Primera carga e instalación

La primera visita necesitará acceso al alojamiento de la aplicación para descargar los recursos.

En producción se utilizará HTTPS.

Después de completar la preparación de la caché y activar correctamente el Service Worker, la aplicación deberá poder abrirse sin conexión, siempre que los recursos estén disponibles y el navegador conserve el almacenamiento correspondiente.

Se reconoce que los navegadores y sistemas operativos pueden administrar o eliminar las cachés por motivos de almacenamiento.

Por tanto, el funcionamiento offline dependerá de que los recursos necesarios sigan disponibles localmente.

## 7. Estrategia de navegación offline

El Service Worker deberá permitir recuperar la aplicación principal desde los recursos precargados.

Las visitas a rutas de navegación propias deberán poder resolverse mediante el documento principal cuando corresponda.

No se incorporarán llamadas a APIs externas ni peticiones de red necesarias para mostrar preguntas, registrar respuestas o calcular puntuaciones.

## 8. Política de actualizaciones

Se utilizará una estrategia de actualización mediante aviso al usuario.

La disponibilidad de una versión nueva no deberá producir una recarga automática de la aplicación durante una partida activa.

El comportamiento previsto será:

1. Detectar que existe una actualización.
2. Mantener la versión actual mientras la partida esté activa.
3. Informar al usuario cuando sea apropiado.
4. Permitir aplicar la actualización desde la pantalla inicial o después de finalizar la partida.
5. Activar la nueva versión de manera controlada.
6. Recargar la aplicación cuando no exista una partida que pueda perderse.

La implementación deberá evitar que una nueva versión de los recursos deje mezclados archivos incompatibles de distintas compilaciones.

## 9. Gestión de la caché

La caché estará destinada exclusivamente a recursos de ejecución.

Se deberá:

- Identificar las cachés utilizadas por la aplicación.
- Actualizar los recursos cuando exista una nueva versión.
- Eliminar las cachés antiguas que ya no sean necesarias.
- Evitar conservar versiones incompatibles indefinidamente.
- Comprobar el funcionamiento después de una actualización.

No se almacenarán respuestas personales ni puntuaciones en el Service Worker.

## 10. Seguridad

Se utilizará HTTPS en producción.

No se cargarán bibliotecas, scripts o recursos externos que no sean necesarios.

El Service Worker tendrá un alcance limitado a la aplicación.

No se utilizará para interceptar comunicaciones ajenas al producto.

La estrategia de caché no deberá almacenar datos de juego ni información personal.

## 11. Consecuencias

### Consecuencias positivas

- Funcionamiento offline.
- Instalación como aplicación.
- Menor dependencia de infraestructura.
- Posibilidad de distribuir una versión estática.
- Menor complejidad que un Service Worker personalizado.
- Actualización controlada de recursos.

### Consecuencias negativas

- La preparación inicial requiere descargar los recursos.
- La aplicación deberá servirse mediante HTTPS en producción.
- Las actualizaciones requieren una gestión cuidadosa.
- Los navegadores pueden eliminar recursos almacenados.
- La disponibilidad y las opciones de instalación pueden variar entre navegadores y sistemas operativos.

## 12. Condiciones para revisar esta decisión

Se revisará la estrategia si futuras versiones requieren:

- Sincronización en segundo plano.
- Comunicación avanzada con APIs.
- Estrategias de caché dinámicas.
- Descargas de recursos bajo demanda.
- Comportamientos personalizados del Service Worker.
- Funcionalidades que no puedan cubrirse con `generateSW`.

En esos casos se analizará la posibilidad de adoptar `injectManifest`.

## 13. Criterios de cumplimiento

La decisión se considerará respetada cuando:

1. La aplicación disponga de un manifiesto válido.
2. El Service Worker se registre correctamente.
3. Los recursos esenciales estén disponibles en caché.
4. La aplicación pueda abrirse sin conexión después de su preparación inicial.
5. Se pueda completar una partida desconectada.
6. No se transmitan respuestas a servicios remotos.
7. No se pierda una partida por una actualización automática.
8. Las actualizaciones puedan aplicarse de forma controlada.
9. Las cachés antiguas se gestionen correctamente.
10. No se almacenen respuestas personales en la caché.

---

**Resultado:** PWA con Service Worker generado automáticamente, precache de recursos estáticos y actualizaciones controladas.
