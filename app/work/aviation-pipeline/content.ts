import type { CaseStudy } from "../types";

/* Data engineering case study. Diagram: components/diagrams.tsx ("aviation-pipeline"). */

export const aviationPipeline: CaseStudy = {
  slug: "aviation-pipeline",
  category: "data",
  name: "Aviation Telemetry Pipeline",
  tagline: "Live flight data, collected every 15 minutes and processed daily into a tested star schema in BigQuery.",
  summary:
    "Every 15 minutes the pipeline collects the live position of every aircraft reported by the OpenSky Network and stores it through Kafka and Spark. Once a day, Airflow uploads the closed day to a cloud data lake and rebuilds the BigQuery models with dbt. The source data is live; the processing is a daily batch, which is what daily reports need. The output is a set of tested tables for reporting: an aircraft catalogue, daily metrics per aircraft and a list of flights flying outside normal civil limits. The same pattern fits any business that tracks moving assets, such as delivery fleets, vehicles or field sensors.",

  media: {
    screenshots: [
      {
        src: "/work/aviation-pipeline/redpanda-topic.png",
        alt: "Redpanda Console showing the vuelos_telemetria topic with millions of messages, one per aircraft",
        width: 1770,
        height: 640,
        caption: "Ingestion in Redpanda: every poll of the OpenSky API becomes one message per aircraft on the vuelos_telemetria topic, kept for 7 days.",
      },
      {
        src: "/work/aviation-pipeline/gcs-bronze-partitions.png",
        alt: "Google Cloud Storage bucket with the Bronze layer split into one folder per ingestion date",
        width: 1610,
        height: 593,
        caption: "The data lake in Google Cloud Storage: Bronze keeps one folder per day (ingestion_date=YYYY-MM-DD), so BigQuery only reads the days a query needs.",
      },
      {
        src: "/work/aviation-pipeline/dbt-lineage.png",
        alt: "dbt lineage: the raw Bronze source feeds the Silver model, which feeds four Gold models",
        width: 970,
        height: 452,
        caption: "dbt lineage: the Bronze source feeds one Silver model, and every Gold table is built from Silver.",
      },
      {
        src: "/work/aviation-pipeline/bigquery-daily-data-quality.png",
        alt: "BigQuery results of the daily data quality table, one row per day",
        width: 1476,
        height: 572,
        caption:
          "The daily data quality table in BigQuery. Full days reach 96 of 96 polls and about 850,000 readings; the early test days show low coverage, so they are kept out of daily comparisons.",
      },
      {
        src: "/work/aviation-pipeline/airflow-dag-graph.png",
        alt: "Airflow graph of the DAG: upload_bronze runs first, then build_models",
        width: 780,
        height: 210,
        caption: "The DAG has two tasks: build_models (dbt build) only starts once upload_bronze has finished successfully.",
      },
      {
        src: "/work/aviation-pipeline/airflow-dag-run-history.png",
        alt: "Airflow run history: seven scheduled daily runs, all successful",
        width: 1919,
        height: 906,
        caption: "Run history: one scheduled run per day, all successful, with the duration of each run.",
      },
      {
        src: "/work/aviation-pipeline/airflow-dag-runs.png",
        alt: "Airflow overview of the daily DAG: seven runs in a row with both tasks green and no failed tasks",
        width: 1919,
        height: 912,
        caption:
          "The daily DAG in Airflow. It has run every night at 02:00 since December 17 without a failure: first the upload of the closed day, then dbt build.",
      },
    ],
  },

  links: [{ label: "View the code on GitHub", href: "https://github.com/straccia75/data-engineering" }],

  card: {
    kicker: "Data engineering · Personal project",
    blurb: "Live aircraft positions, collected every 15 minutes and processed daily into tested reporting tables.",
    points: [
      "Kafka and Spark ingestion into a partitioned Bronze layer",
      "Daily batch orchestrated with Airflow: cloud upload, then dbt",
      "Incremental Silver and star-schema Gold in BigQuery, with anomaly detection",
      "21 data quality tests and a daily table that scores each day of data",
    ],
    skills: ["Orchestration", "Data Modelling", "Data Quality"],
    tags: ["Python", "Kafka", "PySpark", "Airflow", "BigQuery", "dbt"],
  },

  meta: [
    { label: "Role", value: "Sole engineer" },
    { label: "Scope", value: "Ingestion, data lake, orchestration, warehouse modelling, data quality" },
    { label: "Status", value: "Running end to end, dashboard in progress" },
  ],

  facts: [
    { value: "02:00", label: "daily batch, orchestrated with Airflow" },
    { value: "21", label: "data quality tests in dbt" },
    { value: "5,282", label: "airports used to validate ground readings" },
    { value: "15 min", label: "polling interval, within the free API quota" },
  ],

  architecture: {
    title: "From a live API to tested tables",
    diagram: "aviation-pipeline",
    paragraphs: [
      "Ingestion runs locally. Every 15 minutes a Python producer polls the OpenSky API and publishes one event per aircraft to a Redpanda topic in Docker. Spark Structured Streaming reads the topic and writes the raw payload to Parquet, partitioned by date, with a checkpoint so restarts never lose or duplicate events.",
      "The rest is a daily batch. At 02:00 Airflow uploads the days that are already closed to Google Cloud Storage, keeping the date partitions, and BigQuery reads them from there. If the upload succeeds, Airflow runs dbt. Everything after that point is SQL managed by dbt: Silver parses and types the raw JSON, Gold reshapes it into a star schema for reporting.",
      "Every dbt build also runs the data quality tests, so a bad batch is visible before anyone reads a report built on it.",
    ],
    stack: [
      { group: "Ingestion", items: ["Python", "requests", "kafka-python"] },
      { group: "Streaming", items: ["Redpanda (Kafka API)", "PySpark Structured Streaming", "Docker Compose"] },
      { group: "Orchestration", items: ["Apache Airflow", "Docker"] },
      { group: "Storage", items: ["Parquet", "Hive partitioning", "Google Cloud Storage"] },
      { group: "Warehouse", items: ["BigQuery", "BigQuery GIS", "dbt", "dbt Cloud", "Standard SQL"] },
    ],
  },

  systemsIntro: "Grouped by stage of the pipeline.",
  groups: [
    {
      name: "Ingestion and orchestration",
      description: "Getting raw events into the lake without losing any, and running the daily batch.",
      systems: [
        {
          id: "producer",
          title: "API producer",
          intro: "Polls the OpenSky API and turns each response into individual events.",
          points: [
            "One Kafka event per aircraft, so downstream consumers process aircraft independently.",
            "Polling every 15 minutes keeps the producer inside the daily credit limit of the free API.",
            "Failed calls are logged and the loop continues, so one bad response does not stop ingestion.",
            "Only record counts are logged, never payloads, to keep memory and logs flat.",
          ],
        },
        {
          id: "bronze",
          title: "Streaming to Bronze",
          intro: "Spark Structured Streaming writes the raw stream to Parquet.",
          points: [
            "The payload is stored untouched as JSON, so a change in the source schema never breaks ingestion and every record can be reprocessed.",
            "Each event gets its broker timestamp and an ingestion date, used as the partition key.",
            "A checkpoint directory tracks offsets: after a restart the stream continues where it stopped.",
          ],
        },
        {
          id: "lake-sync",
          title: "Data lake sync",
          intro: "Uploads Bronze to Google Cloud Storage.",
          points: [
            "Keeps the date partition layout, so BigQuery and Spark can skip days they do not need.",
            "Uploads closed days only. Today's partition waits until the next day, because Spark may still be writing to it.",
            "Idempotent: files already in the bucket are skipped, so the job can be repeated safely.",
          ],
        },
        {
          id: "orchestration",
          title: "Daily orchestration with Airflow",
          intro: "One DAG runs the batch every day at 02:00: first the upload, then dbt.",
          points: [
            "dbt only runs if the upload succeeds, so the models are never rebuilt on an incomplete load.",
            "Each task is retried twice, five minutes apart, and only one run can be active at a time.",
            "If the Bronze folder is missing, the upload fails on purpose, so the problem shows up in Airflow instead of passing as an empty run.",
            "Airflow runs in Docker, with dbt in its own virtual environment so their dependencies never conflict.",
          ],
        },
      ],
    },
    {
      name: "Warehouse modelling",
      description: "Turning raw JSON into tables people can report on.",
      systems: [
        {
          id: "silver",
          title: "Incremental Silver layer",
          intro: "Parses the raw payload into typed columns, one row per aircraft event.",
          points: [
            "Incremental dbt model with insert_overwrite: each run replaces only the latest day and the day before it.",
            "Events have no natural unique key, so replacing whole day partitions is what makes re-runs safe.",
            "Defensive casting turns malformed sensor values into nulls instead of failing the run.",
          ],
        },
        {
          id: "gold",
          title: "Star schema in Gold",
          intro: "One dimension and two fact tables for reporting.",
          points: [
            "Aircraft dimension with the latest call sign and country per aircraft, deduplicated with a window function.",
            "Daily fact table per aircraft: readings received, highest speed and highest altitude.",
            "Static attributes live only in the dimension, so the fact tables stay narrow and cheaper to scan.",
          ],
        },
        {
          id: "anomalies",
          title: "Anomaly detection",
          intro: "Flags aircraft flying outside normal civil limits, separating sensor noise from real readings.",
          points: [
            "Limits set above normal civil traffic: 380 m/s ground speed (airliners with a strong tailwind reach about 370) and 16,000 m (business jets fly up to about 15,500).",
            "Evaluated per aircraft and day. A single reading above a limit is an isolated spike, two or more are a sustained reading.",
            "Counting readings works the same whether the producer polls every minute or every 15 minutes.",
          ],
        },
      ],
    },
    {
      name: "Data quality",
      description: "Catching bad data before it reaches a report.",
      systems: [
        {
          id: "physics-tests",
          title: "Physical limit tests",
          intro: "Checks every reading against what an aircraft can physically report.",
          points: [
            "Coordinates within range, no negative speeds, altitudes between -300 m and 18,500 m.",
            "Aircraft reported on the ground at take-off speed or above are flagged.",
            "Tests run as warnings: they surface problems without stopping the pipeline.",
          ],
        },
        {
          id: "airport-check",
          title: "Ground altitude against the nearest airport",
          intro: "Replaces a fixed altitude threshold that flagged every aircraft parked at a high airport.",
          points: [
            "Reference table of 5,282 large and medium airports with their elevation, built from the public OurAirports dataset and loaded as a dbt seed.",
            "Each aircraft on the ground is matched to the closest airport within 5 km with BigQuery geography functions.",
            "A reading is flagged when it differs from the airport elevation by more than 300 m, which covers normal changes in air pressure.",
          ],
        },
        {
          id: "daily-quality",
          title: "Daily data quality table",
          intro: "One row per day that answers a simple question: can the data from this day be trusted?",
          points: [
            "Coverage: how many of the 96 polls expected in a full day were received, so incomplete days are not compared with full ones.",
            "Share of readings without a position, and share of suspicious readings, such as an aircraft reported on the ground at more than 100 m/s.",
            "Tests show whether a run has problems; this table keeps the history, so quality can be followed over time.",
          ],
        },
        {
          id: "model-tests",
          title: "Model tests",
          intro: "Generic dbt tests on the Gold tables.",
          points: [
            "Unique and not-null keys, one row per day in the quality table, and every aircraft fact row linked to an aircraft in the dimension.",
            "Anomaly categories restricted to the four accepted values.",
          ],
        },
      ],
    },
  ],

  decisions: [
    {
      choice: "Daily batch instead of real-time processing",
      why: "The reports are daily metrics. Loading each day once it is closed gives the same result with fewer moving parts and lower cost.",
    },
    {
      choice: "Raw JSON in Bronze instead of parsing on ingestion",
      why: "The source can change its format without breaking the stream, and any day can be reprocessed from the original data.",
    },
    {
      choice: "Redpanda instead of Apache Kafka",
      why: "Same Kafka API in a single container with no ZooKeeper, enough for a single-node setup.",
    },
    {
      choice: "Partitioning by ingestion date",
      why: "Spark, Cloud Storage and BigQuery can all skip the days a query does not need, and a single day can be rebuilt on its own.",
    },
    {
      choice: "Replace day partitions instead of merging rows",
      why: "Events have no unique key to merge on. Replacing whole days makes every run safe to repeat and picks up late data.",
    },
    {
      choice: "Airport elevation instead of a fixed altitude threshold",
      why: "A fixed limit flagged every aircraft parked at a high airport. Checking against the real airport removes those false alarms.",
    },
    {
      choice: "Two readings before calling something an anomaly",
      why: "One out-of-range reading is usually sensor noise. Requiring two keeps the anomaly table useful for review.",
    },
  ],

  cta: {
    title: "Need data you can trust?",
    text: "Pipelines, data lakes and warehouse models that turn raw events into tables your team can report on.",
  },
};
