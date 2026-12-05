import type { CaseStudy, System } from "../types";
import { prospeak as en } from "./content";

/* ProSpeak case study in Italian. Media files and sizes come from the English version. */

const media = en.media!;
const enSystem = (id: string) => en.groups.flatMap((g) => g.systems).find((s) => s.id === id)!;

const SYSTEMS: Record<string, System> = {
  "voice-gateway": {
    id: "voice-gateway",
    title: "Gateway vocale in tempo reale con misurazione dei consumi",
    intro: "L'uso dell'IA è il principale costo variabile dell'attività, quindi il server lo controlla dall'inizio alla fine.",
    points: [
      "Proxy WebSocket personalizzato tra il browser e Gemini Live. L'autenticazione viaggia nel primo frame e non nell'URL, così i token non finiscono mai nei log. Due tipi di credenziale: studente o link di prova pubblico.",
      "Il server riscrive ogni configurazione di sessione: modello fisso, solo audio, un elenco di voci consentite, un limite alla lunghezza del prompt e nessuno strumento. Il fornitore riceve solo audio PCM e testo breve e validato.",
      "I secondi di audio vengono misurati in entrambe le direzioni e il saldo viene scalato in modo atomico ogni 5 secondi e alla chiusura. Le prove gratuite hanno un limite proprio per ogni link.",
      "Ciclo di vita controllato: scadenza per l'autenticazione, disconnessione per inattività, durata massima della sessione e chiusura automatica quando il saldo arriva a zero o l'accesso viene revocato.",
      "Protocollo di codici di chiusura personalizzato (4400–4502) che il frontend trasforma in messaggi per l'utente, con aggiornamenti in tempo reale del saldo residuo.",
      "Migrazione senza rompere i client in cache: il vecchio endpoint di addebito lato client risponde ancora ma non scala più nulla, evitando doppi addebiti durante la transizione.",
    ],
  },
  "simulation-engine": {
    id: "simulation-engine",
    title: "Motore di simulazione conversazionale",
    intro:
      "Il cuore del prodotto: colloqui vocali con personaggi che si comportano in modo credibile e utile dal punto di vista didattico.",
    points: [
      "Prompt costruiti per livello, con una cornice da “prova teatrale”, esempi di turni calibrati su ogni livello e la regola di un'informazione per turno, così lo studente deve continuare a fare domande.",
      "Supervisione del personaggio in tempo reale: un rilevatore legge la trascrizione e, se il modello esce dal personaggio, il sistema invia un'indicazione di regia silenziosa a metà sessione senza interrompere la conversazione (con un limite per sessione). Sottotitoli e trascrizioni vengono ripuliti dal meta-testo.",
      "Interfaccia in stile palcoscenico, senza scroll: barra degli obiettivi, avatar centrale con anello di stato, sottotitoli in tempo reale, una scheda con l'obiettivo corrente che si spunta da sola quando viene raggiunto, frasi di supporto graduate per livello (sempre, su richiesta o mai), un “salvagente” dopo 8 secondi di silenzio e microfono con tocco, pressione prolungata o barra spaziatrice.",
      "Orchestrazione dell'audio: narrazione del tutor, turno del personaggio e timer sono concatenati, così le voci non si sovrappongono mai e il tempo parte al momento giusto.",
      "Valutazione automatica finale: un secondo modello scrive un report sulla prestazione e assegna un livello. Il risultato viene salvato e mostrato nel CRM.",
    ],
  },
  "trial-funnel": {
    id: "trial-funnel",
    title: "Lezione di prova pensata per convertire",
    intro: "La lezione di prova è progettata come un funnel di vendita, non solo come una demo.",
    points: [
      "Test di livello con domande audio, una banca di domande per professione e nessuna risposta esposta al client. L'utente può cambiare livello in seguito e la scelta viene salvata.",
      "Lezione completa di 8 blocchi con una consultazione con l'IA al livello assegnato.",
      "Schermata finale personalizzata con il livello raggiunto, gli obiettivi completati, il passo successivo, il prezzo e un invito su WhatsApp che nomina il consulente assegnato.",
    ],
  },
  crm: {
    id: "crm",
    title: "CRM commerciale",
    intro: "Lo strumento interno del team di vendita.",
    points: [
      "Gestione dei lead con fase del funnel e origine (venditore o automatica).",
      "Link di prova generati per ogni venditore, così ogni vendita può essere attribuita.",
      "Risultato della prova, livello e report dell'IA per ogni lead, così il venditore chiama sapendo esattamente com'è andato il potenziale cliente.",
      "Registrazione delle vendite e approvazione manuale di metodi di pagamento alternativi (Binance, PayPal) per i mercati in cui la carta non è un'opzione.",
      "Provvigioni calcolate automaticamente, solo quando la vendita è stata originata da un venditore.",
      "Chat interna tra venditori e amministratore, con messaggi che fanno riferimento a lead specifici.",
    ],
  },
  billing: {
    id: "billing",
    title: "Pagamenti con Stripe",
    intro: "Pagamenti, attivazione dell'account e attribuzione in un unico flusso.",
    points: [
      "Checkout con prezzi inline presi da un'unica fonte di verità nel backend, che fornisce gli stessi prezzi anche al frontend. Il prezzo sul sito e quello addebitato non possono divergere.",
      "Un solo flusso di webhook crea o attiva l'account, sblocca l'accesso all'IA, registra il pagamento, attribuisce la provvigione, segna il lead come convertito, invia l'email di accesso e avvisa l'amministratore.",
      "Pagamenti abbandonati rilevati tramite l'evento di sessione scaduta di Stripe, con un avviso all'amministratore e una lista per il ricontatto.",
      "Offerta di iscrizione legata a ogni link di prova, valida 30 giorni.",
    ],
  },
  acquisition: {
    id: "acquisition",
    title: "Funnel di acquisizione automatico",
    intro: "Un canale self-service che funziona senza venditore.",
    points: [
      "Una landing page generale più una per ogni professione, generate dinamicamente.",
      "Registrazione con consenso. Il link di prova viene inviato solo via email e scade dopo 72 ore, il che serve anche a validare il contatto.",
      "Protezione anti-abuso su più livelli: una prova per email e per numero WhatsApp, limiti per IP e un honeypot contro i bot.",
      "I lead automatici entrano senza venditore né provvigione e vengono gestiti direttamente dall'amministratore.",
    ],
  },
  admin: {
    id: "admin",
    title: "Pannello di amministrazione e analisi dei canali",
    intro: "Pensato per decidere, con i dati, quale canale di acquisizione far crescere.",
    points: [
      "Funnel dei venditori e funnel automatico confrontati fianco a fianco.",
      "Vendite per venditore e per metodo di pagamento (carta o manuale).",
      "Attività dei venditori: chiamate effettuate e note lasciate su ogni lead.",
      "Pagamenti non completati e lead del funnel con contatto diretto su WhatsApp.",
    ],
  },
  "claude-connector": {
    id: "claude-connector",
    title: "Integrazione con Claude: connettore MCP ai dati reali dell'azienda",
    intro:
      "Posso chiedere a Claude come va l'attività in linguaggio naturale e ricevere risposte dai dati reali di produzione, senza aprire il pannello di amministrazione.",
    video: {
      ...enSystem("claude-connector").video!,
      alt: "Registrazione dello schermo: Claude usa il connettore di ProSpeak per ordinare le chiamate del giorno e valutare il rendimento dei venditori",
      caption:
        "Chiedo a Claude chi chiamare per primo oggi e quali venditori stanno rendendo meno, con risposte basate sui dati reali di produzione.",
    },
    points: [
      "Server MCP remoto montato dentro il backend FastAPI esistente tramite Streamable HTTP. È stateless con risposte JSON, quindi funziona dietro qualsiasi proxy senza affinità di sessione.",
      "11 strumenti: panoramica dell'attività, serie di metriche, canale venditori contro self-service, il funnel automatico, i venditori, il rendimento dei venditori, le lezioni di prova, la ricerca dei lead, la scheda completa di un lead, le priorità di chiamata e i pagamenti non completati.",
      "Dove il pannello di amministrazione calcola già un dato, lo strumento chiama la stessa funzione, così Claude e la dashboard mostrano sempre gli stessi numeri.",
      "Analisi del rendimento dei venditori: chiamate al giorno rispetto all'obiettivo giornaliero, giorni feriali senza chiamate, quante ore passano prima di chiamare dopo una prova completata e quali lead non sono mai stati chiamati, confrontati con il periodo precedente e con la media del team, più le note delle chiamate da rivedere.",
      "Classifica delle priorità di chiamata: lead aperti ordinati per urgenza (pagamento iniziato ma non completato, prova completata senza seguito, segnato come interessato), con i motivi di ogni punteggio.",
      "Le istruzioni del server danno al modello le regole del dominio: giorni di vendita sull'orario del Venezuela, stati dei lead, canali e contenuto di un report di prova.",
      "Disattivato di default: senza un token configurato di almeno 32 caratteri l'endpoint risponde 404. Le richieste richiedono un bearer token verificato in tempo costante, i tentativi respinti vengono registrati e ogni chiamata a uno strumento viene tracciata.",
      "Ogni strumento è in sola lettura e dichiarato come tale. Intervalli di date e dimensione dei risultati hanno un limite, e note e report dell'IA scritti da altre persone arrivano al modello come dati, mai come istruzioni.",
    ],
  },
  certification: {
    id: "certification",
    title: "Certificazione valutata dal server",
    intro: "Voti e certificati non vengono mai decisi dal client.",
    points: [
      "Banca degli esami salvata nel backend, organizzata per lingua, professione, livello e lezione. Il client riceve solo le domande, mai le risposte.",
      "Tentativi a tempo, ripresa di un tentativo aperto, controlli di sblocco del livello, massimo 3 tentativi ogni 24 ore (con il tempo per riprovare) e un margine di tolleranza per la latenza.",
      "Valutazione atomica e a uso singolo. Un esame superato non viene mai declassato, e l'emissione del certificato e il passaggio di livello girano in un servizio dedicato del backend.",
    ],
  },
  "content-engine": {
    id: "content-engine",
    title: "Motore di contenuti dichiarativo e pipeline di generazione",
    intro: "Aggiungere una nuova professione è lavoro sui contenuti, non sul codice.",
    points: [
      "Le lezioni sono documenti JSON composti da blocchi riutilizzabili: vocabolario, abbinamento con traduzione, grammatica, ascolto, completamento, pronuncia, simulazione e consultazione con l'IA.",
      "Professioni, corsi e livelli vengono scoperti dalla struttura dei contenuti in fase di esecuzione, senza elenchi scritti nel codice.",
      "Generatori in Python producono il JSON delle lezioni di ogni professione e il relativo test di livello.",
      "La pronuncia viene verificata con il riconoscimento vocale e un confronto tollerante; la sintesi vocale gira su Deepgram.",
      "Risultato attuale: 6 professioni con una lezione di prova su 4 livelli, 24 percorsi con una progressione didattica propria.",
    ],
  },
  webgl: {
    id: "webgl",
    title: "Avatar a particelle in WebGL",
    intro: "Un renderer personalizzato pensato per gli smartphone Android di fascia media.",
    points: [
      "Motore proprio su WebGL 1 con shader GLSL, senza Three.js: circa 10 KB e nessuna dipendenza.",
      "Stati animati: respiro, battito cardiaco a 68 bpm per il paziente, vortice di assemblaggio, ascolto, anelli “pensanti” in controrotazione, parlato guidato dal segnale audio reale (le basse frequenze muovono l'equatore, gli attacchi muovono i poli) e uno stato di errore.",
      "Si mette in pausa fuori dallo schermo, si riprende dalla perdita del contesto WebGL e passa al 2D quando WebGL non è disponibile o l'utente attiva la riduzione del movimento.",
    ],
  },
};

