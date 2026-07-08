# scripts

## `ollama-delegate.mjs` — offload text tasks to a local Ollama (GLM cloud) model

A tiny, dependency-free CLI (Node 18+) that sends one prompt to a local
[Ollama](https://ollama.com) server and prints the answer. Point it at a GLM
cloud model you've pulled locally to hand off cheap, bulk text generation
instead of spending Claude tokens on it.

### Setup (on the machine that runs Ollama)

```sh
# 1. Install Ollama, then sign in so cloud models work
ollama serve            # or run the desktop app
ollama signin           # authenticate for cloud models

# 2. Pull the GLM cloud model and confirm the exact tag
ollama pull glm-4.6:cloud
ollama list             # copy the tag exactly as shown (e.g. glm-5.2:cloud)
```

### Usage

```sh
# via npm (args after --)
npm run ollama -- "Write three taglines for a Bavaria road-trip page."

# or directly
node scripts/ollama-delegate.mjs "Summarize this" --file src/pages/Index.tsx

# structured output to a file
node scripts/ollama-delegate.mjs --json 'JSON array of 8 German cities as {name,lat,lng}' > cities.json
```

### Configuration

| Flag | Env | Default |
| --- | --- | --- |
| `--host <url>` | `OLLAMA_HOST` | `http://localhost:11434` |
| `--model <tag>` | `OLLAMA_MODEL` | `glm-4.6:cloud` |
| `--system <text>` | `OLLAMA_SYSTEM` | _(none)_ |
| `--temperature <n>` | `OLLAMA_TEMPERATURE` | `0.7` |
| `--timeout <ms>` | `OLLAMA_TIMEOUT` | `300000` |
| `--file <path>` | — | repeatable; appends file contents to the prompt |
| `--json` | — | ask for JSON-formatted output |
| `--no-stream` | — | buffer, then print once |
| `--quiet` | — | suppress the stderr status line |
| — | `OLLAMA_API_KEY` | bearer token for tunneled/remote endpoints |

Set your real model tag once so you don't repeat it:

```sh
export OLLAMA_MODEL=glm-5.2:cloud   # match `ollama list`
```

### Exit codes

- `0` success
- `1` usage error (bad flag / no prompt)
- `2` cannot reach the Ollama server (start it, or set `--host`)
- `3` model missing or API error (`ollama pull <tag>`)

### Using it from Claude Code

There's a matching skill at `.claude/skills/ollama-delegate/` that tells Claude
*when* to delegate (bulk copy, seed data, drafts) versus do the work itself
(anything needing repo context or guaranteed correctness). `.claude/settings.json`
pre-approves the command so it runs without a permission prompt.

> **Note:** Claude Code on the web runs in a cloud sandbox and **cannot** reach
> your `localhost:11434`, so delegation only works when you run Claude Code
> locally (or expose Ollama at a public `--host` URL). In a web session the
> call exits `2` — that's expected.
