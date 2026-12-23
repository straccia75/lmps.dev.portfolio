import type { CaseStudy } from "../types";
import { aviationPipeline as en } from "./content";

/* Aviation pipeline case study in Spanish. Diagram and stack items come from the English version. */

export const aviationPipelineEs: CaseStudy = {
  ...en,
  name: "Pipeline de telemetría aérea",
  tagline: "Datos de vuelos en vivo, recogidos cada 15 minutos y procesados a diario en un esquema en estrella probado en BigQuery.",
  summary:
    "Cada 15 minutos el pipeline recoge la posición en vivo de cada aeronave que reporta OpenSky Network y la guarda a través de Kafka y Spark. Una vez al día, Airflow sube el día cerrado a un data lake en la nube y reconstruye los modelos de BigQuery con dbt. Los datos de origen son en vivo; el procesamiento es un batch diario, que es lo que necesitan los reportes diarios. El resultado es un conjunto de tablas probadas para reportes: un catálogo de aeronaves, métricas diarias por aeronave y una lista de vuelos fuera de los límites normales de la aviación civil. El mismo patrón sirve para cualquier negocio que siga activos en movimiento, como flotas de reparto, vehículos o sensores en campo.",

  media: {
    screenshots: [
      {
        ...en.media!.screenshots![0],
        alt: "Vista general de Airflow del DAG diario: siete ejecuciones seguidas con las dos tareas en verde y ninguna tarea fallida",
        caption: "El DAG diario en Airflow. Ha corrido cada noche a las 02:00 desde el 17 de diciembre sin fallos: primero la subida del día cerrado y después dbt build.",
      },
      {
        ...en.media!.screenshots![1],
        alt: "Historial de ejecuciones en Airflow: siete ejecuciones diarias programadas, todas correctas",
        caption: "Historial de ejecuciones: una ejecución programada al día, todas correctas, con la duración de cada una.",
      },
      {
        ...en.media!.screenshots![2],
        alt: "Resultados en BigQuery de la tabla diaria de calidad de datos, una fila por día",
        caption: "La tabla diaria de calidad de datos en BigQuery. Los días completos llegan a 96 de 96 consultas y unas 850.000 lecturas; los primeros días de prueba tienen poca cobertura, así que no se usan para comparar días.",
      },
      {
        ...en.media!.screenshots![3],
        alt: "Lineage de dbt: la fuente Bronze alimenta el modelo Silver, que alimenta cuatro modelos Gold",
        caption: "Lineage de dbt: la fuente Bronze alimenta un único modelo Silver, y todas las tablas Gold se construyen a partir de Silver.",
      },
      {
        ...en.media!.screenshots![4],
        alt: "Grafo del DAG en Airflow: primero corre upload_bronze y después build_models",
        caption: "El DAG tiene dos tareas: build_models (dbt build) solo empieza cuando upload_bronze termina correctamente.",
      },
      {
        ...en.media!.screenshots![5],
        alt: "Bucket de Google Cloud Storage con la capa Bronze dividida en una carpeta por fecha de ingesta",
        caption: "El data lake en Google Cloud Storage: Bronze guarda una carpeta por día (ingestion_date=AAAA-MM-DD), así BigQuery solo lee los días que necesita una consulta.",
      },
      {
        ...en.media!.screenshots![6],
        alt: "Redpanda Console con el topic vuelos_telemetria y millones de mensajes, uno por aeronave",
        caption: "La ingesta en Redpanda: cada consulta a la API de OpenSky se convierte en un mensaje por aeronave en el topic vuelos_telemetria, que se guarda 7 días.",
      },
    ],
  },

  links: [{ label: "Ver el código en GitHub", href: en.links![0].href }],

  card: {
    kicker: "Ingeniería de datos · Proyecto personal",
    blurb: "Posiciones de aeronaves en vivo, recogidas cada 15 minutos y procesadas a diario en tablas probadas para reportes.",
    points: [
      "Ingesta con Kafka y Spark hacia una capa Bronze particionada",
      "Batch diario orquestado con Airflow: subida a la nube y después dbt",
      "Silver incremental y Gold en estrella en BigQuery, con detección de anomalías",
      "21 tests de calidad de datos y una tabla diaria que evalúa cada día de datos",
    ],
    skills: ["Orquestación", "Modelado de datos", "Calidad de datos"],
    tags: en.card.tags,
  },

  meta: [
    { label: "Rol", value: "Único ingeniero" },
    { label: "Alcance", value: "Ingesta, data lake, orquestación, modelado del data warehouse, calidad de datos" },
    { label: "Estado", value: "Funcionando de principio a fin, dashboard en desarrollo" },
  ],

  facts: [
    { value: "02:00", label: "batch diario, orquestado con Airflow" },
    { value: "21", label: "tests de calidad de datos en dbt" },
    { value: "5.282", label: "aeropuertos usados para validar lecturas en tierra" },
    { value: "15 min", label: "intervalo de consulta, dentro de la cuota gratuita de la API" },
  ],

  architecture: {
    ...en.architecture,
    title: "De una API en vivo a tablas probadas",
    paragraphs: [
      "La ingesta corre en local. Cada 15 minutos un producer en Python consulta la API de OpenSky y publica un evento por aeronave en un topic de Redpanda en Docker. Spark Structured Streaming lee el topic y escribe el payload en bruto en Parquet, particionado por fecha, con un checkpoint para que los reinicios nunca pierdan ni dupliquen eventos.",
      "El resto es un batch diario. A las 02:00 Airflow sube a Google Cloud Storage los días que ya están cerrados, manteniendo las particiones por fecha, y BigQuery los lee desde ahí. Si la subida termina bien, Airflow ejecuta dbt. A partir de ese punto todo es SQL gestionado con dbt: Silver interpreta y tipa el JSON en bruto, y Gold lo transforma en un esquema en estrella para reportes.",
      "Cada build de dbt ejecuta también los tests de calidad de datos, así un lote defectuoso se detecta antes de que alguien lea un reporte construido sobre él.",
    ],
    stack: [
      { group: "Ingesta", items: en.architecture.stack[0].items },
      { group: "Streaming", items: en.architecture.stack[1].items },
      { group: "Orquestación", items: en.architecture.stack[2].items },
      { group: "Almacenamiento", items: ["Parquet", "Particionado Hive", "Google Cloud Storage"] },
      { group: "Data warehouse", items: en.architecture.stack[4].items },
    ],
  },

  systemsIntro: "Agrupados por etapa del pipeline.",
  groups: [
    {
      name: "Ingesta y orquestación",
      description: "Llevar los eventos en bruto al data lake sin perder ninguno y ejecutar el batch diario.",
      systems: [
        {
          id: "producer",
          title: "Producer de la API",
          intro: "Consulta la API de OpenSky y convierte cada respuesta en eventos individuales.",
          points: [
            "Un evento de Kafka por aeronave, para que los consumidores posteriores procesen cada aeronave por separado.",
            "Consultar cada 15 minutos mantiene al producer dentro del límite diario de créditos de la API gratuita.",
            "Las llamadas fallidas se registran y el ciclo continúa, así una respuesta mala no detiene la ingesta.",
            "En los logs solo se registran conteos de registros, nunca payloads, para mantener estables la memoria y los logs.",
          ],
        },
        {
          id: "bronze",
          title: "Streaming hacia Bronze",
          intro: "Spark Structured Streaming escribe el flujo en bruto en Parquet.",
          points: [
            "El payload se guarda intacto como JSON, así un cambio en el esquema de la fuente nunca rompe la ingesta y cualquier registro se puede reprocesar.",
            "Cada evento recibe la marca de tiempo del broker y una fecha de ingesta, que se usa como clave de partición.",
            "Un directorio de checkpoint lleva el control de los offsets: tras un reinicio, el stream sigue donde se detuvo.",
          ],
        },
        {
          id: "lake-sync",
          title: "Sincronización del data lake",
          intro: "Sube la capa Bronze a Google Cloud Storage.",
          points: [
            "Mantiene la estructura de particiones por fecha, así BigQuery y Spark pueden saltarse los días que no necesitan.",
            "Sube solo días cerrados. La partición de hoy espera al día siguiente, porque Spark puede estar escribiendo en ella.",
            "Idempotente: los archivos que ya están en el bucket se omiten, así el job se puede repetir sin riesgo.",
          ],
        },
        {
          id: "orchestration",
          title: "Orquestación diaria con Airflow",
          intro: "Un DAG ejecuta el batch todos los días a las 02:00: primero la subida y después dbt.",
          points: [
            "dbt solo corre si la subida termina bien, así los modelos nunca se reconstruyen sobre una carga incompleta.",
            "Cada tarea se reintenta dos veces, con cinco minutos de diferencia, y solo puede haber una ejecución activa a la vez.",
            "Si falta la carpeta Bronze, la subida falla a propósito, así el problema se ve en Airflow en lugar de pasar como una ejecución vacía.",
            "Airflow corre en Docker, con dbt en su propio entorno virtual para que sus dependencias nunca entren en conflicto.",
          ],
        },
      ],
    },
    {
      name: "Modelado del data warehouse",
      description: "Convertir el JSON en bruto en tablas sobre las que se puede reportar.",
      systems: [
        {
          id: "silver",
          title: "Capa Silver incremental",
          intro: "Interpreta el payload en bruto en columnas tipadas, una fila por evento de aeronave.",
          points: [
            "Modelo incremental de dbt con insert_overwrite: cada ejecución reemplaza solo el último día y el anterior.",
            "Los eventos no tienen una clave única natural, así que reemplazar particiones de días completos es lo que hace seguras las re-ejecuciones.",
            "El casteo defensivo convierte los valores de sensor mal formados en nulos en lugar de hacer fallar la ejecución.",
          ],
        },
        {
          id: "gold",
          title: "Esquema en estrella en Gold",
          intro: "Una dimensión y dos tablas de hechos para reportes.",
          points: [
            "Dimensión de aeronaves con el último indicativo y el país de cada una, deduplicada con una window function.",
            "Tabla de hechos diaria por aeronave: lecturas recibidas, velocidad máxima y altitud máxima.",
            "Los atributos estáticos viven solo en la dimensión, así las tablas de hechos son estrechas y más baratas de consultar.",
          ],
        },
        {
          id: "anomalies",
          title: "Detección de anomalías",
          intro: "Marca las aeronaves que vuelan fuera de los límites civiles normales, separando el ruido de los sensores de las lecturas reales.",
          points: [
            "Límites por encima del tráfico civil normal: 380 m/s de velocidad respecto al suelo (los aviones comerciales con fuerte viento de cola llegan a unos 370) y 16.000 m (los jets ejecutivos vuelan hasta unos 15.500).",
            "Se evalúa por aeronave y día. Una sola lectura por encima de un límite es un pico aislado; dos o más son una lectura sostenida.",
            "Contar lecturas funciona igual tanto si el producer consulta cada minuto como cada 15 minutos.",
          ],
        },
      ],
    },
    {
      name: "Calidad de datos",
      description: "Detectar datos malos antes de que lleguen a un reporte.",
      systems: [
        {
          id: "physics-tests",
          title: "Tests de límites físicos",
          intro: "Compara cada lectura con lo que una aeronave puede reportar físicamente.",
          points: [
            "Coordenadas dentro de rango, sin velocidades negativas, altitudes entre -300 m y 18.500 m.",
            "Se marcan las aeronaves reportadas en tierra a velocidad de despegue o superior.",
            "Los tests corren como advertencias: muestran los problemas sin detener el pipeline.",
          ],
        },
        {
          id: "airport-check",
          title: "Altitud en tierra frente al aeropuerto más cercano",
          intro: "Sustituye un umbral fijo de altitud que marcaba a cada aeronave estacionada en un aeropuerto en altura.",
          points: [
            "Tabla de referencia con 5.282 aeropuertos grandes y medianos y su elevación, construida con el dataset público OurAirports y cargada como seed de dbt.",
            "Cada aeronave en tierra se asocia al aeropuerto más cercano dentro de 5 km con las funciones geográficas de BigQuery.",
            "Una lectura se marca cuando difiere de la elevación del aeropuerto en más de 300 m, margen que cubre los cambios normales de presión atmosférica.",
          ],
        },
        {
          id: "daily-quality",
          title: "Tabla diaria de calidad de datos",
          intro: "Una fila por día que responde una pregunta simple: ¿se puede confiar en los datos de ese día?",
          points: [
            "Cobertura: cuántas de las 96 consultas esperadas en un día completo llegaron, para no comparar días incompletos con días completos.",
            "Porcentaje de lecturas sin posición y porcentaje de lecturas sospechosas, como una aeronave reportada en tierra a más de 100 m/s.",
            "Los tests muestran si una ejecución tiene problemas; esta tabla guarda el historial, así se puede seguir la calidad en el tiempo.",
          ],
        },
        {
          id: "model-tests",
          title: "Tests de modelos",
          intro: "Tests genéricos de dbt sobre las tablas Gold.",
          points: [
            "Claves únicas y no nulas, una fila por día en la tabla de calidad, y cada fila de hechos por aeronave vinculada a una aeronave de la dimensión.",
            "Categorías de anomalía limitadas a los cuatro valores aceptados.",
          ],
        },
      ],
    },
  ],

  decisions: [
    {
      choice: "Batch diario en lugar de procesamiento en tiempo real",
      why: "Los reportes son métricas diarias. Cargar cada día una vez cerrado da el mismo resultado con menos piezas en movimiento y menor costo.",
    },
    {
      choice: "JSON en bruto en Bronze en lugar de interpretarlo en la ingesta",
      why: "La fuente puede cambiar de formato sin romper el stream, y cualquier día se puede reprocesar desde los datos originales.",
    },
    {
      choice: "Redpanda en lugar de Apache Kafka",
      why: "La misma API de Kafka en un solo contenedor y sin ZooKeeper, suficiente para una instalación de un solo nodo.",
    },
    {
      choice: "Particionado por fecha de ingesta",
      why: "Spark, Cloud Storage y BigQuery pueden saltarse los días que una consulta no necesita, y un solo día se puede reconstruir por separado.",
    },
    {
      choice: "Reemplazar particiones diarias en lugar de fusionar filas",
      why: "Los eventos no tienen una clave única para fusionar. Reemplazar días completos hace que cada ejecución se pueda repetir y recoge los datos que llegan tarde.",
    },
    {
      choice: "Elevación del aeropuerto en lugar de un umbral fijo",
      why: "Un límite fijo marcaba a cada aeronave estacionada en un aeropuerto en altura. Compararla con el aeropuerto real elimina esas falsas alarmas.",
    },
    {
      choice: "Dos lecturas antes de llamarlo anomalía",
      why: "Una sola lectura fuera de rango suele ser ruido del sensor. Exigir dos mantiene útil la tabla de anomalías para revisión.",
    },
  ],

  cta: {
    title: "¿Necesitas datos en los que puedas confiar?",
    text: "Pipelines, data lakes y modelos de data warehouse que convierten eventos en bruto en tablas sobre las que tu equipo puede reportar.",
  },
};
