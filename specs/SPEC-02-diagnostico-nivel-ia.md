# SPEC-02 · Diagnóstico de nivel de conciencia en IA (v2)

## Objetivo
Ubicar a una persona en uno de los 4 niveles de la escalera de AgenticOS según su **experiencia real usando IA** (no según su negocio).

## Los 4 niveles
- **Nivel 1 · El Oráculo:** usa IA generativa (ChatGPT y similares) para preguntar y copiar respuestas; cada vez empieza de cero.
- **Nivel 2 · Contexto:** primero aporta contexto (NotebookLM, documentos, proyectos); preguntas y respuestas sofisticadas; sigue siendo manual, no automatiza nada.
- **Nivel 3 · Operador:** usa asistentes con memoria (Muse, Dot, Grok Bot); tiene workflows, integraciones (Instagram, Gmail, Calendar, WhatsApp) y tareas de su día a día automatizadas.
- **Nivel 4 · Orquestador:** maneja Hermes y ecosistemas de agentes que se coordinan, ejecutan y reportan.

## Regla de diseño de las opciones
En **todas** las preguntas, A corresponde al Nivel 1, B al Nivel 2, C al Nivel 3 y D al Nivel 4. Una opción que no cumpla esto se reescribe (en v1 no lo cumplían las preguntas 1 y 5).

## Cuestionario (8 preguntas, una a la vez, opciones A-D)
1. ¿Qué herramientas de IA has usado? A) Solo ChatGPT o similares para preguntar cosas. B) NotebookLM, proyectos o documentos donde primero cargo mi información. C) Asistentes con memoria y conectados a mis apps, como Muse, Dot o Grok. D) Varios agentes que se coordinan entre sí, como Hermes.
2. Cuando le pides algo a la IA, ¿cómo lo haces? A) Le pregunto directo y copio la respuesta. B) Le doy contexto antes de preguntar. C) Tengo prompts y procesos guardados que reutilizo. D) Le delego tareas completas y reviso el resultado.
3. ¿La IA conoce tu negocio o tu trabajo? A) No, cada vez empiezo de cero. B) A veces le explico quién soy. C) Tengo documentos o proyectos cargados con mi información. D) Tiene mi contexto permanente y sabe mis pendientes.
4. ¿Has automatizado alguna tarea repetitiva con IA? A) No. B) Lo he intentado, sin constancia. C) Sí, algunas tareas. D) Sí, tengo workflows que corren solos.
5. ¿Tu IA está conectada con tus herramientas (correo, calendario, Instagram, WhatsApp, Drive)? A) No sabía que se podía. B) No, aunque sé que se puede. C) Con alguna. D) Con varias, integradas.
6. ¿La IA solo te responde o también ejecuta? A) Solo responde. B) Me ayuda a redactar y pensar. C) Ejecuta pasos con mi aprobación. D) Trabaja en segundo plano y me reporta avances.
7. ¿Usas agentes de IA que hacen tareas por ti? A) No sé qué es un agente. B) He escuchado, no uso. C) Uso uno. D) Tengo un ecosistema de agentes que se coordinan.
8. ¿Cuánto tiempo te ahorra la IA cada semana? A) Nada o casi nada. B) Minutos. C) Horas. D) Días enteros de trabajo.

## Algoritmo de cálculo (reemplaza «mayoría de letras»)
1. Cada respuesta vale su nivel: A=1, B=2, C=3, D=4.
2. Puntaje = promedio ponderado. La pregunta 8 pesa 0.5 porque mide un resultado (tiempo ahorrado), no la forma de usar la IA. Las demás pesan 1.
3. Nivel base = puntaje redondeado hacia abajo.
4. Candados:
   - Nivel 3 o más solo si la pregunta 4 **o** la 5 es C o D (ya automatiza o ya conecta herramientas). Si no, queda en Nivel 2.
   - Nivel 4 solo si la pregunta 7 es D (ecosistema de agentes). Si no, queda en Nivel 3.
5. Mensaje adicional en el resultado:
   - Si un candado bajó el nivel: se explica qué requisito falta.
   - Si el puntaje quedó a 0.5 o menos del siguiente nivel: «Estás cerca del Nivel N» y qué falta.
6. Se muestra el puntaje (por ejemplo «3,5 de 4») para que el resultado no parezca arbitrario.

Por qué cambió: con «mayoría de letras», 3 A + 3 D + 1 B + 1 C daba Nivel 1, y empates de 4 niveles no estaban definidos. El promedio con candados da un resultado estable y explicable, y los candados evitan que alguien llegue a Operador sin automatizar nada.

## Respuestas en texto libre
Solo aplica a la ruta de Muse (SPEC-05): quien conduce el diagnóstico asigna la letra más parecida.

## Salida obligatoria
1. Número y nombre del nivel, y puntaje.
2. 2-3 líneas de qué significa ese nivel.
3. Cuál es el siguiente escalón y qué falta para subir.
4. Integraciones sugeridas y 3 casos de uso (SPEC-04).
5. Mensaje listo para enviar su resultado al equipo (SPEC-06).

## Tono
Conversacional, breve, sin vender durante el diagnóstico. Nada de preguntas sobre el negocio, el nicho o la oferta: eso es de la llamada posterior.

## Criterios de aceptación
- Prueba automatizada del cálculo con al menos estos casos: todo A → 1; todo D → 4; todo D salvo P7=C → 3 con «cerca del 4»; D en todo salvo P4=B y P5=B → 2 con aviso de candado; 3A+3D+1B+1C → 2.
- La PWA (SPEC-03) y el prompt de Muse (SPEC-05) dan el mismo nivel para las mismas respuestas.
