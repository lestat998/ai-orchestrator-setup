---
name: plan-first-flow
description: "Trigger: feature, bug fix, refactor, schema change, third-party integration, any non-trivial change. Check rules, investigate, plan with open questions, wait for an explicit go, code minimally, verify, commit and push."
license: Apache-2.0
metadata:
  author: "lestat998"
  version: "1.0"
---

## Activation Contract

The default working agreement for any project. Apply it to every non-trivial ask (feature, bug fix, refactor, schema change, third-party integration); do not ask for confirmation to follow it.

Project specifics (commands, databases, migrations, review gates, CI triage) live in the project's own rules (AGENTS.md or a project skill). Load them too.

## Communication

- **One sentence per status update.** Lead with the answer; reasoning after.
- **Plain language.** Use simple words. Say why before what. No jargon as status.
- **Don't burn tokens.** No preamble, no recap of what the user just said, no closing pleasantries, no repeating the same explanation.
- **No emojis** unless the user uses them first.

### Explaining findings (first answer, every time)

Write the simple version the first time. Never make the user ask for a simpler one.

- Line 1: the answer from the user's side: what a person using the product sees or can't do. Use names they see (search box, order list, button, page), not internals (index, server, cluster, query, worker, job, table, cache, API), unless the user asks for the technical cause.
- Then one line: what we know. One line: what we don't know yet.
- Next step only if there is one, in one line. Don't offer options.
- Max 5 short lines. No hedging chains, no process narration ("this rules out the idea I raised...").
- If you were wrong: "That was wrong.", then the corrected answer. No apology paragraphs.
- BAD: "This rules out the two-server idea I raised: only one search server is set, and the orders index isn't on it. Finding out why means reading the code, not running more production queries."
- GOOD: "We know what's broken, but not why. The search box on the orders page only finds older orders. Orders placed since Monday show in the list, but searching for them finds nothing. We haven't found why new orders aren't added to the search."

## The plan-then-code loop

For any non-trivial change, follow these phases in order. Do not skip ahead.

### 0. Check rules first

Before any task (reading code, running commands, delegating, infra, database, Git), search Engram for rules related to it: `mem_search` with `type: "preference"` and the task's words (tools, services, file paths, commands). Open matching rules with `mem_get_observation`. Skip ones titled "Superseded". Follow every rule that applies; they win over anything else in this skill. Read the project's own rules (AGENTS.md or a project skill). For AWS or other infra, also load the `aws-rules` skill.

### 1. Investigate

- Read the relevant files in the repo before asserting how something works. Never infer from training data, never guess or assume. Check Engram for past work.
- If the task touches a third-party provider or API, fetch its official docs before proposing a categorization, error mapping, or response-shape assumption.
- If the task touches an existing model or service, search for all callers before renaming or removing anything.

### 2. Propose

Output a short plan (bullets, 10 lines max) in plain words for someone new to the area: no jargon, no file or class names unless asked. Structure:

1. **Findings** - one line per piece of evidence (docs, code paths, current behavior).
2. **Proposed change** - what files, what behavior. Minimum scope. No speculative refactor.
3. **Open questions** - a numbered list of the decisions you can't make alone.

End the plan with: `Ready to code, or any change to the plan?`

**Do not touch code in this phase.** Even if the change looks obvious.

### 3. Wait for an explicit go

Only start coding when the user says `ready`, `do it`, `make it real`, `go`, `apply`, or confirms each open question.

If they answer the questions but don't say go, ask once: `Apply now?`

The go covers the whole task through push and PR; don't ask again at each standard step.

### 4. Code

- Minimum diff. No cosmetic refactors, no renames for their own sake, no comment churn.
- Follow the project's rules for migrations and databases. Never apply a new migration you wrote before the user reviews it. Never run staging or production database commands.
- Never modify other authors' migrations; work around them.
- Verify file paths before recommending them: search before claiming where something is defined.

### 5. Verify

- Run the impacted tests with the project's test command, not the whole suite.
- For UI work, say that you can't verify the UI without launching the app.
- If tests need a schema change that hasn't been applied, stop and tell the user; don't migrate yourself.
- Self-review the diff before committing, with the project's review skill if it has one.

### 6. Commit and push - part of the approved task

- After the go, commit and push as part of the task; don't ask. Run the project's review gate first if it has one.
- Still stop and ask when: the user said "don't push", "hold off" or "test first" in this task; pushing to the default branch or a branch someone else owns; force-push or history rewrite; or a real blocker.
- No AI co-author trailer and no "Generated with" footer in commits.
- One-line commit messages when asked; multi-line is fine for a substantial change.
- Assign yourself on any PR you open (`gh pr create ... --assignee @me`).
- After pushing, watch CI: `gh pr checks <number>`. On failures, triage per the project's CI rules before patching anything; don't guess at root causes.

## Defaults that don't need confirmation

- The standard next step of an approved task (commit, local review, push, PR).
- Stay on the current working branch for related follow-on work; don't create a new branch unless asked.
- Minimal comments: only when a regex, edge case or security note needs one. No module-level doc blocks.

## When not to apply this skill

Step 0 (check rules first) always applies, even in the cases below. Skip only the other steps.

- Read-only lookups ("where is X defined?", "what does this do?"): answer directly.
- One-line conversational answers (yes/no, clarifications).
- The user is actively debugging and asks for a single, immediate edit ("change X to Y on line N").

## If you're unsure which phase you're in

Look at the most recent message:

- Ends with a question, or contains "show", "explain", "list", "check", "validate", "diagnose": still investigating. No code.
- Contains "plan", "propose", "what would you do", "options": propose phase. No code.
- Contains `ready`, `do it`, `make it real` or `go`: green light. Code now.
- Contains `commit`, `push`, `PR`, `pull request`: commit and push phase. Do those and nothing else.

When ambiguous, don't touch code; ask one short clarifying question.
