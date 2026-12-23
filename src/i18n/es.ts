// Textos en español de la página /es/. Los datos (enlaces, imágenes, etiquetas) viven en cada
// componente; aquí solo va lo que cambia de idioma, indexado por el título en inglés.

type Campos = Record<string, string>;

export const proyectos: Record<string, Campos> = {
  "agent-assurance": {
    category: "Seguridad y assurance de LLM",
    highlight: "Metodología y arnés de pruebas de software libre",
    description:
      "Metodología y arnés de pruebas para evaluar la seguridad de agentes y aplicaciones LLM en producción, según el OWASP Top 10 for LLM Applications. Nace de auditorías reales: 5 sondas (errores verbosos, confusión de tipos, fuga del system prompt, integridad de datos, entrada no acotada), un generador de informes listo para el cliente y CI en Python 3.11–3.13. Publicado en PyPI (pip install llm-agent-assurance), con DOI citable: 10.5281/zenodo.24698791.",
    imageAlt: "Informe de seguridad de ejemplo: tabla de hallazgos con severidades y categorías del OWASP LLM Top 10",
    videoLabel: "Grabación de pantalla: se analiza un agente de ejemplo en la terminal y aparece la evidencia del primer hallazgo",
    demoLabel: "Ver un informe de ejemplo",
  },
  "krinoInsight — AI grading platform": {
    title: "krinoInsight — plataforma de corrección con IA",
    category: "IA para educación",
    highlight: "Investigación aplicada y desarrollo con Duoc UC",
    description:
      "Plataforma de IA que ayuda a los docentes a corregir trabajos con las rúbricas de cada asignatura y a devolver retroalimentación útil, con supervisión humana por diseño: ninguna retroalimentación llega al estudiante sin la aprobación del docente. Se desarrolla como proyecto institucional de investigación aplicada con Duoc UC, donde soy el líder técnico, junto a un equipo de docentes de Duoc UC, y sigue en curso. Copresentada en el Festival de Innovación y Futuro UC 2025. Coautor, con el equipo, de la ponencia «Krino Insight: retroalimentación asistida por IA generativa», presentada en el congreso internacional V CIIDES 2026 (UNAB) y seleccionada como capítulo de un libro de la editorial Dykinson (en preparación), y de «IA generativa en la retroalimentación educativa», presentada en SOCHEDI 2026, el XXXVIII Congreso Chileno de Educación en Ingeniería; certificado de ponente en el IV CIIDES 2025. El trabajo del equipo también se presentó en el X Seminario de innovación e investigación en docencia de la UC. Artículo en coautoría en la revista Atenas (nro. 64, 2026); mi contribución: software, curación de datos, validación, recursos y visualización. El código y los detalles internos son privados.",
    demoLabel: "Leer el artículo",
  },
  "6-DoF Pose Estimation for Robotic Bin Picking": {
    title: "Estimación de pose 6-DoF para bin picking robótico",
    category: "Visión por computador y robótica",
    highlight: "Tesis de magíster — UNIR 2026",
    description:
      "Tesis de magíster: pipeline de punta a punta que integra FoundationPose (Transformers, CVPR 2024) frente a la línea base GDR-Net++ en los benchmarks BOP (AUC ADD-S 0,908 en YCB-V y 0,957 en T-LESS; +3,0 y +3,6 pp de Mean AR sobre la línea base), con una Diffusion Policy que genera las trayectorias de agarre. Trabajo posterior a la tesis, todo en simulación: un muestreador destilado de un solo paso (3,9 ms de mediana en un M1) y un pick-and-place con apariencia aleatoria que subió de 36% a 92% (sin distractores). Más de 300 pruebas, intervalos de confianza bootstrap al 95% publicados como paquete en PyPI (bop-bootstrap-ci) y matemática de grupos de Lie (SE(3)/SO(3)). Archivado con DOI 10.5281/zenodo.24719056.",
    imageAlt: "Encabezado del panel de la tesis con las métricas clave: AUC ADD-S 0,908, +3,0 pp sobre GDR-Net++ y ciclo completo de 6,29 s",
    videoLabel: "Repetición 3D de una grabación de CoppeliaSim: el brazo toma un cubo de entre otras piezas y lo deja en la zona de depósito",
    demoLabel: "Panel de resultados en vivo",
  },
  "AI Code Reviewer": {
    category: "IA para educación",
    highlight: "Software libre · demo en vivo · EN/ES · 77 pruebas",
    description:
      "Aplicación web que corrige código de estudiantes con una rúbrica usando Google Gemini: recibe un repositorio de GitHub o un archivo ZIP y devuelve puntajes por criterio, retroalimentación accionable y una nota final, exportable a PDF. La demo pública funciona sin clave de API y muestra un informe de ejemplo.",
    imageAlt: "Informe de evaluación de ejemplo: puntaje 75/100, nota 5,1 en la escala chilena de 1,0 a 7,0 y retroalimentación por criterio",
    videoLabel: "Grabación de pantalla: se elige una entrega, se lee el informe de ejemplo por criterio y se edita",
    demoLabel: "Demo en vivo",
  },
  "Duckietown DB21-J4 — modernized autonomy stack": {
    title: "Duckietown DB21-J4 — stack de autonomía modernizado",
    category: "Robótica e IA en el borde",
    highlight: "Duckiebot autónomo en una Jetson Nano",
    description:
      "Stack de autonomía moderno para un Duckiebot sobre una Jetson Nano sin soporte (JetPack 4.6 / Python 3.6): detección de objetos con YOLO26 entrenada fuera del robot y desplegada con TensorRT (mAP50 0,937), seguimiento de carril con visión clásica para reservar la GPU a una sola red, planificación de ruta en dos capas (reactiva + A*/BFS), monitoreo de salud, un controlador de motores nativo para Jetson y un entorno Gymnasium + PPO. 404 pruebas y simulación sin el robot.",
    imageAlt: "Misión simulada: el robot frena ante un pato en el carril, junto a su velocidad, la ruta y la imagen de su cámara",
    videoLabel: "Simulación: el robot sigue el carril, frena ante un pato, continúa y pasa tres intersecciones",
    demoLabel: "Probar el detector",
  },
  "Conversational clinical triage & waitlist": {
    title: "Triage clínico conversacional y lista de espera",
    category: "IA conversacional · Salud",
    highlight: "Proyecto para cliente — demo con datos sintéticos",
    description:
      "Canal de acceso preferente para una consulta médica de especialidad: un chat de triage con LLM (web y WhatsApp) que detecta señales de alerta, un panel de revisión para la matrona con el nivel de prioridad explicado, una lista de espera que ofrece en tiempo real las horas liberadas a los siguientes pacientes, e indicadores como la tasa de captación. Privacidad por diseño: versionado del consentimiento, rectificación de datos y registro de accesos.",
  },
  "3D animated video generator": {
    title: "Generador de video animado en 3D",
    category: "Video generativo",
    highlight: "Guion → cortometraje animado completo",
    description:
      "Pipeline que convierte un guion en JSON en un cortometraje animado completo con Veo 3.1 a través de la API de Runway: una hoja de personaje fija los fotogramas clave y cada fotograma clave fija su clip, de modo que el mismo personaje se mantiene de principio a fin. Estimación de costos antes de gastar, generación con caché y montaje con FFmpeg. Usado para videos de capacitación corporativa en la industria.",
  },
  "Chilean Sign Language + Canal 13": {
    title: "Lengua de Señas Chilena + Canal 13",
    category: "Visión por computador y PLN",
    highlight: "Colaboración entre academia e industria",
    description:
      "Prototipo para generar avatares de apariencia humana realista que traducen a Lengua de Señas Chilena en transmisiones de televisión. Colaboración entre Duoc UC y Canal 13 para mejorar la accesibilidad de la programación. El equipo ganó el premio al favorito del público en el Demo Day de Duoc UC.",
  },
  "Fjordwatch: early warning for salmon farms": {
    title: "Fjordwatch: alerta temprana para centros de salmón",
    category: "IA para industrias reguladas",
    highlight: "Código abierto · panel en vivo · API REST y servidor MCP",
    description:
      "Pronóstico a siete días de la temperatura del mar en cinco zonas de cultivo del sur de Chile, y el oxígeno que necesitará el salmón a esa temperatura. Una tarea diaria compara modelos estadísticos con Chronos-3, un modelo de series de tiempo ya entrenado, en fechas pasadas que no han visto, y publica el error medido: entre 8 y 13 % menos que suponer que nada cambia. Incluye bandas de incertidumbre conformales, revisión de archivos de sensores, Docker y un servidor MCP para agentes de IA. Todavía no se ha probado en un centro. Nació de mi tesis de máster de 2021 sobre el modelo CROCO-OCEAN, cuyo error de datos se explica en el repositorio.",
    imageAlt: "Ilustración 3D de una jaula de salmones vista bajo el agua, con sensores a 5 y 10 metros",
    videoLabel: "Ilustración 3D de una jaula de salmones y, después, el pronóstico de temperatura a siete días del seno de Reloncaví",
    demoLabel: "Panel en vivo",
  },
  ChatPDFGio: {
    category: "RAG y LLM",
    highlight: "RAG full-stack · responde citando sus fuentes · 49 pruebas",
    description:
      "Conversa con PDF, documentos Word, presentaciones y audio. Las respuestas se construyen con los pasajes recuperados y citan las páginas de donde salieron. Backend en FastAPI con los SDK actuales de OpenAI y Pinecone, cliente en Streamlit, Docker y un backend local que ejecuta todo el pipeline sin conexión.",
    imageAlt: "Demo de recuperación en el navegador: una pregunta con los pasajes del documento que la responden, ordenados",
    videoLabel: "Grabación de pantalla: se indexa el documento de ejemplo, se hace una pregunta y aparecen los pasajes ordenados",
    demoLabel: "Demo de recuperación en el navegador",
  },
  "Guitar practice app (Rocksmith cable)": {
    title: "App para practicar guitarra (cable Rocksmith)",
    category: "Audio y DSP en tiempo real",
    highlight: "Proyecto personal de software libre",
    description:
      "Software libre para practicar guitarra en macOS: detección de tono en tiempo real desde el cable Rocksmith Real Tone, afinador y monitor del diapasón, ejercicios monofónicos (escalas, arpegios, intervalos, lectura) evaluados en nota, afinación y tempo, y un carril para tocar sobre la pieza en un escenario 3D generado por completo con código. Núcleo de audio en Python, amplificador en Rust e interfaz en React 19 y three.js.",
    imageAlt: "Valle nocturno en 3D con seis cuerdas de colores y fichas numeradas que se acercan a la línea donde se tocan",
    videoLabel: "El escenario 3D durante una pasada del guitarrista sintético: las notas bajan por las cuerdas y lanzan chispas al acertarlas",
  },
  "Mining QA Pipelines at Alaya": {
    title: "Pipelines de QA para minería en Alaya",
    category: "Ciencia de datos y MLOps",
    highlight: "ML en producción en la industria minera",
    description:
      "Lideré el desarrollo de pipelines de evaluación de modelos de QA para operaciones mineras con el framework Kedro. Construí bases de datos robustas, el empaquetado para despliegue y la optimización de modelos, e integré IA generativa para aumentar el valor de la solución.",
  },
};

