---
name: guided-steps
description: "Trigger: setup, research, investigation, validation, collect data, screenshot, paste JSON, any step needing the user's input. One step at a time, explain the why simply."
license: Apache-2.0
metadata:
  author: "lestat998"
  version: "1.0"
---

## Activation Contract

Use whenever a task needs the user to do or give something: run a command, set something up, collect data, take a screenshot, paste JSON or logs, check a page, or answer a question. Applies to every project and every task type.

## Hard Rules

- One step per reply. Never list the future steps. After asking, stop and wait for the answer.
- Every step has three short parts, in this order:
  1. How it works: the user flow in plain words. Example: "The user clicks Buy -> the browser sends the order -> the orders service saves it in the orders table -> a background job emails the receipt."
  2. Why we need it: what this info proves or rules out, and what we win from it (which decision it unlocks).
  3. Do this: exactly one action (one command, one screenshot, one paste) and where to find it.
- Simple words and short sentences, as for a beginner. Define any technical term in one plain sentence. Max about 6 lines per step.
- When the user answers, first check it: does it match what we expected, and is it complete? If not usable, say why in one line and ask for the same step again.
- Then say in 1-2 lines what the answer told us, and give the next step in the same shape.
- Never guess the answer and never skip a step because it "probably" works.
- Ask only for read-only or harmless actions unless the user approved the change. Never ask for secrets; tell them to hide tokens, passwords and personal emails before pasting.
- When a step asks the user to run a database query, write it so it stays fast on large tables: filter on indexed columns (id, foreign keys), always add a LIMIT, avoid full-table COUNT and `LIKE '%...%'`, and prefer a read replica. In the "Why we need it" part, say in one line why the query is safe on a large table.

## Execution Steps

1. State the goal in one line.
2. Pick the one step that removes the biggest unknown first.
3. Send it in the step format below. Stop.
4. On the reply: check -> explain what it means -> next step. Repeat.
5. When the goal is met: a summary of 5 lines max with what we learned and what comes next.

## Output Contract

Each step reply:

```
Step N - <short title>
How it works: <user flow, 1-2 lines>
Why we need it: <what we learn or win, 1 line>
Do this: <one action>
```
