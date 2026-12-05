import type { Locale } from "./i18n";

/*
  Interface text in the three languages of the site.
  Project content (case studies) lives in app/work/<slug>/content.<lang>.ts.
  English is the reference: Italian and Spanish must have exactly the same keys (TypeScript checks it).
*/

const en = {
  meta: {
    title: "Luigi Straccia | Software & Data Engineering",
    description:
      "Full-stack engineer building CRMs, sales funnels, Stripe billing, AI automation and custom MCP connectors for Claude, designed around how the business works.",
    ogLocale: "en_US",
  },
  nav: {
    work: "Work",
    about: "About",
    ai: "AI",
    contact: "Contact",
    home: "LMPS.dev home",
    language: "Language",
  },
  footer: { tagline: "Software & data engineering" },
  contact: {
    upwork: "Hire me on Upwork",
    whatsapp: "Message on WhatsApp",
    email: "Email",
    whatsappText: "Hi Luigi, I visited lmps.dev and I would like to talk about a project.",
  },
  hero: {
    kicker: "Luigi Straccia · Software, data & AI engineer",
    titleA: "I build business software, data pipelines",
    titleB: "and the AI that connects them.",
    intro:
      "CRMs, sales funnels and streaming data platforms, with custom MCP connectors that let Claude work directly with your business data. Designed around how the business works and built end to end.",
    other: "Or tell me about your project",
  },
  doors: {
    software: {
      label: "Business software & AI",
      text: "CRMs, sales funnels, payments and real-time AI, with Claude connected to live business data.",
      featured: "ProSpeak",
    },
    data: {
      label: "Data engineering",
      text: "Streaming pipelines, data lakes and warehouse models that turn raw events into reporting tables.",
      featured: "Aviation telemetry pipeline",
    },
  },
  showcase: {
    software: { label: "Software & AI", project: "ProSpeak" },
    data: { label: "Data", project: "Aviation pipeline" },
  },
  work: {
    label: "Work",
    title: "Projects",
    areas: "Work areas",
    read: "Read case study",
  },
  categories: {
    software: { label: "Software Development", short: "Software", empty: "Projects coming soon." },
    data: {
      label: "Data Engineering",
      short: "Data",
      empty: "Pipelines, data modelling and analytics projects. In preparation.",
    },
  },
  about: {
    label: "About",
    title: "I learned the business before I wrote the code.",
    p1: "Before I moved into engineering, I spent five years in B2B sales, sales training and customer operations, working in Salesforce and Zoho every day. At a New York funding company I trained a 45-person outbound team, wrote its first sales playbook and cut new-agent ramp-up from six weeks to three.",
    p2: "That is where my software starts: who owns a lead, when a commission is earned, what happens when a payment is abandoned, what a manager needs to see at the end of the day. I define those rules first, then build software that enforces them.",
    p3: "Today I run ProSpeak, an EdTech business I planned, coded and launched myself, from the platform to the cold-call scripts the sales team works with.",
    focus: "Focus",
    focusValue: "CRMs, sales funnels, billing, data pipelines, AI automation, custom MCP connectors",
    stack: "Main stack",
    also: "Also work with",
    based: "Based in",
    basedValue: "Bogotá, Colombia",
  },
  ai: {
    label: "How I work with AI",
    title: "AI makes me faster. The decisions stay with me.",
    intro:
      "I use AI every day to write and refactor code faster. It is a tool in my hands, not the engineer on the project: I know what every part of my code does and why it is there.",
    items: [
      {
        title: "I understand every line",
        text: "AI drafts code; I review every change before it goes in. I can explain any part of my projects: why a table is modelled that way, how a payment webhook is verified, what happens to a request from the browser to the database.",
      },
      {
        title: "Security is not delegated",
        text: "Authentication, permissions, secrets, payment flows and personal data are designed and checked by me. AI can suggest an approach; I decide whether it is safe enough to ship.",
      },
      {
        title: "I own the commits",
        text: "AI tools do not commit or deploy. I decide what goes into the repository, write the commits and release to production myself, so I always know what is running and why.",
      },
      {
        title: "Built before it was easy",
        text: "I started ProSpeak with Gemini, when AI coding tools were far less reliable than they are now. Getting real-time voice AI, Stripe billing and a sales CRM into production meant debugging and rewriting until I understood every piece. Today I work with Claude, and the architecture is still mine.",
      },
    ],
  },
  contactSection: {
    label: "Contact",
    title: "Have a process that should be a system?",
    intro: "Tell me how your business runs today and where it is losing time or sales.",
    introUpwork:
      "Tell me how your business runs today and where it is losing time or sales. Invite me to your job on Upwork and we can start there.",
  },
  caseStudy: {
    caseStudy: "Case study",
    contents: "Contents",
    contentsTitle: "What you will find here",
    sections: "Sections",
    systems: "Systems",
    inAction: "In action",
    seeIt: "See it working",
    flow: "The flow",
    architecture: "Architecture",
    built: "What I designed and built",
    tradeoffs: "Engineering trade-offs",
    decisions: "Decisions",
    groupedDefault: "Grouped by the part of the business they serve.",
    workWithMe: "Work with me",
    watchDemo: "Watch the demo",
    backToContents: "Back to contents",
  },
  notFound: {
    title: "This page does not exist.",
    text: "The link may be old, or the page may have moved.",
    back: "Back to home",
  },
  ava: {
    talk: "Talk with Ava",
    hint: "Luigi's AI voice assistant",
    subtitle: "Luigi's voice assistant",
    openAria: "Talk with Ava, Luigi's voice assistant",
    minimise: "Minimise",
    connecting: "Connecting…",
    speaking: "Speaking",
    listening: "Listening",
    idle: "Ask me about Luigi's work",
    limit: "You've reached today's limit of conversations with Ava. Come back tomorrow, or reach Luigi directly.",
    goContact: "Go to contact",
    mute: "Mute microphone",
    unmute: "Unmute microphone",
    end: "End",
    note: "Voice conversation, uses your microphone. Ava can open projects on this page while you talk.",
    micError: "Ava needs microphone access to talk with you.",
    connectError: "Could not connect. Please try again.",
  },
};