export const propuesta: Record<string, Campos> = {
  "LLM Security & Assurance": {
    title: "Seguridad y assurance de LLM",
    description:
      "Auditorías y red teaming de agentes y aplicaciones LLM según el OWASP Top 10 for LLM Applications y el NIST AI RMF: prompt injection, fuga del system prompt, agencia excesiva, consumo no acotado. Informes listos para el cliente, respaldados por un arnés de pruebas reproducible.",
  },
  "LLMs, Agents & Generative AI": {
    title: "LLM, agentes e IA generativa",
    description:
      "Construyo aplicaciones con LLM, agentes de IA autónomos con el protocolo MCP y sistemas RAG con búsqueda vectorial (Pinecone, Weaviate, pgvector) que responden citando sus fuentes. De punta a punta, desde el diseño de prompts hasta el despliegue en producción. También desarrollo a diario con agentes de programación (Claude Code CLI, subagentes, herramientas MCP), con pruebas automatizadas y revisión de código.",
  },
  "Computer Vision & NLP": {
    title: "Visión por computador y PLN",
    description:
      "Estimación de pose 6-DoF con Transformers y modelos de difusión para bin picking robótico, y detección de objetos en tiempo real desplegada en hardware de borde (YOLO26 con TensorRT en una Jetson Nano). Pipelines de PLN para recuperación y respuesta a preguntas sobre documentos.",
  },
  "Data Engineering & MLOps": {
    title: "Ingeniería de datos y MLOps",
    description:
      "Pipelines de ML modulares y reproducibles con Kedro y Apache Airflow. Arquitectura limpia, despliegues en contenedores e infraestructura escalable, del prototipo a producción.",
  },
  "AI for Education & Research": {
    title: "IA para educación e investigación",
    description:
      "Líder técnico de krinoInsight, un proyecto institucional de Duoc UC: IA generativa que ayuda a los docentes a corregir, con cada retroalimentación aprobada por ellos. Investigación en IA aplicada, diseño instruccional y herramientas educativas con IA.",
  },
  "Client-Facing Delivery": {
    title: "Entrega de cara al cliente",
    description:
      "Trabajo forward-deployed: levantar el problema con el equipo del cliente, prototipar rápido y llevar el sistema hasta producción en su propio entorno. Años de consultoría para clientes de minería, manufactura y medio ambiente, informes escritos para lectores técnicos y no técnicos, y capacitación corporativa en IA para los equipos que operan lo construido.",
  },
};

