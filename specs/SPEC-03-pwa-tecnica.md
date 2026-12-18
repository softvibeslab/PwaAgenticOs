# SPEC-03 · PWA técnica (v2)

## Alcance
La PWA «Diagnóstico AgenticOS». Sin backend en esta versión.

## Archivos
```
index.html               la app (HTML, CSS y JS; el logotipo va incrustado)
manifest.webmanifest     manifest real (no data URI)
sw.js                    service worker: la app abre sin conexión
icons/                   icon-192.png, icon-512.png, icon-maskable-512.png, apple-touch-icon.png, isotipo.svg
fonts/                   Inter e Inter Tight (latin, woff2) + fonts.css
```
Por qué ya no es «un solo archivo»: un manifest incrustado como data URI no puede resolver sus iconos ni su `start_url`, así que la app no se podía instalar. Todo lo demás sigue siendo estático.

## Marca (kit oficial)
- Fondo `#070B0B`, grafito `#111817`, acero `#25302E`, niebla `#8E9C98`, blanco `#F5F7F4`, verde `#2EF59B`, cristal `#C3F7E6`, esmeralda `#0B7A4B`, bosque `#0E3B2A`.
- Tipografías: Inter Tight (titulares), Inter (texto), servidas desde el mismo dominio (licencia SIL OFL). No se cargan de Google Fonts: así funcionan sin conexión y la IP del visitante no sale a terceros.
- Logo oficial: https://agenticos.softvibes.art/branding/logos/svg/ · Kit: https://agenticos.softvibes.art/branding/

## Instalabilidad y uso sin conexión
- Manifest: nombre «Diagnóstico AgenticOS», `start_url` y `scope` «./», `display: standalone`, `theme_color` `#070B0B`, iconos 192 y 512 (`any`) y 512 `maskable` con margen.
- `apple-touch-icon` 180×180 y metas `apple-mobile-web-app-*`.
- Service worker: guarda la app al primer uso. La página se pide primero a la red y, sin red, se usa la copia guardada. Cambiar `VERSION` en `sw.js` en cada despliegue.
- Diseño móvil primero; sin desbordamiento horizontal; controles táctiles grandes.

## Pantallas (flujo por pasos)
0. Portada: «¿En qué nivel de IA estás?» + «Empezar mi diagnóstico» + «Prefiero hacerlo en Muse».
1-8. Preguntas de SPEC-02, una por pantalla, avance automático al elegir, botón atrás, barra de progreso.
9. Resultado: nivel, puntaje, descripción, aviso de candado o «estás cerca», siguiente escalón, campo de nombre.
10. Integraciones sugeridas según nivel (SPEC-04).
11. 3 casos de uso según nivel (SPEC-04).
12. Envío del resultado (SPEC-06). **El nombre es obligatorio**: sin nombre, los botones de envío quedan desactivados y se explica por qué.
Muse: en el teléfono, «Enviar el prompt a Muse» abre el menú para compartir del sistema con el prompt; el visitante elige Muse en ese menú y, si Muse acepta el texto, aparece en su chat (comprobado en Android el 18 dic 2026).

## Estado en el dispositivo
- `localStorage` con clave `diagnostico-agenticos-v2`: respuestas, nivel, puntaje, candado, nombre y pantalla actual.
- Al reingresar: «Continuar donde ibas» si quedó a medias; «Ver mi resultado» si ya terminó. «Empezar mi diagnóstico» con un diagnóstico terminado empieza de cero.
- Ningún dato sale del dispositivo en esta versión. Aviso de privacidad corto en la pantalla de envío.

## CTAs integrados
- Descargar Muse (Muse de Meta, **no** muse.ai):
  - iPhone, iPad y escritorio: `https://apps.apple.com/app/6760173601`
  - Android: búsqueda en Google Play «Muse from Meta» hasta confirmar la ficha directa.
  - Muse no está disponible en todos los países: la pantalla lo dice y ofrece hacer el diagnóstico en la PWA.
- «Enviar el prompt a Muse»:
  - Teléfono (Android, iPhone, iPad) con Web Share: abre el menú para compartir con el prompt como texto y lo copia al portapapeles como respaldo. El visitante elige la app; la página no controla cuál.
  - Si el visitante cancela el menú, o el menú falla con otro error, no se abre nada más: un aviso le dice que pegue el prompt en Muse o la descargue con «Descargar Muse».
  - Computadora (aunque el navegador tenga Web Share): copia el prompt y abre la tienda de apps.
  - Los avisos solo dicen «copiado» si la copia funcionó; si no, piden copiar el prompt del recuadro visible.
  - Una página web no puede saber si Muse está instalada ni abrir su chat directo: Meta no publica un enlace para eso. El menú para compartir es la vía más corta (un toque más). Si Meta publica un enlace de app o el nombre del paquete de Android, se puede saltar el menú.
- Envío de resultado: WhatsApp / Instagram / correo (SPEC-06).

## Criterios de aceptación
- Lighthouse: la app se puede instalar; accesibilidad ≥ 90; LCP < 2,5 s en 4G simulado.
- Instalación probada en Android (Chrome) y iPhone (Safari, «Agregar a inicio»).
- Con el modo avión activado, la app instalada abre y se puede completar.
- Cero peticiones a dominios de terceros al cargar.
- Flujo completo sin errores de consola; persistencia verificada tras recargar.
- Auditoría móvil sin desbordamiento ni activos rotos.