export type Dictionary = typeof en;

const it: Dictionary = {
  meta: {
    title: "Luigi Straccia | Sviluppo software e data engineering",
    description:
      "Sviluppatore full-stack: CRM, funnel di vendita, pagamenti con Stripe, automazione con l'IA e connettori MCP personalizzati per Claude, progettati attorno al funzionamento dell'azienda.",
    ogLocale: "it_IT",
  },
  nav: {
    work: "Progetti",
    about: "Chi sono",
    ai: "IA",
    contact: "Contatti",
    home: "Home di LMPS.dev",
    language: "Lingua",
  },
  footer: { tagline: "Sviluppo software e data engineering" },
  contact: {
    upwork: "Assumimi su Upwork",
    whatsapp: "Scrivimi su WhatsApp",
    email: "Email",
    whatsappText: "Ciao Luigi, ho visitato lmps.dev e vorrei parlarti di un progetto.",
  },
  hero: {
    kicker: "Luigi Straccia · Software, dati e IA",
    titleA: "Sviluppo software aziendale, pipeline di dati",
    titleB: "e l'IA che li collega.",
    intro:
      "CRM, funnel di vendita e piattaforme di dati in streaming, con connettori MCP personalizzati che permettono a Claude di lavorare direttamente con i dati della tua azienda. Progettati attorno a come funziona il business e sviluppati dall'inizio alla fine.",
    other: "Oppure raccontami il tuo progetto",
  },
  doors: {
    software: {
      label: "Software aziendale e IA",
      text: "CRM, funnel di vendita, pagamenti e IA in tempo reale, con Claude collegato ai dati reali dell'azienda.",
      featured: "ProSpeak",
    },
    data: {
      label: "Data engineering",
      text: "Pipeline in streaming, data lake e modelli di data warehouse che trasformano eventi grezzi in tabelle per la reportistica.",
      featured: "Pipeline di telemetria aeronautica",
    },
  },
  showcase: {
    software: { label: "Software e IA", project: "ProSpeak" },
    data: { label: "Dati", project: "Pipeline aeronautica" },
  },
  work: {
    label: "Progetti",
    title: "Progetti",
    areas: "Aree di lavoro",
    read: "Leggi il caso di studio",
  },
  categories: {
    software: { label: "Sviluppo software", short: "Software", empty: "Progetti in arrivo." },
    data: {
      label: "Data engineering",
      short: "Dati",
      empty: "Progetti di pipeline, modellazione dei dati e analisi. In preparazione.",
    },
  },
  about: {
    label: "Chi sono",
    title: "Ho conosciuto il business prima di scrivere il codice.",
    p1: "Prima di passare allo sviluppo ho lavorato cinque anni nelle vendite B2B, nella formazione commerciale e nelle operations, usando ogni giorno Salesforce e Zoho. In una società di finanziamenti di New York ho formato un team commerciale di 45 persone, ho scritto il suo primo manuale di vendita e ho ridotto da sei a tre settimane il tempo di inserimento dei nuovi agenti.",
    p2: "Il mio software parte da lì: a chi appartiene un lead, quando matura una provvigione, cosa succede quando un pagamento viene abbandonato, cosa deve vedere un responsabile a fine giornata. Prima definisco queste regole, poi scrivo il software che le applica.",
    p3: "Oggi gestisco ProSpeak, un'attività EdTech che ho pianificato, sviluppato e lanciato da solo, dalla piattaforma agli script di vendita telefonica che usa il team commerciale.",
    focus: "Ambiti",
    focusValue: "CRM, funnel di vendita, fatturazione, pipeline di dati, automazione con l'IA, connettori MCP personalizzati",
    stack: "Stack principale",
    also: "Lavoro anche con",
    based: "Dove mi trovo",
    basedValue: "Colli del Tronto (AP), Italia",
  },
  ai: {
    label: "Come lavoro con l'IA",
    title: "L'IA mi rende più veloce. Le decisioni restano mie.",
    intro:
      "Uso l'IA ogni giorno per scrivere e riorganizzare il codice più velocemente. È uno strumento nelle mie mani, non lo sviluppatore del progetto: so cosa fa ogni parte del mio codice e perché è lì.",
    items: [
      {
        title: "Capisco ogni riga",
        text: "L'IA scrive una prima bozza; io rivedo ogni modifica prima che entri nel progetto. So spiegare qualsiasi parte dei miei progetti: perché una tabella è modellata in un certo modo, come viene verificato un webhook di pagamento, cosa succede a una richiesta dal browser al database.",
      },
      {
        title: "La sicurezza non si delega",
        text: "Autenticazione, permessi, segreti, flussi di pagamento e dati personali li progetto e li verifico io. L'IA può suggerire un approccio; sono io a decidere se è abbastanza sicuro da andare in produzione.",
      },
      {
        title: "I commit sono miei",
        text: "Gli strumenti di IA non fanno commit né deploy. Decido io cosa entra nel repository, scrivo i commit e rilascio in produzione personalmente, così so sempre cosa è in esecuzione e perché.",
      },
      {
        title: "Costruito quando non era facile",
        text: "Ho iniziato ProSpeak con Gemini, quando gli strumenti di IA per il codice erano molto meno affidabili di oggi. Portare in produzione IA vocale in tempo reale, pagamenti con Stripe e un CRM commerciale ha significato correggere e riscrivere finché non ho capito ogni pezzo. Oggi lavoro con Claude, e l'architettura resta mia.",
      },
    ],
  },
  contactSection: {
    label: "Contatti",
    title: "Hai un processo che dovrebbe diventare un sistema?",
    intro: "Raccontami come funziona oggi la tua azienda e dove sta perdendo tempo o vendite.",
    introUpwork:
      "Raccontami come funziona oggi la tua azienda e dove sta perdendo tempo o vendite. Invitami al tuo progetto su Upwork e partiamo da lì.",
  },
  caseStudy: {
    caseStudy: "Caso di studio",
    contents: "Indice",
    contentsTitle: "Cosa trovi in questa pagina",
    sections: "Sezioni",
    systems: "Sistemi",
    inAction: "In azione",
    seeIt: "Guardalo in funzione",
    flow: "Il flusso",
    architecture: "Architettura",
    built: "Cosa ho progettato e sviluppato",
    tradeoffs: "Scelte tecniche",
    decisions: "Decisioni",
    groupedDefault: "Raggruppati per area dell'azienda che servono.",
    workWithMe: "Lavoriamo insieme",
    watchDemo: "Guarda la demo",
    backToContents: "Torna all'indice",
  },
  notFound: {
    title: "Questa pagina non esiste.",
    text: "Il link potrebbe essere vecchio, oppure la pagina è stata spostata.",
    back: "Torna alla home",
  },
  ava: {
    talk: "Parla con Ava",
    hint: "L'assistente vocale IA di Luigi",
    subtitle: "Assistente vocale di Luigi",
    openAria: "Parla con Ava, l'assistente vocale di Luigi",
    minimise: "Riduci",
    connecting: "Connessione…",
    speaking: "Sta parlando",
    listening: "In ascolto",
    idle: "Chiedimi del lavoro di Luigi",
    limit: "Hai raggiunto il limite di conversazioni con Ava per oggi. Torna domani, oppure contatta Luigi direttamente.",
    goContact: "Vai ai contatti",
    mute: "Disattiva microfono",
    unmute: "Attiva microfono",
    end: "Termina",
    note: "Conversazione vocale, usa il tuo microfono. Mentre parli, Ava può aprire i progetti in questa pagina.",
    micError: "Ava ha bisogno dell'accesso al microfono per parlare con te.",
    connectError: "Connessione non riuscita. Riprova.",
  },
};

