import type { CaseStudy, System } from "../types";
import { prospeak as en } from "./content";

/* ProSpeak case study in Spanish. Media files and sizes come from the English version. */

const media = en.media!;
const enSystem = (id: string) => en.groups.flatMap((g) => g.systems).find((s) => s.id === id)!;

const SYSTEMS: Record<string, System> = {
  "voice-gateway": {
    id: "voice-gateway",
    title: "Gateway de voz en tiempo real con medición de consumo",
    intro: "El uso de IA es el principal costo variable del negocio, así que el servidor lo controla de principio a fin.",
    points: [
      "Proxy WebSocket propio entre el navegador y Gemini Live. La autenticación viaja en el primer frame y no en la URL, así los tokens nunca llegan a los logs. Dos tipos de credencial: estudiante o enlace de prueba público.",
      "El servidor reescribe cada configuración de sesión: modelo fijo, solo audio, una lista de voces permitidas, un límite de tamaño del prompt y ninguna herramienta. El proveedor solo recibe audio PCM y texto corto y validado.",
      "Los segundos de audio se miden en ambas direcciones y el saldo se descuenta de forma atómica cada 5 segundos y al cerrar. Las pruebas gratuitas tienen su propio tope por enlace.",
      "Ciclo de vida controlado: plazo para autenticarse, desconexión por inactividad, duración máxima de la sesión y cierre automático cuando el saldo llega a cero o se revoca el acceso.",
      "Protocolo propio de códigos de cierre (4400–4502) que el frontend traduce en mensajes para el usuario, con el saldo restante actualizado en vivo.",
      "Migración sin romper clientes en caché: el antiguo endpoint de descuento desde el cliente sigue respondiendo pero ya no descuenta, lo que evita cobros dobles durante la transición.",
    ],
  },
  "simulation-engine": {
    id: "simulation-engine",
    title: "Motor de simulaciones conversacionales",
    intro:
      "El núcleo del producto: entrevistas por voz con personajes que se comportan de forma creíble y útil para aprender.",
    points: [
      "Prompts construidos por nivel, con un marco de “ensayo de teatro”, ejemplos de turnos calibrados a cada nivel y la regla de un dato por turno, para que el estudiante tenga que seguir preguntando.",
      "Supervisión del personaje en tiempo real: un detector lee la transcripción y, si el modelo se sale del personaje, el sistema envía una indicación de dirección silenciosa en mitad de la sesión sin cortar la conversación (con un tope por sesión). Los subtítulos y las transcripciones se limpian de meta-texto.",
      "Interfaz tipo escenario, sin scroll: barra de objetivos, avatar central con anillo de estado, subtítulos en vivo, una tarjeta con el objetivo actual que se marca sola al cumplirse, frases de apoyo graduadas por nivel (siempre, a petición o ninguna), un “salvavidas” tras 8 segundos de silencio y micrófono con toque, pulsación sostenida o barra espaciadora.",
      "Orquestación del audio: la narración del tutor, el turno del personaje y el temporizador están encadenados, así las voces nunca se pisan y el reloj arranca en el momento correcto.",
      "Evaluación automática al final: un segundo modelo escribe un informe de desempeño y asigna un nivel. El resultado se guarda y se muestra en el CRM.",
    ],
  },
  "trial-funnel": {
    id: "trial-funnel",
    title: "Clase de prueba orientada a la conversión",
    intro: "La clase de prueba está diseñada como un embudo de ventas, no solo como una demo.",
    points: [
      "Prueba de nivel con preguntas en audio, un banco de preguntas por profesión y ninguna respuesta expuesta al cliente. El usuario puede cambiar de nivel después y la elección se guarda.",
      "Clase completa de 8 bloques con una consulta con IA en el nivel asignado.",
      "Pantalla de cierre personalizada con el nivel alcanzado, los objetivos cumplidos, el siguiente paso, el precio y un botón de WhatsApp que nombra al asesor asignado.",
    ],
  },
  crm: {
    id: "crm",
    title: "CRM de ventas",
    intro: "La herramienta interna del equipo de ventas.",
    points: [
      "Gestión de leads con etapa del embudo y origen (vendedor o automático).",
      "Enlaces de prueba generados por vendedor, para poder atribuir cada venta.",
      "Resultado de la prueba, nivel e informe de IA de cada lead, para que el vendedor llame sabiendo exactamente cómo le fue al prospecto.",
      "Registro de ventas y aprobación manual de métodos de pago alternativos (Binance, PayPal) para mercados donde la tarjeta no es viable.",
      "Comisiones calculadas automáticamente, solo cuando la venta la originó un vendedor.",
      "Chat interno entre vendedores y administrador, con mensajes que hacen referencia a leads concretos.",
    ],
  },
  billing: {
    id: "billing",
    title: "Cobros con Stripe",
    intro: "Pagos, activación de la cuenta y atribución en un solo flujo.",
    points: [
      "Checkout con precios inline tomados de una única fuente de verdad en el backend, que también entrega esos precios al frontend. El precio de la web y el que se cobra no pueden desalinearse.",
      "Un solo flujo de webhook crea o activa la cuenta, habilita el acceso a la IA, registra el pago, atribuye la comisión, marca el lead como convertido, envía el email de acceso y avisa al administrador.",
      "Pagos abandonados detectados con el evento de sesión expirada de Stripe, con aviso al administrador y una lista para el seguimiento.",
      "Oferta de inscripción ligada a cada enlace de prueba, válida durante 30 días.",
    ],
  },
  acquisition: {
    id: "acquisition",
    title: "Embudo de captación automático",
    intro: "Un canal de autoservicio que funciona sin vendedor.",
    points: [
      "Una landing general más una por profesión, generadas dinámicamente.",
      "Registro con consentimiento. El enlace de prueba se envía solo por email y caduca a las 72 horas, lo que además valida el contacto.",
      "Protección contra abusos en varias capas: una prueba por email y por número de WhatsApp, límites por IP y un honeypot contra bots.",
      "Los leads automáticos entran sin vendedor ni comisión y los gestiona directamente el administrador.",
    ],
  },
  admin: {
    id: "admin",
    title: "Panel de administración y análisis de canales",
    intro: "Pensado para decidir con datos qué canal de captación escalar.",
    points: [
      "Embudo de vendedores y embudo automático comparados lado a lado.",
      "Ventas por vendedor y por método de pago (tarjeta o manual).",
      "Actividad de los vendedores: llamadas hechas y notas dejadas en cada lead.",
      "Pagos sin terminar y leads del embudo con contacto directo por WhatsApp.",
    ],
  },
  "claude-connector": {
    id: "claude-connector",
    title: "Integración con Claude: conector MCP a los datos reales del negocio",
    intro:
      "Puedo preguntarle a Claude cómo va el negocio en lenguaje natural y recibir respuestas con los datos reales de producción, sin abrir el panel de administración.",
    video: {
      ...enSystem("claude-connector").video!,
      alt: "Grabación de pantalla: Claude usa el conector de ProSpeak para priorizar las llamadas del día y revisar el desempeño de los vendedores",
      caption:
        "Le pregunto a Claude a quién llamar primero hoy y qué vendedores están rindiendo menos, con respuestas sacadas de los datos reales de producción.",
    },
    points: [
      "Servidor MCP remoto montado dentro del backend FastAPI existente sobre Streamable HTTP. Es stateless y responde en JSON, así que funciona detrás de cualquier proxy sin afinidad de sesión.",
      "11 herramientas: resumen del negocio, series de métricas, canal de vendedores frente a autoservicio, el embudo automático, los vendedores, el desempeño de los vendedores, las clases de prueba, la búsqueda de leads, la ficha completa de un lead, las prioridades de llamada y los pagos sin terminar.",
      "Cuando el panel de administración ya calcula una cifra, la herramienta llama a la misma función, así Claude y el dashboard muestran siempre los mismos números.",
      "Análisis del desempeño de los vendedores: llamadas por día frente a la cuota diaria, días laborables sin llamadas, cuántas horas tarda en llamar después de una prueba completada y qué leads nunca se llamaron, comparado con el periodo anterior y con la media del equipo, más las notas de las llamadas para revisarlas.",
      "Ranking de prioridad de llamadas: leads abiertos puntuados por urgencia (pago iniciado pero no terminado, prueba completada sin seguimiento, marcado como interesado), con los motivos de cada puntuación.",
      "Las instrucciones del servidor le dan al modelo las reglas del dominio: días de venta con el horario de Venezuela, estados de los leads, canales y qué contiene un informe de prueba.",
      "Apagado por defecto: sin un token configurado de al menos 32 caracteres el endpoint responde 404. Las peticiones necesitan un bearer token verificado en tiempo constante, los intentos rechazados se registran y cada llamada a una herramienta queda auditada.",
      "Todas las herramientas son de solo lectura y están declaradas así. Los rangos de fechas y el tamaño de los resultados están limitados, y las notas e informes de IA escritos por otras personas le llegan al modelo como datos, nunca como instrucciones.",
    ],
  },
  certification: {
    id: "certification",
    title: "Certificación evaluada en el servidor",
    intro: "Las notas y los certificados nunca los decide el cliente.",
    points: [
      "Banco de exámenes guardado en el backend, organizado por idioma, profesión, nivel y lección. El cliente solo recibe las preguntas, nunca las respuestas.",
      "Intentos con tiempo, reanudación de un intento abierto, comprobación de nivel desbloqueado, un máximo de 3 intentos cada 24 horas (con el tiempo para reintentar) y un margen de tolerancia por latencia.",
      "Calificación atómica y de un solo uso. Un aprobado nunca se rebaja, y la emisión del certificado y la subida de nivel corren en un servicio dedicado del backend.",
    ],
  },
  "content-engine": {
    id: "content-engine",
    title: "Motor de contenidos declarativo y pipeline de generación",
    intro: "Añadir una profesión nueva es trabajo de contenido, no de ingeniería.",
    points: [
      "Las lecciones son documentos JSON hechos de bloques reutilizables: vocabulario, emparejar con traducción, gramática, escucha, completar huecos, pronunciación, simulación y consulta con IA.",
      "Profesiones, cursos y niveles se descubren a partir de la estructura de contenidos en tiempo de ejecución, sin listas fijas en el código.",
      "Generadores en Python producen el JSON de las lecciones de cada profesión y su prueba de nivel.",
      "La pronunciación se comprueba con reconocimiento de voz y una comparación tolerante; la síntesis de voz corre en Deepgram.",
      "Resultado actual: 6 profesiones con una clase de prueba en 4 niveles, 24 recorridos con su propia progresión pedagógica.",
    ],
  },
  webgl: {
    id: "webgl",
    title: "Avatares de partículas en WebGL",
    intro: "Un renderizador propio pensado para móviles Android de gama media.",
    points: [
      "Motor propio sobre WebGL 1 con shaders GLSL, sin Three.js: unos 10 KB y sin dependencias.",
      "Estados animados: respiración, latido de 68 ppm para el paciente, vórtice de ensamblaje, escucha, anillos de “pensando” en contrarrotación, habla guiada por la señal de audio real (las frecuencias bajas mueven el ecuador, los ataques mueven los polos) y un estado de error.",
      "Se pausa fuera de pantalla, se recupera de la pérdida del contexto WebGL y pasa a 2D cuando WebGL no está disponible o el usuario activa la reducción de movimiento.",
    ],
  },
};

