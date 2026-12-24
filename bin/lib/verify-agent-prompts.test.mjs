import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

import { verifyAgentPrompts } from "./verify-agent-prompts.mjs";

const configRoot = fileURLToPath(new URL("../../config", import.meta.url));
const verifierPath = fileURLToPath(new URL("./verify-agent-prompts.mjs", import.meta.url));

test("accepts the public three-stack configuration", () => {
  assert.deepEqual(verifyAgentPrompts(configRoot), []);
  assert.doesNotThrow(() => execFileSync(process.execPath, [verifierPath, configRoot]));
});

test("detects stale topology, unsafe MCPs, and missing request gates", () => {
  const fixture = mkdtempSync(join(tmpdir(), "verify-agent-prompts-"));
  try {
    cpSync(configRoot, fixture, { recursive: true });
    const configPath = join(fixture, "opencode.json");
    const config = JSON.parse(readFileSync(configPath, "utf8"));
    config.agent["executor-local"] = { mode: "subagent" };
    config.mcp.slack = { type: "remote", url: "https://example.invalid" };
    writeFileSync(configPath, JSON.stringify(config));
    const promptPath = join(fixture, "prompts", "orchestrator.md");
    writeFileSync(promptPath, readFileSync(promptPath, "utf8").replace("## Request Interpretation Gate", "## Missing Gate"));
    const failures = verifyAgentPrompts(fixture);
    assert.ok(failures.includes("unsupported-agent-topology"));
    assert.ok(failures.includes("public-mcp-topology"));
    assert.ok(failures.includes("prompts/orchestrator.md:request-before-context"));
  } finally {
    rmSync(fixture, { recursive: true, force: true });
  }
});

test("detects undefined task routes in the go stack", () => {
  const fixture = mkdtempSync(join(tmpdir(), "verify-agent-prompts-"));
  try {
    cpSync(configRoot, fixture, { recursive: true });
    const configPath = join(fixture, "opencode.json");
    const config = JSON.parse(readFileSync(configPath, "utf8"));
    config.agent["ai-orchestrator-go"].permission = { task: { "missing-agent": "allow" } };
    writeFileSync(configPath, JSON.stringify(config));
    const failures = verifyAgentPrompts(fixture);
    assert.ok(failures.includes("undefined-task-route:ai-orchestrator-go:missing-agent"));
  } finally {
    rmSync(fixture, { recursive: true, force: true });
  }
});

test("rejects machine-specific paths in every shipped JSON config", () => {
  const fixture = mkdtempSync(join(tmpdir(), "verify-agent-prompts-"));
  try {
    cpSync(configRoot, fixture, { recursive: true });
    writeFileSync(join(fixture, "tui.json"), JSON.stringify({ plugin: ["/Users/example/private-plugin.ts"] }));
    const failures = verifyAgentPrompts(fixture);
    assert.ok(failures.includes("machine-specific-path:tui.json"));
  } finally {
    rmSync(fixture, { recursive: true, force: true });
  }
});

test("detects unchecked answers and a missing evidence-first block", () => {
  const fixture = mkdtempSync(join(tmpdir(), "verify-agent-prompts-"));
  try {
    cpSync(configRoot, fixture, { recursive: true });
    const promptPath = join(fixture, "prompts", "orchestrator.md");
    writeFileSync(promptPath, readFileSync(promptPath, "utf8").replace("That answer must rest on a check made in this session", "Answer from recall"));
    const agentsPath = join(fixture, "AGENTS.md");
    const agents = readFileSync(agentsPath, "utf8").replace(/<!-- ai-orchestrator:evidence-first-delegation -->[\s\S]*<!-- \/ai-orchestrator:evidence-first-delegation -->/, "");
    writeFileSync(agentsPath, agents);
    const failures = verifyAgentPrompts(fixture);
    assert.ok(failures.includes("prompts/orchestrator.md:binary-answer-checked"));
    assert.ok(failures.includes("agents:rule-recall-before-delegation"));
    assert.ok(failures.includes("agents:child-envelope:verified_evidence"));
    assert.ok(failures.includes("agents:managed-block-open:evidence-first-delegation"));
  } finally {
    rmSync(fixture, { recursive: true, force: true });
  }
});

test("validator import has no CLI side effects", () => {
  assert.doesNotThrow(() => execFileSync(process.execPath, ["-e", `import(${JSON.stringify(`file://${verifierPath}`)})`]));
});
