"use client";

import { Mic } from "lucide-react";

/*
  Button that opens Ava and starts the conversation (the "ava-open" event is handled in ava.tsx).
  The click is the user gesture the browser needs for the microphone.
*/
export function AvaInvite({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("ava-open"))}
      className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 shadow-[0_0_40px_rgba(255,255,255,0.12)] transition hover:scale-[1.03]"
    >
      <Mic className="h-4 w-4" />
      {label}
    </button>
  );
}