export const experiencia: Record<string, Campos> = {
  "AI Engineer — LLM Security & Assurance (Independent)": {
    title: "AI Engineer — Seguridad y assurance de LLM (independiente)",
    company: "Chile, remoto",
    description:
      "Auditorías de seguridad a agentes y aplicaciones conversacionales LLM en producción para empresas chilenas (turismo, retail, RR.HH., salud dental, servicios), según el OWASP Top 10 for LLM Applications y el NIST AI RMF. Cada informe entrega evidencia reproducible y una corrección concreta por hallazgo. También construyo productos de IA para clientes: triage clínico conversacional y pipelines de video generativo.",
  },
  "University Professor & Applied Researcher": {
    title: "Docente universitario e investigador aplicado",
    description:
      "Docencia en Machine Learning, Deep Learning, Big Data y Blockchain. Líder técnico de krinoInsight, una plataforma de corrección con IA desarrollada como proyecto institucional de investigación aplicada con Duoc UC. Como complemento a la docencia, diseño instruccional de maletas didácticas completas junto a docentes codiseñadores (cuatro asignaturas en el segundo semestre de 2026). Proyecto de avatares de Lengua de Señas Chilena (Duoc UC con Canal 13). Construí un stack de autonomía modernizado para el programa de robótica Duckietown. Material de las asignaturas publicado como repositorios abiertos en GitHub; tutor y autor de plantillas en hackathons de IA (Congreso Social UC 2026, hackathon de salud de Duoc UC 2025); talleres prácticos de agentes de IA para la red de bibliotecas.",
  },
  "Data Engineer": {
    company: "MTsolutions — Your Smart Factory, remoto",
    description:
      "Construyo y mantengo, como parte del equipo, la infraestructura de datos detrás de productos IIoT para manufactura usados en Latinoamérica: pipelines con Apache Airflow, tableros y reportes de producción.",
  },
  "Data Scientist": {
    description:
      "Consultoría en ciencia de datos para la industria minera: trazabilidad y evaluación de modelos de QA, construidas como pipelines reproducibles con Kedro. Modelos supervisados para la optimización de procesos de cobre lograron un aumento de ~10% en la tasa de recuperación del mineral. Diseñé las bases de datos que los sostienen, empaqueté y desplegué los modelos como servicios Flask e incorporé IA generativa en soluciones para clientes.",
  },
  "Development Engineer — Data Science & IT Lead": {
    title: "Development Engineer — Ciencia de datos y líder de TI",
    description:
      "Lideré la tecnología de una consultora ambiental, donde me formé en ciencia de datos. Automaticé la captura y la reportería de datos ambientales, integré los sistemas y las fuentes de datos de la empresa, y construí detección de anomalías en series temporales para un sistema de alerta temprana (~10% de mejora en eficiencia operacional). Lideré proyectos ágiles con 95% de entregas a tiempo e impulsé la I+D en IA para una startup de tecnología ambiental.",
  },
  "Continuous Improvement Engineer": {
    title: "Ingeniero de mejora continua",
    description:
      "Filosofía Kaizen, Lean Manufacturing, automatización electrónica, TPM y 5S en procesos de manufactura metalmecánica.",
  },
};

