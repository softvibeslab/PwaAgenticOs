# SPECs — Diagnóstico AgenticOS (v2)

Índice de especificaciones del proyecto:

- [SPEC-01 · Producto y embudo](SPEC-01-producto-y-embudo.md) — visión, escalera de valor, flujo del visitante y métricas.
- [SPEC-02 · Diagnóstico de nivel de IA](SPEC-02-diagnostico-nivel-ia.md) — los 4 niveles, las 8 preguntas y el cálculo por promedio con candados.
- [SPEC-03 · PWA técnica](SPEC-03-pwa-tecnica.md) — archivos, marca, instalación, uso sin conexión y estado en el dispositivo.
- [SPEC-04 · Integraciones y casos de uso](SPEC-04-integraciones-y-casos-de-uso.md) — contenido post-diagnóstico por nivel.
- [SPEC-05 · Prompt para Muse](SPEC-05-prompt-para-muse.md) — el prompt maestro, igualado al cálculo de la PWA.
- [SPEC-06 · Comunicación y deep links](SPEC-06-comunicacion-y-deep-links.md) — canales oficiales (los mismos en PWA y Muse), plantilla y CTAs.
- [SPEC-07 · Backend y seguimiento](SPEC-07-backend-y-seguimiento.md) — Fase 2: registro, seguridad, privacidad y opción de usar wacrm.
- [SPEC-08 · Página conect: videos y covers](SPEC-08-pagina-conect-videos-y-covers.md) — videos por sección, covers, candados y dónde vive la PWA.
- [SPEC-09 · Arquitectura del ecosistema y metodología](SPEC-09-arquitectura-ecosistema-y-metodologia.md) — pilares del producto, MCP + Sentinel, ciclo 10-80-10, taller de 90 minutos y Escalera de Valor comercial.

## Cambios de v1 a v2
- Muse apunta a Muse de Meta (App Store / Google Play), no a muse.ai.
- Se quitó el número personal de SPEC-06 (el repo es público).
- Manifest real, iconos 192/512/maskable, service worker y fuentes propias: la PWA se puede instalar y abre sin conexión.
- Cálculo por promedio con candados en vez de «mayoría de letras»; opciones de las preguntas 1 y 5 reescritas para que A-D correspondan a los niveles 1-4.
- Mismos canales de envío en la PWA y en Muse (sin Facebook hasta tener enlace).
- Nombre obligatorio para enviar; aviso de privacidad corto.
- SPEC-07 con endpoint único, recálculo en servidor, límites contra abuso y opción de usar wacrm.
- SPEC-08: la PWA vive en el mismo dominio que conect para que el candado de diagnóstico funcione.

## Decisiones abiertas
1. Número de WhatsApp de negocio definitivo.
2. Video 1 obligatorio o los 3.
3. Backend con wacrm (recomendado) o servicio aparte.
4. Enlace directo de Muse en Google Play y disponibilidad en México.
5. ¿Facebook vuelve como canal? Solo con enlace m.me.
