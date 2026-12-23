/*
  One site, served on several hosts. The host decides the mode:
  - lmps.dev            → "main": a welcome page where the visitor chooses an area
  - data.lmps.dev       → "data": the portfolio opens on data engineering
  - software.lmps.dev   → "software": the portfolio opens on software and AI
  - upwork.lmps.dev     → "upwork": clean version for Upwork (no phone, no CV)
  Case studies (/work/...) work on every host.
  No server-only imports here: proxy.ts and client components use this file too.

  Local testing: http://data.localhost:3000, http://software.localhost:3000, http://upwork.localhost:3000
*/

export type SiteMode = "main" | "data" | "software" | "upwork";
export type Area = "data" | "software";

export function modeFromHost(host: string): SiteMode {
  const h = host.toLowerCase();
  if (h.startsWith("upwork.")) return "upwork";
  if (h.startsWith("data.")) return "data";
  if (h.startsWith("software.")) return "software";
  return "main";
}

/** The area a mode opens on, or null for the welcome page and Upwork */
export function areaOf(mode: SiteMode): Area | null {
  return mode === "data" || mode === "software" ? mode : null;
}

/** ("lmps.dev", "data") -> "https://data.lmps.dev", ("localhost:3000", "data") -> "http://data.localhost:3000" */
export function areaOrigin(host: string, area: Area): string {
  const base = host.toLowerCase().replace(/^(www|data|software|upwork)\./, "");
  const local = /^localhost(:\d+)?$/.test(base);
  return `${local ? "http" : "https"}://${area}.${base}`;
}