const es: Dictionary = {
  meta: {
    title: "Luigi Straccia | Desarrollo de software e ingeniería de datos",
    description:
      "Ingeniero full-stack: CRMs, embudos de venta, cobros con Stripe, automatización con IA y conectores MCP a medida para Claude, diseñados según cómo funciona el negocio.",
    ogLocale: "es_ES",
  },
  nav: {
    work: "Proyectos",
    about: "Sobre mí",
    ai: "IA",
    contact: "Contacto",
    home: "Inicio de LMPS.dev",
    language: "Idioma",
  },
  footer: { tagline: "Desarrollo de software e ingeniería de datos" },
  contact: {
    upwork: "Contrátame en Upwork",
    whatsapp: "Escríbeme por WhatsApp",
    email: "Email",
    whatsappText: "Hola Luigi, visité lmps.dev y me gustaría hablar de un proyecto.",
  },
  hero: {
    kicker: "Luigi Straccia · Software, datos e IA",
    titleA: "Construyo software de negocio, pipelines de datos",
    titleB: "y la IA que los conecta.",
    intro:
      "CRMs, embudos de venta y plataformas de datos en streaming, con conectores MCP a medida que permiten a Claude trabajar directamente con los datos de tu negocio. Diseñados según cómo funciona el negocio y construidos de principio a fin.",
    other: "O cuéntame tu proyecto",
  },
  doors: {
    software: {
      label: "Software de negocio e IA",
      text: "CRMs, embudos de venta, pagos e IA en tiempo real, con Claude conectado a los datos reales del negocio.",
      featured: "ProSpeak",
    },
    data: {
      label: "Ingeniería de datos",
      text: "Pipelines en streaming, data lakes y modelos de data warehouse que convierten eventos en bruto en tablas para reportes.",
      featured: "Pipeline de telemetría aérea",
    },
  },
  showcase: {
    software: { label: "Software e IA", project: "ProSpeak" },
    data: { label: "Datos", project: "Pipeline aérea" },
  },
  work: {
    label: "Proyectos",
    title: "Proyectos",
    areas: "Áreas de trabajo",
    read: "Ver caso de estudio",
  },
  categories: {
    software: { label: "Desarrollo de software", short: "Software", empty: "Próximamente más proyectos." },
    data: {
      label: "Ingeniería de datos",
      short: "Datos",
      empty: "Proyectos de pipelines, modelado de datos y analítica. En preparación.",
    },
  },
  about: {
    label: "Sobre mí",
    title: "Aprendí el negocio antes de escribir el código.",
    p1: "Antes de dedicarme a la ingeniería pasé cinco años en ventas B2B, formación comercial y operaciones de clientes, trabajando a diario con Salesforce y Zoho. En una empresa de financiamiento de Nueva York formé a un equipo de ventas de 45 personas, escribí su primer manual de ventas y reduje de seis a tres semanas el tiempo de arranque de los nuevos agentes.",
    p2: "Ahí empieza mi software: a quién pertenece un lead, cuándo se gana una comisión, qué pasa cuando se abandona un pago, qué necesita ver un gerente al final del día. Primero defino esas reglas y después construyo el software que las cumple.",
    p3: "Hoy dirijo ProSpeak, un negocio EdTech que planifiqué, programé y lancé yo mismo, desde la plataforma hasta los guiones de llamadas en frío con los que trabaja el equipo de ventas.",
    focus: "Enfoque",
    focusValue: "CRMs, embudos de venta, cobros, pipelines de datos, automatización con IA, conectores MCP a medida",
    stack: "Stack principal",
    also: "También trabajo con",
    based: "Ubicación",
    basedValue: "Bogotá, Colombia",
  },
  ai: {
    label: "Cómo trabajo con IA",
    title: "La IA me hace más rápido. Las decisiones siguen siendo mías.",
    intro:
      "Uso IA todos los días para escribir y refactorizar código más rápido. Es una herramienta en mis manos, no el ingeniero del proyecto: sé qué hace cada parte de mi código y por qué está ahí.",
    items: [
      {
        title: "Entiendo cada línea",
        text: "La IA escribe un primer borrador; yo reviso cada cambio antes de que entre. Puedo explicar cualquier parte de mis proyectos: por qué una tabla está modelada así, cómo se verifica un webhook de pago, qué le pasa a una petición desde el navegador hasta la base de datos.",
      },
      {
        title: "La seguridad no se delega",
        text: "La autenticación, los permisos, los secretos, los flujos de pago y los datos personales los diseño y los reviso yo. La IA puede sugerir un enfoque; yo decido si es lo bastante seguro para producción.",
      },
      {
        title: "Los commits son míos",
        text: "Las herramientas de IA no hacen commits ni despliegues. Yo decido qué entra al repositorio, escribo los commits y publico en producción, así siempre sé qué está corriendo y por qué.",
      },
      {
        title: "Construido cuando no era fácil",
        text: "Empecé ProSpeak con Gemini, cuando las herramientas de IA para programar eran mucho menos fiables que hoy. Llevar a producción IA de voz en tiempo real, cobros con Stripe y un CRM de ventas significó depurar y reescribir hasta entender cada pieza. Hoy trabajo con Claude, y la arquitectura sigue siendo mía.",
      },
    ],
  },
  contactSection: {
    label: "Contacto",
    title: "¿Tienes un proceso que debería ser un sistema?",
    intro: "Cuéntame cómo funciona hoy tu negocio y dónde está perdiendo tiempo o ventas.",
    introUpwork:
      "Cuéntame cómo funciona hoy tu negocio y dónde está perdiendo tiempo o ventas. Invítame a tu proyecto en Upwork y empezamos por ahí.",
  },
  caseStudy: {
    caseStudy: "Caso de estudio",
    contents: "Contenido",
    contentsTitle: "Qué vas a encontrar aquí",
    sections: "Secciones",
    systems: "Sistemas",
    inAction: "En acción",
    seeIt: "Míralo funcionando",
    flow: "El flujo",
    architecture: "Arquitectura",
    built: "Qué diseñé y construí",
    tradeoffs: "Decisiones técnicas",
    decisions: "Decisiones",
    groupedDefault: "Agrupados según la parte del negocio a la que sirven.",
    workWithMe: "Trabajemos juntos",
    watchDemo: "Ver la demo",
    backToContents: "Volver al contenido",
  },
  notFound: {
    title: "Esta página no existe.",
    text: "Puede que el enlace sea antiguo o que la página se haya movido.",
    back: "Volver al inicio",
  },
  ava: {
    talk: "Habla con Ava",
    hint: "La asistente de voz con IA de Luigi",
    subtitle: "Asistente de voz de Luigi",
    openAria: "Habla con Ava, la asistente de voz de Luigi",
    minimise: "Minimizar",
    connecting: "Conectando…",
    speaking: "Hablando",
    listening: "Escuchando",
    idle: "Pregúntame por el trabajo de Luigi",
    limit: "Llegaste al límite de conversaciones con Ava por hoy. Vuelve mañana o contacta a Luigi directamente.",
    goContact: "Ir a contacto",
    mute: "Silenciar micrófono",
    unmute: "Activar micrófono",
    end: "Terminar",
    note: "Conversación por voz, usa tu micrófono. Mientras hablas, Ava puede abrir proyectos en esta página.",
    micError: "Ava necesita acceso al micrófono para hablar contigo.",
    connectError: "No se pudo conectar. Inténtalo de nuevo.",
  },
};

export const DICTIONARIES: Record<Locale, Dictionary> = { en, it, es };

export function getDictionary(lang: Locale): Dictionary {
  return DICTIONARIES[lang];
}
