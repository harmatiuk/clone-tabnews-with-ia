import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { createRequire } from "node:module";

// O "next start" só carrega os arquivos .env de produção. Localmente as
// credenciais do banco ficam no .env.development; no CI elas já vêm do
// ambiente, e variáveis já definidas não são sobrescritas.
if (existsSync(".env.development")) {
  process.loadEnvFile(".env.development");
}

const require = createRequire(import.meta.url);
const NEXT_BIN = require.resolve("next/dist/bin/next");

const PORT = process.env.TEST_PORT ?? "3100";
const BASE_URL = `http://localhost:${PORT}`;

async function waitForServer(url, timeoutMs = 30_000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      await fetch(url);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }
  throw new Error(`Servidor não respondeu em ${url} após ${timeoutMs}ms`);
}

export default async function setup({ provide }) {
  const server = spawn(process.execPath, [NEXT_BIN, "start", "--port", PORT], {
    stdio: "inherit",
    // Cria um grupo de processos próprio para que o teardown consiga
    // encerrar também o processo filho "next-server" iniciado pelo CLI.
    detached: true,
  });

  const exited = new Promise((_, reject) => {
    server.once("exit", (code) =>
      reject(
        new Error(
          `next start encerrou com código ${code}. Rode "npm run build" antes dos testes.`,
        ),
      ),
    );
  });

  await Promise.race([waitForServer(BASE_URL), exited]);
  provide("baseUrl", BASE_URL);

  return async () => {
    server.removeAllListeners("exit");
    if (server.exitCode !== null || server.signalCode !== null) return;

    const stopped = new Promise((resolve) => server.once("exit", resolve));
    try {
      // PID negativo envia o sinal para o grupo inteiro (CLI + next-server).
      process.kill(-server.pid, "SIGTERM");
    } catch {
      server.kill("SIGTERM");
    }
    await stopped;
  };
}
