let bindings: Record<string, unknown> = {};

export function setWorkerBindings(env: unknown) {
  bindings = env && typeof env === "object" ? (env as Record<string, unknown>) : {};
}

export function getWorkerEnv(key: string): string | undefined {
  const fromBinding = bindings[key];
  if (typeof fromBinding === "string") return fromBinding;

  const fromProcess = process.env[key];
  return typeof fromProcess === "string" ? fromProcess : undefined;
}

export function getWorkerEnvDiagnostics() {
  const knownKeys = ["RESEND_API_KEY", "RESEND_FROM_EMAIL", "OWNER_EMAIL"] as const;

  return {
    envKeyCount: Object.keys(bindings).length,
    known: Object.fromEntries(
      knownKeys.map((key) => [key, typeof bindings[key] === "string" || Boolean(process.env[key])]),
    ),
  };
}
