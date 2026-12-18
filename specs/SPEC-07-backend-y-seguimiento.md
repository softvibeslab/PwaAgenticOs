# SPEC-07 · Backend y seguimiento (Fase 2, v2)

## Estado actual
La PWA (SPEC-03) no tiene backend: el avance vive en el dispositivo y el equipo se entera del resultado solo cuando el visitante lo envía (SPEC-06).

## Objetivo
Que cada diagnóstico terminado quede registrado para el equipo, con aviso inmediato, sin depender de que el visitante envíe el mensaje.

## Decisión previa: reutilizar wacrm (recomendado) o servicio nuevo
- **Opción A, recomendada:** registrar cada diagnóstico como contacto en **wacrm** (ya corre en el VPS con su base Supabase, contactos, etiquetas y WhatsApp conectado). Etiqueta `diagnostico-nivel-N`; el seguimiento y los avisos usan lo que wacrm ya tiene. Menos código y una sola base de prospectos.
- Opción B: mini-servicio nuevo en el VPS con SQLite (lo que proponía v1). Más simple de aislar, pero duplica contactos y tablero.

## Endpoint mínimo
- `POST /api/diagnostico` — un solo envío al terminar (no por paso: guardar cada respuesta de un anónimo aporta poco y obliga a pedir consentimiento antes de la pregunta 1).
- Cuerpo:
```json
{ "version": "v2", "respuestas": [3,3,3,1,1,3,3,3], "nivel": 2, "puntaje": 3.5,
  "nombre": "Ana", "whatsapp": "+52...", "correo": "...", "consentimiento": true,
  "origen": "pwa", "utm": { "source": "", "campaign": "" } }
```
- El servidor **recalcula el nivel** con las respuestas (no confía en el que manda el navegador).

## Seguridad y abuso
- CORS solo desde el dominio de la PWA y de conect.
- Límite de peticiones por IP (por ejemplo 5 por hora) y campo trampa contra bots.
- El aviso al equipo se agrupa (por ejemplo un resumen cada 15 minutos) para que un ataque no llene el WhatsApp de negocio.
- Enviar WhatsApp desde el servidor usa la API de Meta: fuera de la ventana de 24 h requiere plantillas aprobadas. El correo es el aviso por defecto.

## Privacidad (México, LFPDPPP)
- Aviso de privacidad visible antes de pedir WhatsApp o correo, con responsable, finalidad (dar seguimiento al diagnóstico) y forma de pedir la baja.
- Casilla de consentimiento sin marcar por defecto.
- Datos mínimos; nada se comparte con terceros.

## Tablero
Si se elige wacrm, el tablero es una vista filtrada por etiqueta de nivel. «Pendientes de contactar» puede crear tareas en AlianHub.

## Validación de candados
El requisito «video completo visto» (SPEC-08) se valida del lado del servidor al confirmar una cita.

## Fuera de alcance (por ahora)
CRM nuevo, campañas automáticas, pagos, notificaciones push.

## Criterios de aceptación
- Un diagnóstico completado aparece en el tablero y el equipo recibe aviso en menos de 1 minuto (o en el siguiente resumen si se agrupan).
- Un envío con nivel manipulado se guarda con el nivel recalculado.
- 20 envíos seguidos desde la misma IP: solo se aceptan los que permite el límite.
- La PWA sigue funcionando sin backend (modo degradado: solo envío por SPEC-06).
