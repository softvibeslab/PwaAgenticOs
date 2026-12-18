# SPEC-01 · Producto y embudo (v2)

## Objetivo
Convertir visitantes en prospectos calificados de AgenticOS mediante un diagnóstico de nivel de conciencia en IA, no mediante un formulario frío. La pieza central es la **escalera de valor**: cada persona entra en el escalón en el que está y ve el siguiente.

## La escalera (resumen; detalle en SPEC-02)
1. **El Oráculo** — IA generativa: pregunta y copia.
2. **Contexto** — IA con su información; preguntas sofisticadas; nada automatizado.
3. **Operador** — workflows, integraciones y tareas automatizadas; la IA ejecuta.
4. **Orquestador** — ecosistema de agentes que se coordina y reporta.

## Flujo del visitante
1. Llega a la página (conect.agenticos.club) y ve los videos por sección (SPEC-08).
2. Recibe el regalito: el **diagnóstico** (PWA o dentro de Muse, SPEC-03 y SPEC-05).
3. Obtiene su nivel + integraciones sugeridas + 3 casos de uso para automatizar (SPEC-04).
4. Envía su resultado al equipo por WhatsApp, Instagram o correo (SPEC-06).
5. Con el nivel claro, el equipo recomienda el siguiente paso exacto (llamada de diagnóstico del negocio).

## Reglas de embudo (cuando aplique agenda)
- No se agenda sin haber visto el video principal completo.
- No se agenda sin datos de contacto válidos.
- No se agenda sin diagnóstico completo.
- Detalle técnico y candados: SPEC-08 (página) y SPEC-07 (backend).
- La agenda vive solo en la página conect. La PWA y el kit de Muse no invitan a agendar (SPEC-06).

## Principios
- Texto mínimo; video y diagnóstico hacen el trabajo.
- Nada se publica ni se envía sin aprobación de Roger, pieza por pieza.
- El diagnóstico mide conciencia de IA, **no** datos del negocio (eso va en la llamada).

## Métricas del embudo (para saber si funciona)
- % de visitantes que terminan el Video 1.
- % que empiezan y % que terminan el diagnóstico.
- % que envían su resultado (por canal).
- % que agendan, y distribución por nivel.
Sin backend solo se pueden medir con la analítica del hosting; con SPEC-07 quedan completas.

## Criterios de aceptación
- Un visitante completa el diagnóstico en ≤ 3 minutos y entiende su nivel y su siguiente escalón sin ayuda.
- El equipo recibe el resultado por al menos un canal (SPEC-06) antes de cualquier llamada.
