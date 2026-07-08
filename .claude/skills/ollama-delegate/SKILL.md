---
name: ollama-delegate
description: >-
  Delegate a self-contained text task to the local Ollama GLM cloud model to
  save Claude tokens. Use for bulk/repetitive generation where the output does
  not need Claude's own reasoning: drafting marketing copy, alt text, meta
  descriptions, FAQ answers, translated strings, JSON seed data, boilerplate
  components, commit-message drafts, summarizing a pasted file. Do NOT use for
  work that needs multi-file repo context, architectural decisions, or careful
  correctness (Claude should do those directly). Requires a reachable Ollama
  server; skip and do the task directly if the server is unreachable.
---

# Delegating work to local Ollama (GLM)

`scripts/ollama-delegate.mjs` sends one prompt to a local Ollama server and
prints the model's answer to stdout. It is dependency-free (Node 18+). Use it
to offload cheap, bounded text generation from Claude to the local GLM model.

## When to delegate vs. do it yourself

Delegate when ALL of these hold:
- The task is self-contained — everything the model needs fits in one prompt
  (optionally plus a file or two via `--file`).
- The output is low-risk: prose, copy, seed data, drafts — not code whose
  correctness you must guarantee across the repo.
- It's repetitive or high-volume (e.g. "write 20 city blurbs").

Do it yourself (do NOT delegate) when:
- The task needs to read/reconcile multiple repo files or follow existing
  conventions you can only see by exploring.
- Correctness matters and a wrong answer is expensive (routing, auth, data).
- It's a judgement call, plan, or review.

## How to call it

```bash
# Simple prompt
node scripts/ollama-delegate.mjs "Write three romantic tagline options for a Bavaria road-trip page."

# With a system prompt to set voice
node scripts/ollama-delegate.mjs \
  --system "You are a luxury travel copywriter. British English, no exclamation marks." \
  "Write a 40-word intro for a Rhine Valley itinerary."

# Feed a file for context (e.g. summarize / explain / rewrite)
node scripts/ollama-delegate.mjs --file src/components/sections/InteractiveMapSection.tsx \
  "Summarize what this component renders in 5 bullet points."

# Structured output — capture to a file
node scripts/ollama-delegate.mjs --json \
  'Return a JSON array of 8 German cities with {name, lat, lng, blurb}.' > /tmp/cities.json
```

Handy flags: `--model <tag>` to override the model, `--host <url>` /
`OLLAMA_HOST` if Ollama runs elsewhere, `--no-stream` to buffer, `--quiet` to
drop the stderr status line. See `--help` for all.

## Configuration

Defaults live in the script and are overridable by env or flag:
- `OLLAMA_HOST` (default `http://localhost:11434`)
- `OLLAMA_MODEL` (default `glm-4.6:cloud` — set to your exact tag from
  `ollama list`, e.g. a `glm-5.2:cloud` release)
- `OLLAMA_API_KEY` — only for tunneled/remote endpoints that need a bearer token

## Failure handling

- Exit `2` = server unreachable. Do NOT keep retrying — fall back to doing the
  task yourself and tell the user Ollama wasn't reachable.
- Exit `3` = model missing or API error. Check the model tag with `ollama list`;
  suggest `ollama pull <tag>` to the user.
- Always sanity-check delegated output before committing it — the local model
  is not as reliable as Claude; treat its result as a draft.

## Note on this remote session

Claude Code on the web runs in a cloud sandbox that cannot reach your
`localhost:11434`. This tooling is meant for Claude Code running on your own
machine (or point `--host` at a tunneled URL). In this remote session the call
will exit `2`; that's expected.
