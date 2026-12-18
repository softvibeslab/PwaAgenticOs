# SPEC-09 · Arquitectura del Ecosistema AgenticOS y Metodología 10-80-10

Fuente: mapa mental «Ecosistema AgenticOS» e infografía «Arquitectura del Taller AgenticOS» (compartidos por Roger, 18 dic 2026).

## 1. Pilares del producto
- **01 Cerebro (Knowledge Brain):** ingesta de insumos desestructurados; transcripciones de video y manuales; grafo de conocimiento 3D navegable.
- **02 Experto (AI Business Expert):** motor RAG en español; cita exacta de la nota u origen; verificación de fuente a un solo clic.
- **03 Agentes (AI Task Agents):** Agente Publicitario (ángulos y textos); Agente de Redes Sociales (guiones y carruseles); Agente de Inteligencia de Negocio (vigilancia y mercado).

## 2. Arquitectura MCP y Meta Muse
- **Model Context Protocol (MCP):** estandarización de integración; primitivas Tools, Resources y Prompts; transporte Streamable HTTP y SSE.
- **Infraestructura Meta Muse:** Muse Secure VM (máquina virtual aislada); ejecución de subagentes y tareas cross; conectores nativos para apps. Muse actúa como Host MCP y se comunica vía JSON-RPC.
- **Gobernanza y Regla de Oro:** Motor Sentinel de auditoría continua. **Regla de Oro: los agentes leen y proponen; aprobación humana obligatoria en acciones sensibles.**

## 3. Metodología 10-80-10
- **Primer 10% (Input Humano):** definición de intenciones; contextualización del problema; establecimiento de restricciones.
- **80% (Ejecución Agéntica):** procesamiento orquestado; consulta de APIs y análisis de datos; generación automática de activos.
- **Último 10% (Fine-Tuning):** supervisión crítica y calibración de tono; validación de resultados; reinyectado al siguiente ciclo de diseño.
El humano aporta el 10% de enmarcado y el 10% de calibración; el sistema ejecuta el 80% operativo. Es la forma vendible del circuito delegar → aprobar → ejecutar → evidencia.

## 4. Taller práctico de 90 minutos — «De Chat Pasivo a Sistema Agéntico»
- **Min 0-20 · Mindset:** charla multi-inteligencias; paradigma del amplificador cognitivo; presentación del ciclo 10-80-10.
- **Min 20-35 · Diagnóstico:** escaneo de código QR; diagnóstico empático y retador en 4 preguntas; mapeo de superpoder y fugas de energía.
- **Min 35-75 · Mini-Misiones Iterativas:** Misión 1: Conexión de Meta e Instagram (auditoría de huella digital; Bucle 1: Análisis). Misión 2: Conexión de Google Workspace (agenda y correo; Bucle 2: Trabajo Enfocado). Misión 3: Creación de activo y gestor de tareas (Canva o Lovable + Notion; Bucle 3: Entrega de Activos).
- **Min 75-90 · Consolidación:** Design System personal y Skills; estructuración de 3 loops de delegación; puente hacia la Escalera de Valor.

## 5. Escalera de Valor (comercial)
- **Escalón 0:** Taller y Comunidad Skool.
- **Escalón 1:** Programa Creador AgenticOS.
- **Escalón 2:** Departamento de IA Corporativo (Softvibes).
La narrativa de evolución: Nivel 1 = chat descontextualizado → Nivel 4 = inteligencia en colmena (orquestación corporativa).

## 6. Relación con otros SPECs (distinciones que no deben mezclarse)
- Esta **Escalera de Valor** es la comercial (escalones 0-2). La escalera del diagnóstico (SPEC-02) es de **conciencia en IA** (niveles 1-4: Oráculo, Contexto, Operador, Orquestador); el Nivel 4 de conciencia equivale a la «inteligencia en colmena» de esta narrativa.
- El **diagnóstico del taller** (sección 4, 4 preguntas, incluye superpoder y fugas de energía) es la versión en vivo y profunda; el **diagnóstico digital** (SPEC-02, 8 preguntas) es el filtro previo que llega por el link y la PWA (SPEC-03).
