# SPEC-08 · Página conect.agenticos.club — videos, covers y candados

## Problema actual
Los 3 videos están agrupados arriba con el mismo póster genérico de marca; ninguna sección conecta con lo que dice cada video; el calendario se puede usar sin ver videos ni dejar datos.

## Nueva estructura (cada video en su sección)
1. **Hero — Video 1 (0:51) «¿Quién controla tu negocio?»** junto al titular «Deja de pagarle a la IA por respuestas. Ponla a trabajar.». Es el video principal del embudo.
2. **«El problema» — Video 2 (0:36) «¿Cuánto trabajo te quita la IA?»** con 2-3 ejemplos de tareas delegables.
3. **«¿Esto es para mí?» — Video 3 (1:02) «¿La IA te suena a película?»** para romper mitos y objeciones.
4. **Regalito:** el diagnóstico (PWA de este repo / kit de SPEC-05), en lugar de la guía anterior.
5. **Agenda** (calendario de 3 pasos: día → hora → datos), al final y con candados.

## Covers reales
- Nada de póster genérico: cada reproductor usa como `poster` el mejor frame real del video (Chris en pantalla con su texto gancho), extraído con ffmpeg en su resolución nativa.
- Video 1: frame ~0:05, 720×1280. Video 3: frame ~0:05, 720×1280.
- Video 2 es motion graphics (sin Chris en cámara): su cover es la tarjeta con el texto «¿Cuánto trabajo te quita la IA?» sobre el globo (~0:05), en su resolución nativa 478×850.
- Peso optimizado para carga rápida en móvil.

## Reglas de embudo (candados)
Barra de progreso visible: **1 Video ✓ · 2 Tus datos ✓ · 3 Diagnóstico ✓ · 4 Agenda**.
1. **Video completo:** la agenda no se abre hasta ver el Video 1 completo: el reproductor no permite adelantar (el avance queda topado al punto máximo visto), se marca visto al 95% o al terminar, y el estado se guarda en el navegador. (Decisión abierta de Roger: solo el Video 1 obligatorio —recomendado— o los 3.)
2. **Datos:** nombre, WhatsApp y correo válidos. Sin datos no hay diagnóstico completo ni agenda.
3. **Diagnóstico completo** (SPEC-02): requisito para abrir la agenda.
4. **Agenda:** confirmación como hoy: WhatsApp + Google Calendar + archivo .ics.
- Nota: en página estática los candados son disuasivos; el candado duro llega con SPEC-07.

## Criterios de aceptación
- Cada video vive en su sección temática con su cover real.
- Sin video + datos + diagnóstico, la agenda permanece bloqueada con el mensaje del paso faltante.
- La página mantiene el branding de SPEC-03 y texto mínimo.
