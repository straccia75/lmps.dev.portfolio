import type { CaseStudy } from "../types";
import { aviationPipeline as en } from "./content";

/* Aviation pipeline case study in Italian. Diagram and stack items come from the English version. */

export const aviationPipelineIt: CaseStudy = {
  ...en,
  name: "Pipeline di telemetria aeronautica",
  tagline: "Pipeline in streaming da un'API in tempo reale a uno schema a stella testato in BigQuery.",
  summary:
    "La pipeline raccoglie la posizione in tempo reale di ogni aeromobile segnalato da OpenSky Network, la trasmette in streaming con Kafka e Spark in un data lake e la modella in BigQuery con dbt. Il risultato è un insieme di tabelle testate per la reportistica: un catalogo degli aeromobili, metriche giornaliere per aeromobile e un elenco dei voli fuori dai normali limiti dell'aviazione civile. Lo stesso schema si adatta a qualsiasi azienda che segue beni in movimento, come flotte di consegna, veicoli o sensori sul campo.",

  links: [{ label: "Vedi il codice su GitHub", href: en.links![0].href }],

  card: {
    kicker: "Data engineering · Progetto personale",
    blurb: "Posizioni degli aeromobili in tempo reale, trasmesse in un data lake nel cloud e modellate in tabelle testate per la reportistica.",
    points: [
      "Streaming con Kafka e Spark verso un livello Bronze partizionato",
      "Modello Silver incrementale in BigQuery con dbt",
      "Schema a stella nel livello Gold con rilevamento delle anomalie",
      "19 test di qualità dei dati, tra cui il controllo dell'altitudine degli aeroporti",
    ],
    skills: ["Streaming", "Modellazione dei dati", "Qualità dei dati"],
    tags: en.card.tags,
  },

  meta: [
    { label: "Ruolo", value: "Unico sviluppatore" },
    { label: "Ambito", value: "Ingestione, streaming, data lake, modellazione del data warehouse, qualità dei dati" },
    { label: "Stato", value: "Funzionante dall'inizio alla fine, dashboard in sviluppo" },
  ],

  facts: [
    { value: "3", label: "livelli: Bronze, Silver, Gold" },
    { value: "19", label: "test di qualità dei dati in dbt" },
    { value: "5.282", label: "aeroporti usati per validare le letture a terra" },
    { value: "15 min", label: "intervallo di interrogazione, entro la quota gratuita dell'API" },
  ],

  architecture: {
    ...en.architecture,
    title: "Da un'API in tempo reale a tabelle testate",
    paragraphs: [
      "La parte di streaming gira in locale con Docker. Un producer in Python interroga l'API di OpenSky e pubblica un evento per aeromobile su un topic Redpanda. Spark Structured Streaming legge il topic e scrive il payload grezzo in Parquet, partizionato per data, con un checkpoint che garantisce che i riavvii non perdano né duplichino eventi.",
      "I file Bronze vengono sincronizzati su Google Cloud Storage mantenendo le partizioni per data, e BigQuery li legge da lì. Da quel punto in poi è tutto SQL gestito da dbt: Silver interpreta e tipizza il JSON grezzo, Gold lo trasforma in uno schema a stella per la reportistica.",
      "Ogni build di dbt esegue anche i test di qualità dei dati, così un lotto difettoso emerge prima che qualcuno legga un report basato su di esso.",
    ],
    stack: [
      { group: "Ingestione", items: en.architecture.stack[0].items },
      { group: "Streaming", items: en.architecture.stack[1].items },
      { group: "Archiviazione", items: ["Parquet", "Partizionamento Hive", "Google Cloud Storage"] },
      { group: "Data warehouse", items: en.architecture.stack[3].items },
    ],
  },

  systemsIntro: "Raggruppati per fase della pipeline.",
  groups: [
    {
      name: "Ingestione e streaming",
      description: "Portare gli eventi grezzi nel data lake senza perderne nessuno.",
      systems: [
        {
          id: "producer",
          title: "Producer dell'API",
          intro: "Interroga l'API di OpenSky e trasforma ogni risposta in eventi singoli.",
          points: [
            "Un evento Kafka per aeromobile, così i consumer a valle elaborano ogni aeromobile in modo indipendente.",
            "L'interrogazione ogni 15 minuti mantiene il producer entro il limite giornaliero di crediti dell'API gratuita.",
            "Le chiamate fallite vengono registrate e il ciclo continua, così una risposta errata non ferma l'ingestione.",
            "Nei log finiscono solo i conteggi dei record, mai i payload, per mantenere stabili memoria e log.",
          ],
        },
        {
          id: "bronze",
          title: "Streaming verso Bronze",
          intro: "Spark Structured Streaming scrive il flusso grezzo in Parquet.",
          points: [
            "Il payload viene salvato intatto come JSON, così un cambio nello schema della sorgente non rompe mai l'ingestione e ogni record può essere rielaborato.",
            "Ogni evento riceve il timestamp del broker e una data di ingestione, usata come chiave di partizione.",
            "Una cartella di checkpoint tiene traccia degli offset: dopo un riavvio lo stream riprende da dove si era fermato.",
          ],
        },
        {
          id: "lake-sync",
          title: "Sincronizzazione del data lake",
          intro: "Carica il livello Bronze su Google Cloud Storage.",
          points: [
            "Mantiene la struttura delle partizioni per data, così BigQuery e Spark possono saltare i giorni che non servono.",
            "Idempotente: i file già presenti nel bucket vengono saltati, quindi il job può girare con qualsiasi pianificazione.",
          ],
        },
      ],
    },
    {
      name: "Modellazione del data warehouse",
      description: "Trasformare il JSON grezzo in tabelle su cui fare reportistica.",
      systems: [
        {
          id: "silver",
          title: "Livello Silver incrementale",
          intro: "Interpreta il payload grezzo in colonne tipizzate, una riga per evento di aeromobile.",
          points: [
            "Modello dbt incrementale con insert_overwrite: ogni esecuzione sostituisce solo l'ultimo giorno e quello precedente.",
            "Gli eventi non hanno una chiave univoca naturale, quindi sostituire intere partizioni giornaliere è ciò che rende sicure le riesecuzioni.",
            "Il cast difensivo trasforma i valori anomali dei sensori in null invece di far fallire l'esecuzione.",
          ],
        },
        {
          id: "gold",
          title: "Schema a stella nel livello Gold",
          intro: "Una dimensione e due tabelle dei fatti per la reportistica.",
          points: [
            "Dimensione degli aeromobili con l'ultimo nominativo e il paese di ciascuno, deduplicata con una window function.",
            "Tabella dei fatti giornaliera per aeromobile: letture ricevute, velocità massima e altitudine massima.",
            "Gli attributi statici stanno solo nella dimensione, così le tabelle dei fatti restano snelle e più economiche da leggere.",
          ],
        },
        {
          id: "anomalies",
          title: "Rilevamento delle anomalie",
          intro: "Segnala gli aeromobili che volano fuori dai normali limiti civili, separando il rumore dei sensori dalle letture reali.",
          points: [
            "Limiti fissati sopra il normale traffico civile: 380 m/s di velocità al suolo (gli aerei di linea con forte vento in coda arrivano a circa 370) e 16.000 m (i jet executive volano fino a circa 15.500).",
            "Valutazione per aeromobile e giorno. Una sola lettura oltre un limite è un picco isolato, due o più sono una lettura persistente.",
            "Contare le letture funziona allo stesso modo sia che il producer interroghi ogni minuto sia ogni 15 minuti.",
          ],
        },
      ],
    },
    {
      name: "Qualità dei dati",
      description: "Intercettare i dati errati prima che arrivino in un report.",
      systems: [
        {
          id: "physics-tests",
          title: "Test sui limiti fisici",
          intro: "Confronta ogni lettura con ciò che un aeromobile può fisicamente segnalare.",
          points: [
            "Coordinate nell'intervallo valido, nessuna velocità negativa, altitudini tra -300 m e 18.500 m.",
            "Vengono segnalati gli aeromobili indicati a terra a velocità di decollo o superiore.",
            "I test girano come avvisi: fanno emergere i problemi senza fermare la pipeline.",
          ],
        },
        {
          id: "airport-check",
          title: "Altitudine a terra rispetto all'aeroporto più vicino",
          intro: "Sostituisce una soglia di altitudine fissa che segnalava ogni aeromobile parcheggiato in un aeroporto in quota.",
          points: [
            "Tabella di riferimento con 5.282 aeroporti grandi e medi e la loro altitudine, costruita dal dataset pubblico OurAirports e caricata come seed di dbt.",
            "Ogni aeromobile a terra viene associato all'aeroporto più vicino entro 5 km con le funzioni geografiche di BigQuery.",
            "Una lettura viene segnalata quando si discosta dall'altitudine dell'aeroporto di oltre 300 m, margine che copre le normali variazioni di pressione atmosferica.",
          ],
        },
        {
          id: "model-tests",
          title: "Test sui modelli",
          intro: "Test generici di dbt sulle tabelle Gold.",
          points: [
            "Chiavi univoche e non nulle, e ogni riga dei fatti collegata a un aeromobile nella dimensione.",
            "Categorie di anomalia limitate ai quattro valori ammessi.",
          ],
        },
      ],
    },
  ],

  decisions: [
    {
      choice: "JSON grezzo in Bronze invece di interpretarlo in ingestione",
      why: "La sorgente può cambiare formato senza rompere lo stream, e ogni giorno può essere rielaborato dai dati originali.",
    },
    {
      choice: "Redpanda invece di Apache Kafka",
      why: "Stessa API di Kafka in un solo container e senza ZooKeeper, sufficiente per un'installazione a nodo singolo.",
    },
    {
      choice: "Partizionamento per data di ingestione",
      why: "Spark, Cloud Storage e BigQuery possono saltare i giorni che una query non usa, e un singolo giorno può essere ricostruito da solo.",
    },
    {
      choice: "Sostituire le partizioni giornaliere invece di unire le righe",
      why: "Gli eventi non hanno una chiave univoca su cui unire. Sostituire giorni interi rende ogni esecuzione ripetibile e recupera i dati in ritardo.",
    },
    {
      choice: "Altitudine dell'aeroporto invece di una soglia fissa",
      why: "Un limite fisso segnalava ogni aeromobile parcheggiato in un aeroporto in quota. Il confronto con l'aeroporto reale elimina questi falsi allarmi.",
    },
    {
      choice: "Due letture prima di parlare di anomalia",
      why: "Una sola lettura fuori intervallo di solito è rumore del sensore. Richiederne due mantiene utile la tabella delle anomalie per la revisione.",
    },
  ],

  cta: {
    title: "Ti servono dati affidabili?",
    text: "Pipeline, data lake e modelli di data warehouse che trasformano eventi grezzi in tabelle su cui il tuo team può fare reportistica.",
  },
};