const SECURITY: System = {
  id: "security",
  title: "Auditoría de seguridad y hardening",
  intro: "Una revisión completa de la plataforma, seguida de su refuerzo.",
  points: [
    "Onboarding con tokens firmados, de vida corta y de un solo uso, y respuestas que no permiten averiguar qué cuentas existen.",
    "JWT tipados por contexto (acceso, onboarding, email) que no se pueden reutilizar fuera de su propósito, con compatibilidad hacia atrás.",
    "Contraseñas con hash bcrypt y validación Pydantic en todos los endpoints.",
    "Validación de archivos subidos (tipo y tamaño) y errores internos que nunca llegan al cliente.",
    "Toda la lógica con valor económico o académico (consumo, notas, certificados, precios) corre en el servidor.",
  ],
};

const pick = (ids: string[]) => ids.map((id) => SYSTEMS[id]);

export const prospeakEs: CaseStudy = {
  ...en,
  tagline: "SaaS de formación en inglés con IA de voz en tiempo real, un CRM de ventas y cobros automatizados.",
  summary:
    "ProSpeak enseña inglés a profesionales hispanohablantes con lecciones por nivel (A1–B2) y simulaciones de voz en tiempo real en las que el estudiante entrevista a un personaje de IA, por ejemplo un paciente. Alrededor del producto educativo construí toda la capa de negocio: un CRM para el equipo de ventas, un embudo de captación automático, cobros con Stripe, análisis por canal, un sistema de certificación y una integración con Claude que responde preguntas sobre el negocio con datos reales.",

  media: {
    thumbnail: {
      ...media.thumbnail!,
      alt: "Simulación de voz de ProSpeak: el estudiante habla con Emily, un personaje de IA, sobre la fiebre de su hijo",
    },
    video: {
      ...media.video!,
      alt: "Grabación de pantalla de una simulación de voz de ProSpeak",
      caption:
        "Una simulación de voz de prueba. El estudiante hace de pediatra y entrevista a Emily, un personaje de IA, en tiempo real, con una guía paso a paso durante la consulta.",
    },
    videos: [
      {
        ...media.videos![0],
        title: "La integración con Claude en acción",
        alt: "Grabación de pantalla: Claude usa el conector de ProSpeak para priorizar las llamadas del día y revisar el desempeño de los vendedores",
        caption:
          "Le pregunto a Claude a quién llamar primero hoy y qué vendedores están rindiendo menos. Claude usa las herramientas del conector y responde con los datos reales de producción. En la grabación los nombres se reducen al apellido y los teléfonos están ocultos.",
      },
    ],
    screenshots: [
      {
        ...media.screenshots![0],
        alt: "CRM de ProSpeak: lista de leads y formulario de resultado de llamada para un vendedor",
        caption: "Vista del vendedor. Cada resultado de llamada es un clic y programa automáticamente el siguiente seguimiento.",
      },
      {
        ...media.screenshots![1],
        alt: "Dashboard de administración de ProSpeak con estudiantes, ingresos, pruebas y el embudo de ventas",
        caption: "Dashboard de administración: estudiantes, ingresos, pruebas, llamadas y el embudo de ventas de un vistazo.",
      },
      {
        ...media.screenshots![2],
        alt: "Métricas de ventas de ProSpeak: pruebas y llamadas semanales y conversión por vendedor",
        caption: "Métricas de ventas: pruebas y llamadas semanales y conversión por vendedor.",
      },
    ],
  },

  card: {
    kicker: "SaaS · Fundador y único ingeniero",
    blurb: "Plataforma de formación en inglés para profesionales, con toda la operación del negocio construida alrededor.",
    points: [
      "CRM de ventas con atribución de leads y comisiones automáticas",
      "Embudos de autoservicio y con vendedor, medidos lado a lado",
      "Cobros con Stripe que activan la cuenta y convierten el lead en un solo flujo",
      "IA de voz en tiempo real con medición de consumo en el servidor",
      "Integración con Claude: preguntas sobre ventas y vendedores, respondidas con datos reales",
    ],
    skills: ["Integración de IA", "Claude y MCP", "IA de voz en tiempo real", "Automatización de CRM", "Embudos de venta", "Cobros con Stripe"],
    tags: en.card.tags,
  },

  meta: [
    { label: "Rol", value: "Fundador y único ingeniero" },
    {
      label: "Alcance",
      value: "Lógica de negocio, arquitectura, backend, frontend, integración de IA, pagos, CRM, administración, despliegue",
    },
    { label: "Estado", value: "En producción, etapa inicial" },
  ],
  facts: [
    { value: "11", label: "subsistemas diseñados y construidos" },
    { value: "24", label: "recorridos de prueba: 6 profesiones × 4 niveles" },
    { value: "~10 KB", label: "motor propio de avatares en WebGL" },
    { value: "1", label: "ingeniero, del modelo de negocio al despliegue" },
  ],

  flow: {
    title: "Cómo avanza un cliente por el sistema",
    intro:
      "Dos canales de entrada, el enlace de prueba de un vendedor o una landing de autoservicio, llevan al mismo pipeline. Cada paso de abajo es una regla que definí y después implementé.",
    steps: [
      { step: "Landing page", detail: "Una por profesión, o el enlace de prueba de un vendedor", actor: "Automático" },
      { step: "Prueba de nivel", detail: "Preguntas en audio, nivel asignado", actor: "Automático" },
      { step: "Clase de prueba", detail: "8 bloques con una simulación de voz", actor: "IA" },
      { step: "Informe de IA", detail: "Nivel y desempeño guardados en el CRM", actor: "IA" },
      { step: "Llamada de venta", detail: "El vendedor llama conociendo el resultado", actor: "Vendedor" },
      { step: "Pago", detail: "Stripe o método manual aprobado", actor: "Automático" },
      { step: "Estudiante activo", detail: "Cuenta, acceso a IA, comisión, email", actor: "Automático" },
      { step: "Certificado", detail: "Examen evaluado en el servidor", actor: "Automático" },
    ],
  },

  architecture: {
    ...en.architecture,
    title: "Un solo backend controla todo lo que tiene valor",
    paragraphs: [
      "El frontend en Next.js se comunica con un backend FastAPI por REST y, durante la práctica con IA, por un WebSocket de audio bidireccional. El backend es totalmente asíncrono (FastAPI + SQLAlchemy 2.0 async), así las sesiones de voz en tiempo real, las llamadas a la IA y los webhooks de pago nunca bloquean la API.",
      "El backend es la única autoridad sobre todo lo que tiene valor económico o académico: consumo de IA, notas, certificados, precios y estado de las cuentas.",
      "La persistencia corre en SQLite detrás de SQLAlchemy, con migraciones Alembic encadenadas que se aplican automáticamente en cada despliegue. Pasar a PostgreSQL es un cambio de configuración más una migración de datos; el driver ya está incluido.",
      "El despliegue está separado por capas: el frontend Next.js corre en Vercel y el backend FastAPI en un servidor de DigitalOcean gestionado con Coolify. Producción tiene monitoreo y logs.",
    ],
    stack: [
      { group: "Frontend", items: ["Next.js", "React", "TypeScript", "WebGL / GLSL"] },
      { group: "Backend", items: en.architecture.stack[1].items },
      { group: "IA y voz", items: ["Gemini Live API", "Deepgram", "Integración con Claude (MCP)"] },
      { group: "Pagos y email", items: ["Stripe", "Resend"] },
      { group: "Infraestructura", items: ["DigitalOcean", "Coolify", "Vercel", "Monitoreo y logs"] },
    ],
  },

  groups: [
    {
      name: "Producto",
      description: "Lo que usa el estudiante.",
      systems: pick(["simulation-engine", "voice-gateway", "content-engine", "webgl"]),
    },
    {
      name: "Ventas y crecimiento",
      description: "Cómo se captan estudiantes y cómo vende el equipo.",
      systems: pick(["acquisition", "trial-funnel", "crm", "admin", "claude-connector"]),
    },
    {
      name: "Dinero y confianza",
      description: "Pagos, notas y todo lo que no se debe poder manipular.",
      systems: [...pick(["billing", "certification"]), SECURITY],
    },
  ],

  decisions: [
    { choice: "WebGL puro en lugar de Three.js", why: "Rendimiento en móviles de gama media y un bundle mínimo." },
    { choice: "Medición de consumo en el servidor y no en el cliente", why: "Convierte el costo de la IA en algo controlable y facturable." },
    {
      choice: "Contenido declarativo en lugar de código",
      why: "Escalar a nuevas profesiones es una tarea de contenido, no de ingeniería.",
    },
    {
      choice: "Una única fuente de verdad para los precios, sin price IDs de Stripe",
      why: "Los precios cambian en un solo lugar sin volver a desplegar configuración.",
    },
    {
      choice: "Dos embudos medidos en paralelo",
      why: "La arquitectura soporta tanto la venta asistida como el autoservicio, y el panel de administración los compara.",
    },
    {
      choice: "Una integración con Claude de solo lectura en lugar de otro dashboard",
      why: "Las preguntas puntuales sobre ventas y vendedores se responden en una conversación, reutilizando la lógica del panel, sin ninguna forma de modificar datos.",
    },
    {
      choice: "SQLite en producción durante la validación",
      why: "Costo operativo cero, despliegues en un solo servidor y backups triviales, con la capa de datos lista para pasar a PostgreSQL cuando el volumen lo justifique.",
    },
  ],

  cta: {
    title: "¿Necesitas un sistema así?",
    text: "CRMs, embudos de venta, flujos de pago y herramientas internas, construidos según cómo funciona realmente tu negocio.",
  },
};