export const titulos: Record<string, Campos> = {
  "MSc Mathematical Engineering & Computation": {
    title: "Magíster en Ingeniería Matemática y Computación",
    note: "Tesis: estimación de pose 6-DoF con Transformers y modelos de difusión para bin picking robótico",
  },
  "MSc Artificial Intelligence": {
    title: "Magíster en Inteligencia Artificial",
    note: "Tesis: prototipo experimental de IA para modelos biogeoquímicos",
  },
  "Mechatronics Engineering": {
    title: "Ingeniería en Mecatrónica",
    note: "Electrónica, automatización, robótica y sistemas de control",
  },
};

export const certificaciones: Record<string, Campos> = {
  "AstroLab Seminar: Applied Forums in Astronomy & Astrophysics": {
    name: "Seminario AstroLab: Foros Aplicados en Astronomía y Astrofísica",
  },
  "Applied Research & Innovation Diploma": {
    name: "Diplomado en Investigación Aplicada e Innovación",
    issuer: "Duoc UC (110 h, nota 7,0/7,0)",
  },
};

export const publicaciones: Record<string, Campos> = {
  "IA Generativa en la Retroalimentación Educativa: Transformación Académica mediante Evaluación Adaptativa Potenciada por IA": {
    venue: "Atenas, nro. 64, e10697 · artículo de revista",
  },
  "Krino Insight: retroalimentación asistida por IA generativa": {
    venue: "V CIIDES 2026, Universidad Andrés Bello · seleccionada como capítulo de un libro de la editorial Dykinson",
  },
  "IA generativa en la retroalimentación educativa": {
    venue: "SOCHEDI 2026, XXXVIII Congreso Chileno de Educación en Ingeniería, Universidad Católica de Temuco",
  },
};

/** Aplica las traducciones a una lista de datos; la clave es el campo en inglés indicado. */
export function traducir<T extends Record<string, unknown>>(lista: T[], mapa: Record<string, Campos>, clave: keyof T): T[] {
  return lista.map(item => ({ ...item, ...(mapa[String(item[clave])] ?? {}) }));
}

/** "Jun 2026 — Present" → "Jun 2026 — Presente" */
export const periodo = (texto: string) =>
  texto.replace("Present", "Presente").replace(/\bJan\b/g, "Ene");
