import type { CaseStudy } from "../types";
import { aviationPipeline as en } from "./content";

/* Aviation pipeline case study in Italian. Diagram and stack items come from the English version. */

export const aviationPipelineIt: CaseStudy = {
  ...en,
  name: "Pipeline di telemetria aeronautica",
  tagline: "Dati di volo in tempo reale, raccolti ogni 15 minuti ed elaborati ogni giorno in uno schema a stella testato in BigQuery.",
  summary:
    "Ogni 15 minuti la pipeline raccoglie la posizione in tempo reale di ogni aeromobile segnalato da OpenSky Network e la salva tramite Kafka e Spark. Una volta al giorno Airflow carica la giornata chiusa in un data lake nel cloud e ricostruisce i modelli di BigQuery con dbt. I dati di origine sono in tempo reale; l'elaborazione è un batch giornaliero, ciò che serve per report giornalieri. Il risultato è un insieme di tabelle testate per la reportistica: un catalogo degli aeromobili, metriche giornaliere per aeromobile e un elenco dei voli fuori dai normali limiti dell'aviazione civile. Lo stesso schema si adatta a qualsiasi azienda che segue beni in movimento, come flotte di consegna, veicoli o sensori sul campo.",

  media: {
    screenshots: [
      {
        ...en.media!.screenshots![0],
        alt: "Redpanda Console con il topic vuelos_telemetria e milioni di messaggi, uno per aeromobile",
        caption: "L'ingestione in Redpanda: ogni interrogazione all'API di OpenSky diventa un messaggio per aeromobile sul topic vuelos_telemetria, conservato per 7 giorni.",
      },
      {
        ...en.media!.screenshots![1],
        alt: "Bucket di Google Cloud Storage con il livello Bronze diviso in una cartella per data di ingestione",
        caption: "Il data lake su Google Cloud Storage: Bronze tiene una cartella per giorno (ingestion_date=AAAA-MM-GG), così BigQuery legge solo i giorni che servono a una query.",
      },
      {
        ...en.media!.screenshots![2],
        alt: "Lineage di dbt: la sorgente Bronze alimenta il modello Silver, che alimenta quattro modelli Gold",
        caption: "Lineage di dbt: la sorgente Bronze alimenta un unico modello Silver, e tutte le tabelle Gold sono costruite a partire da Silver.",
      },
      {
        ...en.media!.screenshots![3],
        alt: "Risultati in BigQuery della tabella giornaliera di qualità dei dati, una riga al giorno",
        caption: "La tabella giornaliera di qualità dei dati in BigQuery. Le giornate complete arrivano a 96 interrogazioni su 96 e circa 850.000 letture; i primi giorni di prova hanno una copertura bassa, quindi restano fuori dai confronti giornalieri.",
      },
      {
        ...en.media!.screenshots![4],
        alt: "Grafo del DAG in Airflow: prima upload_bronze, poi build_models",
        caption: "Il DAG ha due task: build_models (dbt build) parte solo quando upload_bronze è terminato correttamente.",
      },
      {
        ...en.media!.screenshots![5],
        alt: "Storico delle esecuzioni in Airflow: sette esecuzioni giornaliere pianificate, tutte riuscite",
        caption: "Storico delle esecuzioni: un'esecuzione pianificata al giorno, tutte riuscite, con la durata di ciascuna.",
      },
      {
        ...en.media!.screenshots![6],
        alt: "Panoramica di Airflow del DAG giornaliero: sette esecuzioni di fila con entrambi i task in verde e nessun task fallito",
        caption: "Il DAG giornaliero in Airflow. Gira ogni notte alle 02:00 dal 17 dicembre senza errori: prima il caricamento della giornata chiusa, poi dbt build.",
      },
    ],
  },

  links: [{ label: "Vedi il codice su GitHub", href: en.links![0].href }],

  card: {
    kicker: "Data engineering · Progetto personale",
    blurb: "Posizioni degli aeromobili in tempo reale, raccolte ogni 15 minuti ed elaborate ogni giorno in tabelle testate per la reportistica.",
    points: [
      "Ingestione con Kafka e Spark verso un livello Bronze partizionato",
      "Batch giornaliero orchestrato con Airflow: caricamento nel cloud, poi dbt",
      "Silver incrementale e Gold a stella in BigQuery, con rilevamento delle anomalie",
      "21 test di qualità dei dati e una tabella giornaliera che valuta ogni giornata di dati",
    ],
    skills: ["Orchestrazione", "Modellazione dei dati", "Qualità dei dati"],
    tags: en.card.tags,
  },

  meta: [
    { label: "Ruolo", value: "Unico sviluppatore" },
    { label: "Ambito", value: "Ingestione, data lake, orchestrazione, modellazione del data warehouse, qualità dei dati" },
    { label: "Stato", value: "Funzionante dall'inizio alla fine, dashboard in sviluppo" },
  ],

  facts: [
    { value: "02:00", label: "batch giornaliero, orchestrato con Airflow" },
    { value: "21", label: "test di qualità dei dati in dbt" },
    { value: "5.282", label: "aeroporti usati per validare le letture a terra" },
    { value: "15 min", label: "intervallo di interrogazione, entro la quota gratuita dell'API" },
  ],

  architecture: {
    ...en.architecture,
    title: "Da un'API con dati in tempo reale a tabelle testate",
    paragraphs: [
      "L'ingestione gira in locale. Ogni 15 minuti un producer in Python interroga l'API di OpenSky e pubblica un evento per aeromobile su un topic Redpanda in Docker. Spark Structured Streaming legge il topic e scrive il payload grezzo in Parquet, partizionato per data, con un checkpoint che garantisce che i riavvii non perdano né duplichino eventi.",
      "Il resto è un batch giornaliero. Alle 02:00 Airflow carica su Google Cloud Storage le giornate già chiuse, mantenendo le partizioni per data, e BigQuery le legge da lì. Se il caricamento riesce, Airflow esegue dbt. Da quel punto in poi è tutto SQL gestito da dbt: Silver interpreta e tipizza il JSON grezzo, Gold lo trasforma in uno schema a stella per la reportistica.",
      "Ogni build di dbt esegue anche i test di qualità dei dati, così un lotto difettoso emerge prima che qualcuno legga un report basato su di esso.",
    ],
    stack: [
      { group: "Ingestione", items: en.architecture.stack[0].items },
      { group: "Streaming", items: en.architecture.stack[1].items },
      { group: "Orchestrazione", items: en.architecture.stack[2].items },
      { group: "Archiviazione", items: ["Parquet", "Partizionamento Hive", "Google Cloud Storage"] },
      { group: "Data warehouse", items: en.architecture.stack[4].items },
    ],
  },

  systemsIntro: "Raggruppati per fase della pipeline.",
  groups: [
    {
      name: "Ingestione e orchestrazione",
      description: "Portare gli eventi grezzi nel data lake senza perderne nessuno ed eseguire il batch giornaliero.",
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
            "Carica solo giornate chiuse. La partizione di oggi aspetta il giorno dopo, perché Spark potrebbe ancora scriverci.",
            "Idempotente: i file già presenti nel bucket vengono saltati, quindi il job si può ripetere senza rischi.",
          ],
        },
        {
          id: "orchestration",
          title: "Orchestrazione giornaliera con Airflow",
          intro: "Un DAG esegue il batch ogni giorno alle 02:00: prima il caricamento, poi dbt.",
          points: [
            "dbt parte solo se il caricamento riesce, così i modelli non vengono mai ricostruiti su un caricamento incompleto.",
            "Ogni task viene ritentato due volte, a cinque minuti di distanza, e può essere attiva una sola esecuzione alla volta.",
            "Se manca la cartella Bronze, il caricamento fallisce di proposito, così il problema emerge in Airflow invece di passare per un'esecuzione vuota.",
            "Airflow gira in Docker, con dbt in un ambiente virtuale separato per evitare conflitti tra le dipendenze.",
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
          id: "daily-quality",
          title: "Tabella giornaliera di qualità dei dati",
          intro: "Una riga al giorno che risponde a una domanda semplice: ci si può fidare dei dati di quel giorno?",
          points: [
            "Copertura: quante delle 96 interrogazioni previste in una giornata completa sono arrivate, per non confrontare giornate incomplete con giornate complete.",
            "Percentuale di letture senza posizione e percentuale di letture sospette, come un aeromobile indicato a terra a più di 100 m/s.",
            "I test mostrano se un'esecuzione ha problemi; questa tabella conserva lo storico, così la qualità si può seguire nel tempo.",
          ],
        },
        {
          id: "model-tests",
          title: "Test sui modelli",
          intro: "Test generici di dbt sulle tabelle Gold.",
          points: [
            "Chiavi univoche e non nulle, una riga al giorno nella tabella di qualità, e ogni riga dei fatti per aeromobile collegata a un aeromobile nella dimensione.",
            "Categorie di anomalia limitate ai quattro valori ammessi.",
          ],
        },
      ],
    },
  ],

  decisions: [
    {
      choice: "Batch giornaliero invece dell'elaborazione in tempo reale",
      why: "I report sono metriche giornaliere. Caricare ogni giornata una volta chiusa dà lo stesso risultato con meno componenti da gestire e costi più bassi.",
    },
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
