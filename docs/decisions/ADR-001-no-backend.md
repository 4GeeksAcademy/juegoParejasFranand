
# ADR-001: No incorporar un backend al MVP

**Proyecto:** JuegoParejasFranand  
**Fecha:** 22/12/2026  
**Estado:** Aceptado  
**Tipo:** Decisión arquitectónica.

## 1. Contexto

La aplicación consiste en un juego de preguntas para dos participantes que comparten un único dispositivo móvil.

El funcionamiento se basa en:

- Un banco estático de 20 preguntas.
- Dos participantes.
- Respuestas personales.
- Adivinanzas de las respuestas de la pareja.
- Comparación de respuestas.
- Cálculo de puntuaciones.
- Presentación de resultados.

La aplicación no necesita gestionar cuentas de usuario, comunicaciones entre dispositivos, sincronización de información ni almacenamiento remoto.

Toda la lógica necesaria para desarrollar una partida puede ejecutarse dentro del navegador.

## 2. Problema

Debemos decidir si la aplicación necesita una arquitectura cliente-servidor o si puede funcionar exclusivamente mediante código ejecutado en el dispositivo.

Incorporar un backend supondría añadir:

- Un servidor.
- Una API.
- Comunicación entre cliente y servidor.
- Gestión de peticiones y respuestas.
- Infraestructura adicional.
- Nuevos posibles puntos de fallo.
- Mayor superficie de ataque.
- Costes potenciales de alojamiento y mantenimiento.

Estas necesidades no están justificadas por las funcionalidades del MVP.

## 3. Decisión

Se decide no incorporar backend al MVP.

La aplicación tendrá una arquitectura frontend autónoma.

El navegador ejecutará:

- La interfaz.
- La lógica del juego.
- Las validaciones.
- El almacenamiento temporal en memoria.
- El cálculo de puntuaciones.

No se realizarán peticiones a servicios externos para ejecutar una partida.

La aplicación podrá distribuirse mediante alojamiento estático compatible con HTTPS, pero dicho alojamiento no formará parte de la lógica del juego.

## 4. Alternativas consideradas

### Alternativa A: Arquitectura frontend sin backend

Toda la lógica se ejecuta en el dispositivo.

Ventajas:

- Menor complejidad.
- Menor número de dependencias.
- Ausencia de infraestructura de servidor.
- Menor superficie de ataque.
- Funcionamiento offline.
- Sin costes de servidor para la lógica del juego.

Inconvenientes:

- No permite sincronizar partidas entre dispositivos.
- No permite conservar un historial remoto.
- No permite autenticación de participantes.
- No permite funcionalidades multijugador online.

### Alternativa B: Backend con API y base de datos

El servidor gestionaría partidas y almacenamiento.

Ventajas:

- Permitiría sincronización entre dispositivos.
- Facilitaría un futuro historial de partidas.
- Permitiría incorporar cuentas de usuario.
- Facilitaría funcionalidades multijugador online.

Inconvenientes:

- Complejidad innecesaria para el MVP.
- Necesidad de infraestructura.
- Dependencia de conectividad para operaciones remotas.
- Mayor superficie de ataque.
- Posibles costes de operación.

### Alternativa C: Backend local o servidor embebido

Se ejecutaría un servicio adicional en el propio dispositivo.

No se considera apropiado porque introduciría complejidad sin proporcionar ventajas significativas frente a una aplicación frontend autónoma.

## 5. Consecuencias

### Consecuencias positivas

- La aplicación será más sencilla de desarrollar.
- La lógica será independiente de cualquier servidor.
- Se facilitará el funcionamiento offline.
- No será necesario gestionar credenciales ni usuarios.
- No será necesario mantener una API.
- Se reducirán los posibles puntos de fallo.

### Consecuencias negativas

- No habrá sincronización entre dispositivos.
- No existirá historial persistente.
- No se podrán recuperar partidas después de cerrar la aplicación.
- No habrá sistema de cuentas.
- Una futura incorporación de funcionalidades online requerirá revisar la arquitectura.

## 6. Implicaciones técnicas

La aplicación deberá:

1. Ejecutar toda la lógica del juego en el navegador.
2. Mantener el estado de la partida en memoria.
3. Separar correctamente el dominio de la interfaz.
4. No incorporar clientes HTTP o SDK de servicios remotos sin una justificación y una revisión arquitectónica.
5. Evitar dependencias de APIs externas para funcionalidades esenciales.
6. Poder ejecutarse mediante alojamiento estático.

## 7. Condiciones para revisar esta decisión

La decisión podrá revisarse si futuras versiones requieren:

- Partidas entre diferentes dispositivos.
- Cuentas de usuario.
- Sincronización de resultados.
- Historial compartido.
- Clasificaciones globales.
- Funcionalidades multijugador online.

Cualquier modificación deberá documentarse mediante un nuevo ADR.

## 8. Criterios de cumplimiento

La decisión se considerará respetada cuando:

- No exista una API propia.
- No exista un servidor de aplicación.
- No exista una base de datos remota.
- Toda la lógica necesaria para una partida se ejecute localmente.
- La partida pueda completarse sin conexión después de preparar los recursos offline.

---

**Resultado:** arquitectura frontend autónoma, sin backend para el MVP.
