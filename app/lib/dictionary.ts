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
    whatsappText: "Hi Luigi, I visited lmps.dev and I would like to talk about a position.",
  },
  hero: {
    kicker: "Luigi Straccia · Software, data & AI engineer",
    titleA: "I build business software, data pipelines",
    titleB: "and the AI that connects them.",
    intro:
      "CRMs, sales funnels and data platforms, with custom MCP connectors that let Claude work directly with your business data. Designed around how the business works and built end to end.",
    other: "Or tell me about your project",
  },
  heroData: {
    kicker: "Luigi Straccia · Data engineer",
    titleA: "I build data pipelines",
    titleB: "that teams can trust.",
    intro:
      "Ingestion, data lakes, orchestration and warehouse models, with data quality checked at every step. From a live API to tested tables in BigQuery.",
    other: "Or get in touch about a role",
  },
  heroSoftware: {
    kicker: "Luigi Straccia · Software & AI engineer",
    titleA: "I build business software",
    titleB: "and the AI that runs inside it.",
    intro:
      "CRMs, sales funnels, Stripe billing and real-time voice AI, with custom MCP connectors that let Claude work directly with business data. Designed around how the business works and built end to end.",
    other: "Or get in touch about a role",
  },
  chooser: {
    kicker: "Luigi Straccia · LMPS.dev",
    title: "Welcome. What are you looking for?",
    intro:
      "My work covers two areas. Choose the one that fits what you need, and the portfolio will open on the most relevant projects.",
    data: {
      label: "Data engineering",
      text: "Pipelines, data lakes, orchestration and warehouse models, with data quality checks.",
      cta: "Open the data portfolio",
    },
    software: {
      label: "Software & AI",
      text: "Business software, CRMs, payments and AI integrations, including Claude connected to live data.",
      cta: "Open the software portfolio",
    },
    avaTitle: "Prefer to talk?",
    avaText: "Ava, my voice assistant, can ask what you need and take you to the right place.",
    avaButton: "Talk with Ava",
    contactLabel: "Contact",
    contactTitle: "Or write to me directly",
  },
  doors: {
    software: {
      label: "Business software & AI",
      text: "CRMs, sales funnels, payments and real-time AI, with Claude connected to live business data.",
      featured: "ProSpeak",
    },
    data: {
      label: "Data engineering",
      text: "Data pipelines, data lakes and warehouse models that turn raw events into reporting tables.",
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
    based: "Based in",
    basedValue: "Bogotá, Colombia",
  },
  ai: {
    label: "How I work with AI",
    badge: "AI Native",
    title: "AI makes me faster. The decisions stay with me.",
    intro: "Generative AI is part of how I work every day and part of the products I build. I use it where it does a real job, and I know what every part of my code does and why it is there.",
    efficient: {
      title: "Efficient",
      items: [
        {
          title: "Faster to production",
          text: "I use AI every day to write and refactor code. Working as the only engineer, I took ProSpeak to production in 8 weeks, with its CRM, Stripe billing and real-time voice.",
        },
        {
          title: "Useful inside the product",
          text: "Voice simulations for students, a report on every trial lesson for the sales team, and a connector that lets Claude answer questions from live sales data.",
        },
        {
          title: "Measured cost",
          text: "AI usage is metered on the server, so the cost of each session is known, controlled and billable.",
        },
      ],
    },
    responsible: {
      title: "Responsible",
      items: [
        {
          title: "I understand every line",
          text: "AI drafts code; I review every change before it goes in. I can explain any part of my projects, from how a table is modelled to how a payment webhook is verified.",
        },
        {
          title: "Security is not delegated",
          text: "Authentication, permissions, secrets, payment flows and personal data are designed and checked by me. When Claude reads business data, its access is read-only and every call is audited.",
        },
        {
          title: "I own the commits",
          text: "AI tools do not commit or deploy. I write the commits and release to production myself, so I always know what is running and why.",
        },
      ],
    },
    story: "I started ProSpeak with Gemini, when AI coding tools were far less reliable than they are now, and debugged and rewrote until I understood every piece. Today I work with Claude, and the architecture is still mine.",
    demo: "See Claude working with live data",
  },
  contactSection: {
    label: "Contact",
    title: "Have a process that should be a system?",
    intro: "Tell me how your business runs today and where it is losing time or sales.",
    introUpwork:
      "Tell me how your business runs today and where it is losing time or sales. Invite me to your job on Upwork and we can start there.",
    titleData: "Hiring a data engineer?",
    titleSoftware: "Hiring a software or AI engineer?",
    introJob: "I am looking for a full-time position, working remotely. Write to me and we can set up a call.",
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
    whatsappText: "Ciao Luigi, ho visitato lmps.dev e vorrei parlarti di una posizione.",
  },
  hero: {
    kicker: "Luigi Straccia · Software, dati e IA",
    titleA: "Sviluppo software aziendale, pipeline di dati",
    titleB: "e l'IA che li collega.",
    intro:
      "CRM, funnel di vendita e piattaforme di dati, con connettori MCP personalizzati che permettono a Claude di lavorare direttamente con i dati della tua azienda. Progettati attorno a come funziona il business e sviluppati dall'inizio alla fine.",
    other: "Oppure raccontami il tuo progetto",
  },
  heroData: {
    kicker: "Luigi Straccia · Data engineer",
    titleA: "Costruisco pipeline di dati",
    titleB: "di cui un team si può fidare.",
    intro:
      "Ingestione, data lake, orchestrazione e modelli di data warehouse, con la qualità dei dati verificata a ogni passaggio. Da un'API con dati in tempo reale a tabelle testate in BigQuery.",
    other: "Oppure contattami per una posizione",
  },
  heroSoftware: {
    kicker: "Luigi Straccia · Software & AI engineer",
    titleA: "Sviluppo software aziendale",
    titleB: "e l'IA che lavora al suo interno.",
    intro:
      "CRM, funnel di vendita, pagamenti con Stripe e IA vocale in tempo reale, con connettori MCP personalizzati che permettono a Claude di lavorare direttamente con i dati aziendali. Progettati attorno a come funziona il business e sviluppati dall'inizio alla fine.",
    other: "Oppure contattami per una posizione",
  },
  chooser: {
    kicker: "Luigi Straccia · LMPS.dev",
    title: "Benvenuto. Cosa stai cercando?",
    intro:
      "Il mio lavoro copre due aree. Scegli quella più vicina a ciò che ti serve e il portfolio si aprirà sui progetti più rilevanti.",
    data: {
      label: "Data engineering",
      text: "Pipeline, data lake, orchestrazione e modelli di data warehouse, con controlli sulla qualità dei dati.",
      cta: "Apri il portfolio dati",
    },
    software: {
      label: "Software e IA",
      text: "Software aziendale, CRM, pagamenti e integrazioni con l'IA, tra cui Claude collegato ai dati reali.",
      cta: "Apri il portfolio software",
    },
    avaTitle: "Preferisci parlare?",
    avaText: "Ava, la mia assistente vocale, ti chiede di cosa hai bisogno e ti porta nel posto giusto.",
    avaButton: "Parla con Ava",
    contactLabel: "Contatto",
    contactTitle: "Oppure scrivimi direttamente",
  },
  doors: {
    software: {
      label: "Software aziendale e IA",
      text: "CRM, funnel di vendita, pagamenti e IA in tempo reale, con Claude collegato ai dati reali dell'azienda.",
      featured: "ProSpeak",
    },
    data: {
      label: "Data engineering",
      text: "Pipeline di dati, data lake e modelli di data warehouse che trasformano eventi grezzi in tabelle per la reportistica.",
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
    based: "Dove mi trovo",
    basedValue: "Colli del Tronto (AP), Italia",
  },
  ai: {
    label: "Come lavoro con l'IA",
    badge: "AI Native",
    title: "L'IA mi rende più veloce. Le decisioni restano mie.",
    intro: "L'IA generativa fa parte del mio lavoro quotidiano e dei prodotti che sviluppo. La uso dove svolge un compito concreto, e so cosa fa ogni parte del mio codice e perché è lì.",
    efficient: {
      title: "Efficiente",
      items: [
        {
          title: "In produzione più in fretta",
          text: "Uso l'IA ogni giorno per scrivere e riorganizzare il codice. Come unico sviluppatore ho portato ProSpeak in produzione in 8 settimane, con CRM, pagamenti Stripe e voce in tempo reale.",
        },
        {
          title: "Utile dentro il prodotto",
          text: "Simulazioni vocali per gli studenti, un report su ogni lezione di prova per il team commerciale e un connettore che permette a Claude di rispondere usando i dati di vendita reali.",
        },
        {
          title: "Costi misurati",
          text: "I consumi dell'IA sono misurati sul server, quindi il costo di ogni sessione è noto, sotto controllo e fatturabile.",
        },
      ],
    },
    responsible: {
      title: "Responsabile",
      items: [
        {
          title: "Capisco ogni riga",
          text: "L'IA scrive una prima bozza; io rivedo ogni modifica prima che entri nel progetto. So spiegare qualsiasi parte dei miei progetti, da come è modellata una tabella a come viene verificato un webhook di pagamento.",
        },
        {
          title: "La sicurezza non si delega",
          text: "Autenticazione, permessi, segreti, flussi di pagamento e dati personali li progetto e li verifico io. Quando Claude legge i dati aziendali, l'accesso è in sola lettura e ogni chiamata viene registrata.",
        },
        {
          title: "I commit sono miei",
          text: "Gli strumenti di IA non fanno commit né deploy. Scrivo io i commit e rilascio in produzione personalmente, così so sempre cosa è in esecuzione e perché.",
        },
      ],
    },
    story: "Ho iniziato ProSpeak con Gemini, quando gli strumenti di IA per il codice erano molto meno affidabili di oggi, e ho corretto e riscritto finché non ho capito ogni pezzo. Oggi lavoro con Claude, e l'architettura resta mia.",
    demo: "Guarda Claude al lavoro con dati reali",
  },
  contactSection: {
    label: "Contatti",
    title: "Hai un processo che dovrebbe diventare un sistema?",
    intro: "Raccontami come funziona oggi la tua azienda e dove sta perdendo tempo o vendite.",
    introUpwork:
      "Raccontami come funziona oggi la tua azienda e dove sta perdendo tempo o vendite. Invitami al tuo progetto su Upwork e partiamo da lì.",
    titleData: "Cerchi un data engineer?",
    titleSoftware: "Cerchi un software o AI engineer?",
    introJob: "Cerco una posizione full-time, da remoto. Scrivimi e fissiamo una chiamata.",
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
    whatsappText: "Hola Luigi, visité lmps.dev y me gustaría hablar de una posición.",
  },
  hero: {
    kicker: "Luigi Straccia · Software, datos e IA",
    titleA: "Construyo software de negocio, pipelines de datos",
    titleB: "y la IA que los conecta.",
    intro:
      "CRMs, embudos de venta y plataformas de datos, con conectores MCP a medida que permiten a Claude trabajar directamente con los datos de tu negocio. Diseñados según cómo funciona el negocio y construidos de principio a fin.",
    other: "O cuéntame tu proyecto",
  },
  heroData: {
    kicker: "Luigi Straccia · Data engineer",
    titleA: "Construyo pipelines de datos",
    titleB: "en los que un equipo puede confiar.",
    intro:
      "Ingesta, data lakes, orquestación y modelos de data warehouse, con la calidad de los datos verificada en cada paso. De una API con datos en vivo a tablas probadas en BigQuery.",
    other: "O escríbeme por una posición",
  },
  heroSoftware: {
    kicker: "Luigi Straccia · Software & AI engineer",
    titleA: "Construyo software de negocio",
    titleB: "y la IA que trabaja dentro de él.",
    intro:
      "CRMs, embudos de venta, cobros con Stripe e IA de voz en tiempo real, con conectores MCP a medida que permiten a Claude trabajar directamente con los datos del negocio. Diseñados según cómo funciona el negocio y construidos de principio a fin.",
    other: "O escríbeme por una posición",
  },
  chooser: {
    kicker: "Luigi Straccia · LMPS.dev",
    title: "Bienvenido. ¿Qué estás buscando?",
    intro:
      "Mi trabajo cubre dos áreas. Elige la que mejor se ajuste a lo que necesitas y el portafolio se abrirá en los proyectos más relevantes.",
    data: {
      label: "Ingeniería de datos",
      text: "Pipelines, data lakes, orquestación y modelos de data warehouse, con controles de calidad de datos.",
      cta: "Abrir el portafolio de datos",
    },
    software: {
      label: "Software e IA",
      text: "Software de negocio, CRMs, cobros e integraciones con IA, incluido Claude conectado a datos reales.",
      cta: "Abrir el portafolio de software",
    },
    avaTitle: "¿Prefieres hablar?",
    avaText: "Ava, mi asistente de voz, te pregunta qué necesitas y te lleva al lugar correcto.",
    avaButton: "Habla con Ava",
    contactLabel: "Contacto",
    contactTitle: "O escríbeme directamente",
  },
  doors: {
    software: {
      label: "Software de negocio e IA",
      text: "CRMs, embudos de venta, pagos e IA en tiempo real, con Claude conectado a los datos reales del negocio.",
      featured: "ProSpeak",
    },
    data: {
      label: "Ingeniería de datos",
      text: "Pipelines de datos, data lakes y modelos de data warehouse que convierten eventos en bruto en tablas para reportes.",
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
    based: "Ubicación",
    basedValue: "Bogotá, Colombia",
  },
  ai: {
    label: "Cómo trabajo con IA",
    badge: "AI Native",
    title: "La IA me hace más rápido. Las decisiones siguen siendo mías.",
    intro: "La IA generativa es parte de mi trabajo diario y de los productos que construyo. La uso donde cumple una función concreta, y sé qué hace cada parte de mi código y por qué está ahí.",
    efficient: {
      title: "Eficiente",
      items: [
        {
          title: "Más rápido a producción",
          text: "Uso IA todos los días para escribir y refactorizar código. Como único ingeniero llevé ProSpeak a producción en 8 semanas, con CRM, cobros con Stripe y voz en tiempo real.",
        },
        {
          title: "Útil dentro del producto",
          text: "Simulaciones de voz para los estudiantes, un informe de cada clase de prueba para el equipo de ventas y un conector que permite a Claude responder con datos de ventas reales.",
        },
        {
          title: "Costo medido",
          text: "El consumo de IA se mide en el servidor, así que el costo de cada sesión se conoce, se controla y se puede facturar.",
        },
      ],
    },
    responsible: {
      title: "Responsable",
      items: [
        {
          title: "Entiendo cada línea",
          text: "La IA escribe un primer borrador; yo reviso cada cambio antes de que entre. Puedo explicar cualquier parte de mis proyectos, desde cómo está modelada una tabla hasta cómo se verifica un webhook de pago.",
        },
        {
          title: "La seguridad no se delega",
          text: "La autenticación, los permisos, los secretos, los flujos de pago y los datos personales los diseño y los reviso yo. Cuando Claude lee datos del negocio, su acceso es de solo lectura y cada llamada queda registrada.",
        },
        {
          title: "Los commits son míos",
          text: "Las herramientas de IA no hacen commits ni despliegues. Yo escribo los commits y publico en producción, así siempre sé qué está corriendo y por qué.",
        },
      ],
    },
    story: "Empecé ProSpeak con Gemini, cuando las herramientas de IA para programar eran mucho menos fiables que hoy, y depuré y reescribí hasta entender cada pieza. Hoy trabajo con Claude, y la arquitectura sigue siendo mía.",
    demo: "Mira a Claude trabajar con datos reales",
  },
  contactSection: {
    label: "Contacto",
    title: "¿Tienes un proceso que debería ser un sistema?",
    intro: "Cuéntame cómo funciona hoy tu negocio y dónde está perdiendo tiempo o ventas.",
    introUpwork:
      "Cuéntame cómo funciona hoy tu negocio y dónde está perdiendo tiempo o ventas. Invítame a tu proyecto en Upwork y empezamos por ahí.",
    titleData: "¿Buscas un data engineer?",
    titleSoftware: "¿Buscas un software o AI engineer?",
    introJob: "Busco un puesto a tiempo completo, en remoto. Escríbeme y agendamos una llamada.",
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
