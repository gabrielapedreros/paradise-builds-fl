import { getWorkerEnv } from "@/lib/worker-env";

// Server-only config. The .server.ts suffix prevents Vite from bundling
// this file into the client — values here never reach the browser.
//
// On Cloudflare Workers, env binds at REQUEST time. Module-scope reads
// (e.g. `const x = process.env.X`) resolve to undefined — always read
// process.env INSIDE a function or handler.
//
// Do not import `vite` or call `loadEnv` here — that breaks Cloudflare Workers.

function readEnv(key: string): string | undefined {
  return getWorkerEnv(key);
}

export function getServerConfig() {
  return {
    nodeEnv: getWorkerEnv("NODE_ENV"),
    resendApiKey: readEnv("RESEND_API_KEY"),
    fromEmail:
      readEnv("RESEND_FROM_EMAIL") ??
      "Paradise Homes Remodeling <contact@paradisebuildsfl.com>",
    ownerEmail: readEnv("OWNER_EMAIL") ?? "contact@paradisebuildsfl.com",
  };
}
