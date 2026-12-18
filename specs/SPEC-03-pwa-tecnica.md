# SPEC-03 · PWA técnica

## Alcance
La PWA «Diagnóstico AgenticOS» (`index.html`, un solo archivo con recursos integrados). Sin backend en esta versión.

## Marca (kit oficial)
- Fondo `#070B0B`, grafito `#111817`, acero `#25302E`, niebla `#8E9C98`, blanco `#F5F7F4`, verde `#2EF59B`, cristal `#C3F7E6`, esmeralda `#0B7A4B`, bosque `#0E3B2A`.
- Tipografías: Inter Tight (titulares), Inter (texto).
- Logo oficial: https://agenticos.softvibes.art/branding/logos/svg/
- Kit de marca: https://agenticos.softvibes.art/branding/

## Instalabilidad
- Web App Manifest: nombre «Diagnóstico AgenticOS», `theme_color` `#070B0B`, `display: standalone`, iconos 192/512/180 generados desde el isotipo oficial.
- Meta `apple-mobile-web-app-capable`.
- Diseño móvil primero; sin desbordamiento horizontal; controles táctiles grandes.

## Pantallas (flujo por pasos)
0. Portada: «¿En qué nivel de IA estás?» + CTA «Empezar mi diagnóstico» + ruta alterna «Prefiero hacerlo en Muse».
1-8. Preguntas de SPEC-02, una por pantalla, avance automático al elegir, botón atrás, barra de progreso.
9. Resultado: nivel, descripción, siguiente escalón, campo de nombre.
10. Integraciones sugeridas según nivel (SPEC-04).
11. 3 casos de uso para automatizar según nivel (SPEC-04).
12. Envío del resultado (SPEC-06).

## Estado y seguimiento en el dispositivo
- `localStorage`: respuestas, nivel calculado, nombre y pantalla actual.
- Al reingresar: «Continuar donde ibas» si quedó a medias; «Ver mi resultado» si ya terminó; opción de empezar de nuevo.
- Ningún dato sale del dispositivo en esta versión; el seguimiento del equipo ocurre cuando el visitante envía su resultado (SPEC-06). El seguimiento centralizado es SPEC-07.

## CTAs integrados
- «Descargar Muse» → https://muse.ai
- «Copiar el prompt y abrir Muse» → copia el prompt de SPEC-05 y abre https://muse.ai
- Envío de resultado: WhatsApp / Instagram / correo (SPEC-06).

## Criterios de aceptación
- Flujo completo funcional sin errores de consola.
- Empate de respuestas resuelto como indica SPEC-02.
- Persistencia verificada tras recargar.
- Auditoría móvil sin desbordamiento ni activos rotos.
