# SPEC-07 · Backend y seguimiento (Fase 2)

## Estado actual
La PWA (SPEC-03) no tiene backend: el avance vive en el dispositivo del visitante y el equipo se entera del resultado solo cuando el visitante lo envía (SPEC-06). Este SPEC define la fase siguiente.

## Objetivo
Que cada diagnóstico iniciado y terminado quede registrado para el equipo, con aviso inmediato, sin depender de que el visitante envíe el mensaje.

## Alcance propuesto
- Mini-servicio en el **VPS de AgenticOS** (2.25.231.154, el mismo servidor de conect.agenticos.club), detrás de Caddy con HTTPS.
- Endpoints mínimos:
  - `POST /api/diagnostico/inicio` — crea un registro anónimo al empezar.
  - `POST /api/diagnostico/avance` — guarda respuestas por paso (seguimiento en vivo).
  - `POST /api/diagnostico/resultado` — guarda nivel final + nombre + canal de contacto si el visitante lo comparte.
- Almacenamiento: base local (SQLite) en el VPS. Datos mínimos, sin contraseñas ni datos sensibles.
- Aviso al equipo: resumen al WhatsApp de negocio (+52 984 316 3268) y/o correo (agenticosvibes@gmail.com) al completarse un diagnóstico: nombre, nivel y respuestas clave.
- Tablero simple de seguimiento (solo lectura, acceso del equipo): diagnósticos por día, distribución por nivel, pendientes de contactar.

## Validación de candados (con backend)
- El requisito «video completo visto» (SPEC-08) se puede validar del lado del servidor al confirmar una cita, no solo en el navegador.

## Privacidad
- Aviso de privacidad visible en la PWA antes de enviar datos.
- Los datos son de Roger/AgenticOS; nada se comparte con terceros.

## Fuera de alcance (por ahora)
- CRM completo, campañas automáticas, pagos.

## Criterios de aceptación
- Un diagnóstico completado en la PWA aparece en el tablero y dispara el aviso al equipo en menos de 1 minuto.
- La PWA sigue funcionando sin backend (modo degradado: solo envío por SPEC-06).
