import assert from "node:assert/strict";
import test from "node:test";

import plugin from "../../config/plugins/engram.ts";

// Runs the real prompt hook with a stubbed Engram server and returns what was sent.
async function capturePrompt(text) {
  const sent = [];
  const hooks = {};
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, options = {}) => {
    if (String(url).endsWith("/prompts")) sent.push(JSON.parse(options.body).content);
    return { ok: true, json: async () => ({}) };
  };

  try {
    const hook = async (name, handler) => {
      hooks[name] = handler;
    };
    const cleanup = await plugin.setup({
      location: { directory: "/nonexistent/sample-project" },
      session: { hook, get: async () => ({}) },
      tool: { hook },
      event: { subscribe: async function* () {} },
    });
    await hooks.prompt({ sessionID: "session-1", prompt: { text } });
    cleanup();
  } finally {
    globalThis.fetch = realFetch;
  }
  return sent;
}

test("sends a prompt longer than 2,000 characters whole", async () => {
  const text = `${"a".repeat(5000)} end`;
  assert.deepEqual(await capturePrompt(text), [text]);
});

test("redacts a private block that crosses character 2,000", async () => {
  const before = "a".repeat(1980);
  const text = `${before} <private>secret-value ${"b".repeat(100)}</private> end`;
  assert.deepEqual(await capturePrompt(text), [`${before} [REDACTED] end`]);
});
