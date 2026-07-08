#!/usr/bin/env node
/**
 * ollama-delegate.mjs
 *
 * Small, dependency-free CLI to delegate a text task to a local Ollama server
 * (which may itself proxy an Ollama Cloud model such as GLM). Intended to be
 * called by Claude Code so that repetitive / bulk generation work is handled by
 * the local model instead of spending Claude tokens.
 *
 * Requires Node 18+ (uses global fetch). This repo runs on Node 22.
 *
 * Usage:
 *   node scripts/ollama-delegate.mjs "your prompt here"
 *   echo "your prompt" | node scripts/ollama-delegate.mjs
 *   node scripts/ollama-delegate.mjs --system "You are a copywriter" "Write a tagline"
 *   node scripts/ollama-delegate.mjs --file src/foo.ts "Explain this file"
 *   node scripts/ollama-delegate.mjs --json "Return {\"ok\":true} as JSON"
 *
 * Config (flags override env, env overrides defaults):
 *   --host <url>          OLLAMA_HOST         default http://localhost:11434
 *   --model <tag>         OLLAMA_MODEL        default glm-4.6:cloud
 *   --system <text>       OLLAMA_SYSTEM       default (none)
 *   --file <path>         (repeatable)        append file contents to the prompt
 *   --temperature <num>   OLLAMA_TEMPERATURE  default 0.7
 *   --json                                    request structured JSON output
 *   --no-stream                               buffer the full response, print once
 *   --timeout <ms>        OLLAMA_TIMEOUT      default 300000 (5 min)
 *   --quiet                                   suppress stderr status lines
 *
 * Auth (for tunneled / remote Ollama endpoints):
 *   OLLAMA_API_KEY        sent as `Authorization: Bearer <key>` when set
 *
 * Exit codes: 0 ok, 1 usage error, 2 connection error, 3 model/API error.
 */

import { readFileSync } from "node:fs";

const DEFAULTS = {
  host: process.env.OLLAMA_HOST || "http://localhost:11434",
  model: process.env.OLLAMA_MODEL || "glm-4.6:cloud",
  system: process.env.OLLAMA_SYSTEM || "",
  temperature: process.env.OLLAMA_TEMPERATURE
    ? Number(process.env.OLLAMA_TEMPERATURE)
    : 0.7,
  timeout: process.env.OLLAMA_TIMEOUT ? Number(process.env.OLLAMA_TIMEOUT) : 300000,
};

function parseArgs(argv) {
  const opts = {
    host: DEFAULTS.host,
    model: DEFAULTS.model,
    system: DEFAULTS.system,
    temperature: DEFAULTS.temperature,
    timeout: DEFAULTS.timeout,
    files: [],
    json: false,
    stream: true,
    quiet: false,
    promptParts: [],
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    switch (a) {
      case "--host": opts.host = argv[++i]; break;
      case "--model": opts.model = argv[++i]; break;
      case "--system": opts.system = argv[++i]; break;
      case "--file": opts.files.push(argv[++i]); break;
      case "--temperature": opts.temperature = Number(argv[++i]); break;
      case "--timeout": opts.timeout = Number(argv[++i]); break;
      case "--json": opts.json = true; break;
      case "--no-stream": opts.stream = false; break;
      case "--quiet": opts.quiet = true; break;
      case "-h":
      case "--help": opts.help = true; break;
      default:
        if (a.startsWith("--")) {
          fail(1, `Unknown flag: ${a}\nRun with --help for usage.`);
        }
        opts.promptParts.push(a);
    }
  }
  return opts;
}

function fail(code, msg) {
  process.stderr.write(`ollama-delegate: ${msg}\n`);
  process.exit(code);
}

function log(quiet, msg) {
  if (!quiet) process.stderr.write(`ollama-delegate: ${msg}\n`);
}

function readStdin() {
  try {
    return readFileSync(0, "utf8");
  } catch {
    return "";
  }
}

