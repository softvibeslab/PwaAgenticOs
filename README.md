# Diagnóstico AgenticOS — PWA

PWA oficial de AgenticOS para descubrir tu **nivel de conciencia en el uso de la inteligencia artificial**.

## Qué hace

- Cuestionario dinámico de 8 preguntas (una por pantalla, con opciones) que ubica al visitante en uno de los 4 niveles de la escalera de AgenticOS:
  - **Nivel 1 · El Oráculo** — le preguntas a la IA y copias respuestas.
  - **Nivel 2 · Contexto** — la IA trabaja con tu información; nada se automatiza todavía.
  - **Nivel 3 · Operador** — workflows, integraciones y tareas automatizadas; la IA ejecuta.
  - **Nivel 4 · Orquestador** — un ecosistema de agentes que se coordina y te reporta.
- El avance se guarda en el dispositivo del visitante (puede salir y retomar donde iba).
- Al terminar sugiere las **integraciones** recomendadas para su nivel y **3 casos de uso para automatizar**.
- CTAs con deep links: descargar **Muse de Meta** (App Store / Google Play), copiar el prompt del diagnóstico para hacerlo dentro de Muse, y enviar el resultado a AgenticOS por WhatsApp, Instagram (@agenticos.mx) o correo.
- El nivel se calcula por promedio de respuestas con candados (ver SPEC-02) y muestra el puntaje.

## Tecnología

Sitio estático: `index.html`, `manifest.webmanifest`, `sw.js`, `icons/` y `fonts/`. Instalable como PWA y abre sin conexión. Sin backend y sin peticiones a terceros: ningún dato sale del dispositivo del visitante; el seguimiento ocurre cuando el visitante envía su resultado con los botones de la pantalla final.

## Marca

Branding oficial de AgenticOS: fondo `#070B0B`, verde `#2EF59B`, tipografías Inter Tight / Inter. Kit de marca: https://agenticos.softvibes.art/branding/

## Uso

Sube la carpeta completa a cualquier hosting estático con HTTPS (el service worker no corre en http). Recomendado: `https://conect.agenticos.club/diagnostico/`, en el mismo dominio que la página del embudo (ver SPEC-08). En cada despliegue cambia `VERSION` en `sw.js`.
