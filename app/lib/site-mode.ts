import { headers } from "next/headers";
import { modeFromHost, type SiteMode } from "./site-hosts";

/*
  Mode of the current request, from its host (see lib/site-hosts.ts).
  Contact details are rendered on every host except upwork.lmps.dev,
  where they are absent (not hidden).
*/

export type { SiteMode } from "./site-hosts";

export const UPWORK_PROFILE_URL = "https://www.upwork.com/freelancers/~012cc8d15a10f01935";

export async function getHost(): Promise<string> {
  const h = await headers();
  return (h.get("x-forwarded-host") ?? h.get("host") ?? "lmps.dev").toLowerCase();
}

export async function getSiteMode(): Promise<SiteMode> {
  return modeFromHost(await getHost());
}