const HELP = `ollama-delegate — hand a text task to a local Ollama (GLM cloud) model.

  node scripts/ollama-delegate.mjs [flags] "prompt"
  echo "prompt" | node scripts/ollama-delegate.mjs [flags]

Flags:
  --host <url>         Ollama base URL       (env OLLAMA_HOST, default ${DEFAULTS.host})
  --model <tag>        Model tag             (env OLLAMA_MODEL, default ${DEFAULTS.model})
  --system <text>      System prompt         (env OLLAMA_SYSTEM)
  --file <path>        Append file to prompt (repeatable)
  --temperature <n>    Sampling temp         (env OLLAMA_TEMPERATURE, default ${DEFAULTS.temperature})
  --json               Ask for JSON-formatted output
  --no-stream          Buffer, then print the whole answer at once
  --timeout <ms>       Request timeout       (env OLLAMA_TIMEOUT, default ${DEFAULTS.timeout})
  --quiet              No stderr status lines
  -h, --help           This help

Auth: set OLLAMA_API_KEY to send an Authorization: Bearer header (tunneled endpoints).
`;

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    process.stdout.write(HELP);
    process.exit(0);
  }

  let prompt = opts.promptParts.join(" ").trim();
  if (!process.stdin.isTTY) {
    const piped = readStdin().trim();
    if (piped) prompt = prompt ? `${prompt}\n\n${piped}` : piped;
  }

  for (const f of opts.files) {
    let contents;
    try {
      contents = readFileSync(f, "utf8");
    } catch (e) {
      fail(1, `cannot read --file ${f}: ${e.message}`);
    }
    prompt += `\n\n----- FILE: ${f} -----\n${contents}\n----- END FILE -----`;
  }

  if (!prompt) {
    fail(1, "no prompt given (pass as arguments, via stdin, or --file).\nRun with --help for usage.");
  }

  const messages = [];
  if (opts.system) messages.push({ role: "system", content: opts.system });
  messages.push({ role: "user", content: prompt });

  const body = {
    model: opts.model,
    messages,
    stream: opts.stream,
    options: { temperature: opts.temperature },
  };
  if (opts.json) body.format = "json";

  const headers = { "Content-Type": "application/json" };
  if (process.env.OLLAMA_API_KEY) {
    headers.Authorization = `Bearer ${process.env.OLLAMA_API_KEY}`;
  }

  const url = `${opts.host.replace(/\/$/, "")}/api/chat`;
  log(opts.quiet, `-> ${opts.model} via ${url}`);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), opts.timeout);

  let res;
  try {
    res = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
      signal: controller.signal,
    });
  } catch (e) {
    clearTimeout(timer);
    if (e.name === "AbortError") {
      fail(2, `request timed out after ${opts.timeout}ms`);
    }
    fail(
      2,
      `cannot reach Ollama at ${opts.host} (${e.message}).\n` +
        `  Is it running? Try: ollama serve   |   ollama list\n` +
        `  If Ollama is on another machine, set --host or OLLAMA_HOST.`,
    );
  }

  if (!res.ok) {
    clearTimeout(timer);
    const text = await res.text().catch(() => "");
    if (res.status === 404 && /model/i.test(text)) {
      fail(
        3,
        `model "${opts.model}" not found (HTTP 404).\n` +
          `  Pull or check it: ollama pull ${opts.model}   |   ollama list`,
      );
    }
    fail(3, `Ollama API error HTTP ${res.status}: ${text.slice(0, 500)}`);
  }

  let full = "";
  if (opts.stream) {
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    try {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        let nl;
        while ((nl = buffer.indexOf("\n")) !== -1) {
          const line = buffer.slice(0, nl).trim();
          buffer = buffer.slice(nl + 1);
          if (!line) continue;
          let obj;
          try {
            obj = JSON.parse(line);
          } catch {
            continue;
          }
          if (obj.error) {
            clearTimeout(timer);
            fail(3, `Ollama error: ${obj.error}`);
          }
          const chunk = obj.message?.content ?? "";
          if (chunk) {
            full += chunk;
            process.stdout.write(chunk);
          }
        }
      }
    } finally {
      clearTimeout(timer);
    }
    if (full && !full.endsWith("\n")) process.stdout.write("\n");
  } else {
    clearTimeout(timer);
    const data = await res.json();
    if (data.error) fail(3, `Ollama error: ${data.error}`);
    full = data.message?.content ?? "";
    process.stdout.write(full.endsWith("\n") ? full : full + "\n");
  }

  if (!full.trim()) {
    log(opts.quiet, "warning: model returned empty content");
    process.exit(3);
  }
}

main().catch((e) => fail(3, `unexpected error: ${e?.stack || e}`));
