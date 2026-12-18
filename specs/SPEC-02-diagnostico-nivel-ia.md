# SPEC-02 · Diagnóstico de nivel de conciencia en IA

## Objetivo
Ubicar a una persona en uno de los 4 niveles de la escalera de AgenticOS según su **experiencia real usando IA** (no según su negocio).

## Los 4 niveles
- **Nivel 1 · El Oráculo:** usa IA generativa (ChatGPT y similares) para preguntar y copiar respuestas; cada vez empieza de cero.
- **Nivel 2 · Contexto:** primero aporta contexto (NotebookLM, documentos, proyectos); preguntas y respuestas sofisticadas; sigue siendo generativo y manual, no automatiza nada.
- **Nivel 3 · Operador:** usa asistentes con memoria (Muse, Dot, Grok Bot); tiene workflows, integraciones (Instagram, Gmail, Calendar, WhatsApp) y tareas de su día a día automatizadas.
- **Nivel 4 · Orquestador:** maneja Hermes y ecosistemas de agentes que se coordinan, ejecutan y reportan.

## Cuestionario (8 preguntas, una a la vez, opciones A-D)
1. ¿Qué herramientas de IA has usado? A) Solo ChatGPT o similares para preguntar cosas. B) Varias de IA generativa (texto, imágenes, voz). C) NotebookLM u otras donde primero cargo mi información. D) Asistentes con memoria de mí, como Muse, Dot o Grok, o agentes como Hermes.
2. Cuando le pides algo a la IA, ¿cómo lo haces? A) Le pregunto directo y copio la respuesta. B) Le doy contexto antes de preguntar. C) Tengo prompts y procesos guardados que reutilizo. D) Le delego tareas completas y reviso el resultado.
3. ¿La IA conoce tu negocio o tu trabajo? A) No, cada vez empiezo de cero. B) A veces le explico quién soy. C) Tengo documentos o proyectos cargados con mi información. D) Tiene mi contexto permanente y sabe mis pendientes.
4. ¿Has automatizado alguna tarea repetitiva con IA? A) No. B) Lo he intentado, sin constancia. C) Sí, algunas tareas. D) Sí, tengo workflows que corren solos.
5. ¿Tu IA está conectada con tus herramientas (correo, calendario, Instagram, WhatsApp, Drive)? A) No. B) No sabía que se podía. C) Con alguna. D) Con varias, integradas.
6. ¿La IA solo te responde o también ejecuta? A) Solo responde. B) Me ayuda a redactar y pensar. C) Ejecuta pasos con mi aprobación. D) Trabaja en segundo plano y me reporta avances.
7. ¿Usas agentes de IA que hacen tareas por ti? A) No sé qué es un agente. B) He escuchado, no uso. C) Uso uno. D) Tengo un ecosistema de agentes que se coordinan.
8. ¿Cuánto tiempo te ahorra la IA cada semana? A) Nada o casi nada. B) Minutos. C) Horas. D) Días enteros de trabajo.

## Algoritmo de cálculo
- Mayoría de A = Nivel 1; mayoría de B = Nivel 2; mayoría de C = Nivel 3; mayoría de D = Nivel 4.
- Empate entre dos niveles: se asigna el **más bajo** y se indica qué falta para subir al siguiente.
- Se aceptan respuestas en texto libre; quien conduce el diagnóstico las clasifica a la opción equivalente.

## Salida obligatoria
1. Número y nombre del nivel.
2. 2-3 líneas de qué significa ese nivel.
3. Cuál es el siguiente escalón y qué falta para subir.
4. Integraciones sugeridas y 3 casos de uso (SPEC-04).
5. Mensaje listo para enviar su resultado al equipo (SPEC-06).

## Tono
Conversacional, breve, sin vender durante el diagnóstico. Nada de preguntas sobre el negocio, el nicho o la oferta: eso es de la llamada posterior.
