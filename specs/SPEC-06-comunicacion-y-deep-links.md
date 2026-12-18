# SPEC-06 · Comunicación y deep links (v2)

## Canales oficiales de envío (los mismos en la PWA y en el prompt de Muse)
- WhatsApp de negocio AgenticOS: **+52 984 316 3268** (confirmar que es el definitivo antes de imprimirlo en materiales)
- Instagram: **@agenticos.mx** (DM: https://ig.me/m/agenticos.mx)
- Correo: **agenticosvibes@gmail.com**

Facebook (página «Agentic OS») queda fuera hasta tener su enlace directo de mensajes (m.me/...). Antes aparecía solo en el prompt de Muse y no en la PWA.

## Números que no son canal de prospectos
- El número de pruebas / 2Chat no se publica en materiales.
- Ningún número personal va en este repo ni en materiales públicos. (v1 lo listaba en este archivo y el repo es público: hay que quitarlo también del historial de git o hacer el repo privado.)

## Mensaje de resultado (plantilla única)
«Hola, soy [nombre]. Hice el diagnóstico de AgenticOS y estoy en el Nivel [n] — [nombre del nivel].»
El nombre es obligatorio: sin nombre no se activa ningún botón de envío.

## Deep links de envío (mensaje prellenado)
- WhatsApp: `https://wa.me/529843163268?text=<mensaje codificado en URL>`
- Instagram: `https://ig.me/m/agenticos.mx` (no permite prellenar: la PWA copia el mensaje al tocar el botón y también lo muestra en pantalla por si el portapapeles falla dentro de la app de Instagram o Facebook).
- Correo: `mailto:agenticosvibes@gmail.com` con asunto «Mi diagnóstico AgenticOS» y la plantilla en el cuerpo.

## CTAs de Muse
- Descargar Muse (Muse de Meta): App Store `https://apps.apple.com/app/6760173601`; Android: Google Play (ficha directa por confirmar). Nunca muse.ai, que es otra empresa.
- Diagnóstico en Muse: en el teléfono, «Enviar el prompt a Muse» abre el menú para compartir del sistema con el prompt de SPEC-05; el visitante elige Muse en el menú y el prompt se copia como respaldo. En computadora, copia el prompt y abre la tienda. Detalle en SPEC-03.

## Reglas
- Todo mensaje saliente a prospectos sigue el formato de Roger: párrafos separados con saltos de línea y cada enlace en su propia línea.
- Nada se envía a nombre de Roger sin su aprobación del texto exacto.
- En materiales para prospectos **no** se menciona la ronda fundador ni se invita a agendar dentro del audio o mensaje del regalito: solo se entrega el kit con el diagnóstico (instrucción de Roger, 17 dic 2026). La agenda vive en la página conect (SPEC-08), no en la PWA.

## Criterios de aceptación
- Los 3 botones de envío abren el canal correcto con el mensaje correcto.
- La PWA y el prompt de Muse ofrecen exactamente los mismos canales.
- Ningún material público ni archivo del repo contiene números personales.
