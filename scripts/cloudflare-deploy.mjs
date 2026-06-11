import { spawnSync } from "node:child_process";

function run(command, args, options = {}) {
  const result = spawnSync(command, args, {
    stdio: "inherit",
    shell: true,
    ...options,
  });

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

// Workers Builds exposes build variables in the shell during deploy.
// Dashboard "secrets" alone may not bind on `wrangler deploy` — upload explicitly.
if (process.env.RESEND_API_KEY) {
  run("npx", ["wrangler", "secret", "put", "RESEND_API_KEY"], {
    stdio: ["pipe", "inherit", "inherit"],
    input: process.env.RESEND_API_KEY,
  });
}

run("npx", ["wrangler", "deploy"]);