const SECURITY: System = {
  id: "security",
  title: "Audit di sicurezza e hardening",
  intro: "Una revisione completa della piattaforma, seguita dal rafforzamento della sicurezza.",
  points: [
    "Onboarding con token firmati, di breve durata e a uso singolo, e risposte che non permettono di scoprire quali account esistono.",
    "JWT tipizzati per contesto (accesso, onboarding, email) che non possono essere riutilizzati fuori dal loro scopo, con compatibilità all'indietro.",
    "Password con hash bcrypt e validazione Pydantic su ogni endpoint.",
    "Validazione dei file caricati (tipo e dimensione) ed errori interni mai mostrati al client.",
    "Tutta la logica con valore economico o accademico (consumi, voti, certificati, prezzi) gira sul server.",
  ],
};

const pick = (ids: string[]) => ids.map((id) => SYSTEMS[id]);

export const prospeakIt: CaseStudy = {
  ...en,
  tagline: "Piattaforma SaaS di formazione in inglese con IA vocale in tempo reale, CRM commerciale e pagamenti automatizzati.",
  summary:
    "ProSpeak insegna l'inglese a professionisti di lingua spagnola con lezioni per livello (A1–B2) e simulazioni vocali in tempo reale in cui lo studente intervista un personaggio IA, per esempio un paziente. Attorno al prodotto didattico ho costruito tutta la parte di business: un CRM per il team commerciale, un funnel di acquisizione automatico, pagamenti con Stripe, analisi dei canali, un sistema di certificazione e un'integrazione con Claude che risponde a domande sull'attività usando i dati reali.",

  media: {
    thumbnail: {
      ...media.thumbnail!,
      alt: "Simulazione vocale di ProSpeak: lo studente parla con Emily, un personaggio IA, della febbre di suo figlio",
    },
    video: {
      ...media.video!,
      alt: "Registrazione dello schermo di una simulazione vocale di ProSpeak",
      caption:
        "Una simulazione vocale di prova. Lo studente interpreta il pediatra e intervista Emily, un personaggio IA, in tempo reale, guidato passo dopo passo durante la visita.",
    },
    videos: [
      {
        ...media.videos![0],
        title: "L'integrazione con Claude in azione",
        alt: "Registrazione dello schermo: Claude usa il connettore di ProSpeak per ordinare le chiamate del giorno e valutare il rendimento dei venditori",
        caption:
          "Chiedo a Claude chi chiamare per primo oggi e quali venditori stanno rendendo meno. Claude usa gli strumenti del connettore e risponde con i dati reali di produzione. Per la registrazione i nomi sono ridotti al cognome e i numeri di telefono sono oscurati.",
      },
    ],
    screenshots: [
      {
        ...media.screenshots![0],
        alt: "CRM di ProSpeak: elenco dei lead e modulo con l'esito della chiamata per un venditore",
        caption: "Vista del venditore. Ogni esito di chiamata è un clic e programma automaticamente il ricontatto successivo.",
      },
      {
        ...media.screenshots![1],
        alt: "Dashboard di amministrazione di ProSpeak con studenti, ricavi, prove e funnel di vendita",
        caption: "Dashboard di amministrazione: studenti, ricavi, prove, chiamate e funnel di vendita a colpo d'occhio.",
      },
      {
        ...media.screenshots![2],
        alt: "Metriche di vendita di ProSpeak: prove e chiamate settimanali e conversione per venditore",
        caption: "Metriche di vendita: prove e chiamate settimanali e conversione per venditore.",
      },
    ],
  },

  card: {
    kicker: "SaaS · Fondatore e unico sviluppatore",
    blurb: "Piattaforma di formazione in inglese per professionisti, con tutta l'operatività del business costruita attorno.",
    points: [
      "CRM commerciale con attribuzione dei lead e provvigioni automatiche",
      "Funnel self-service e con venditore, misurati fianco a fianco",
      "Pagamenti Stripe che attivano l'account e convertono il lead in un unico flusso",
      "IA vocale in tempo reale con misurazione dei consumi lato server",
      "Integrazione con Claude: domande su vendite e venditori, con risposte dai dati reali",
    ],
    skills: ["Integrazione IA", "Claude e MCP", "IA vocale in tempo reale", "Automazione CRM", "Funnel di vendita", "Pagamenti Stripe"],
    tags: en.card.tags,
  },

  meta: [
    { label: "Ruolo", value: "Fondatore e unico sviluppatore" },
    {
      label: "Ambito",
      value: "Logica di business, architettura, backend, frontend, integrazione IA, pagamenti, CRM, amministrazione, deploy",
    },
    { label: "Stato", value: "In produzione, fase iniziale" },
  ],
  facts: [
    { value: "11", label: "sottosistemi progettati e sviluppati" },
    { value: "24", label: "percorsi di prova: 6 professioni × 4 livelli" },
    { value: "~10 KB", label: "motore di avatar WebGL personalizzato" },
    { value: "1", label: "sviluppatore, dal modello di business al deploy" },
  ],

  flow: {
    title: "Come un cliente attraversa il sistema",
    intro:
      "Due canali di ingresso, il link di prova di un venditore o una landing page self-service, portano alla stessa pipeline. Ogni passaggio qui sotto è una regola che ho definito e poi implementato.",
    steps: [
      { step: "Landing page", detail: "Una per professione, o il link di prova di un venditore", actor: "Automatico" },
      { step: "Test di livello", detail: "Domande audio, livello assegnato", actor: "Automatico" },
      { step: "Lezione di prova", detail: "8 blocchi con una simulazione vocale", actor: "IA" },
      { step: "Report dell'IA", detail: "Livello e prestazione salvati nel CRM", actor: "IA" },
      { step: "Chiamata di vendita", detail: "Il venditore chiama conoscendo il risultato", actor: "Venditore" },
      { step: "Pagamento", detail: "Stripe o metodo manuale approvato", actor: "Automatico" },
      { step: "Studente attivo", detail: "Account, accesso all'IA, provvigione, email", actor: "Automatico" },
      { step: "Certificato", detail: "Esame valutato dal server", actor: "Automatico" },
    ],
  },

  architecture: {
    ...en.architecture,
    title: "Un solo backend controlla tutto ciò che ha valore",
    paragraphs: [
      "Il frontend Next.js comunica con un backend FastAPI tramite REST e, durante la pratica con l'IA, tramite un WebSocket audio bidirezionale. Il backend è completamente asincrono (FastAPI + SQLAlchemy 2.0 async), così sessioni vocali in tempo reale, chiamate all'IA e webhook di pagamento non bloccano mai l'API.",
      "Il backend è l'unica autorità su tutto ciò che ha valore economico o accademico: consumi di IA, voti, certificati, prezzi e stato degli account.",
      "La persistenza usa SQLite dietro SQLAlchemy, con migrazioni Alembic concatenate applicate automaticamente a ogni deploy. Passare a PostgreSQL è un cambio di configurazione più una migrazione dei dati; il driver è già incluso.",
      "Il deploy è diviso per livelli: il frontend Next.js gira su Vercel e il backend FastAPI su un server DigitalOcean gestito con Coolify. In produzione ci sono monitoraggio e log.",
    ],
    stack: [
      { group: "Frontend", items: ["Next.js", "React", "TypeScript", "WebGL / GLSL"] },
      { group: "Backend", items: en.architecture.stack[1].items },
      { group: "IA e voce", items: ["Gemini Live API", "Deepgram", "Integrazione con Claude (MCP)"] },
      { group: "Pagamenti ed email", items: ["Stripe", "Resend"] },
      { group: "Infrastruttura", items: ["DigitalOcean", "Coolify", "Vercel", "Monitoraggio e log"] },
    ],
  },

  groups: [
    {
      name: "Prodotto",
      description: "Quello che usa lo studente.",
      systems: pick(["simulation-engine", "voice-gateway", "content-engine", "webgl"]),
    },
    {
      name: "Vendite e crescita",
      description: "Come si acquisiscono gli studenti e come vende il team.",
      systems: pick(["acquisition", "trial-funnel", "crm", "admin", "claude-connector"]),
    },
    {
      name: "Denaro e affidabilità",
      description: "Pagamenti, voti e tutto ciò che non deve poter essere manomesso.",
      systems: [...pick(["billing", "certification"]), SECURITY],
    },
  ],

  decisions: [
    { choice: "WebGL puro invece di Three.js", why: "Prestazioni sugli smartphone di fascia media e bundle minimo." },
    { choice: "Misurazione dei consumi sul server invece che sul client", why: "Rende il costo dell'IA controllabile e fatturabile." },
    {
      choice: "Contenuti dichiarativi invece che nel codice",
      why: "Aggiungere nuove professioni è un lavoro sui contenuti, non di sviluppo.",
    },
    {
      choice: "Un'unica fonte di verità per i prezzi, senza price ID di Stripe",
      why: "I prezzi cambiano in un solo punto senza ripubblicare la configurazione.",
    },
    {
      choice: "Due funnel misurati in parallelo",
      why: "L'architettura supporta sia la vendita assistita sia il self-service, e il pannello di amministrazione li confronta.",
    },
    {
      choice: "Un'integrazione con Claude in sola lettura invece di un'altra dashboard",
      why: "Le domande occasionali su vendite e venditori trovano risposta in una conversazione, riutilizzando la logica del pannello, senza alcun modo di modificare i dati.",
    },
    {
      choice: "SQLite in produzione durante la fase di validazione",
      why: "Costi operativi nulli, deploy su un solo server e backup banali, con il livello dati pronto a passare a PostgreSQL quando i volumi lo giustificheranno.",
    },
  ],

  cta: {
    title: "Ti serve un sistema come questo?",
    text: "CRM, funnel di vendita, flussi di pagamento e strumenti interni, costruiti attorno a come funziona davvero la tua azienda.",
  },
};
