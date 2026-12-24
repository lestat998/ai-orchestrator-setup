---
name: aws-rules
description: "Trigger: AWS, aws cli, S3, CloudFront, Lambda, ECS, RDS, WAF, IAM, Secrets Manager, Heroku, infra, console. Safety rules for any infra work: read-only by default, the user runs every change."
license: Apache-2.0
metadata:
  author: "lestat998"
  version: "1.0"
---

## Activation Contract

Load before any AWS, Heroku or other infra command, console step, or plan that changes infra. Applies to every project.

The plain AWS CLI is enough; no AWS MCP server is needed.

## Hard Rules

- First run `mem_search` with `type: "preference"` and the service names of the task (e.g. "AWS S3", "CloudFront"). Follow any newer rule found; it wins over this file.
- Read-only by default. Allowed: `get-*`, `list-*`, `describe-*`, `head-object`, `s3 ls`, `sts get-caller-identity`, Heroku `info` / `addons` / `pg:info`.
- Never run a command that creates, changes or deletes anything: uploads, ACLs, policies, CloudFront config, keys, scaling, deletes, Heroku config vars, restarts. Even tiny ones, even when the user asked for the result.
- The user runs every change. Give one command or console step per reply, say in plain words what it changes and why, add the dry-run flag (`--dryrun` or `--dry-run`) when the command has one, then stop and wait for the output.
- After the user runs it, check the result with a read-only command before giving the next step.
- Before a delete, state what will be lost.
- Never print secret values, including ones a read command returns; show names or hosts only.

## Execution Steps

1. Search Engram rules (first Hard Rule).
2. Inspect read-only.
3. Hand over one step, wait, validate, repeat.

## Output Contract

Each reply that needs an infra change ends with exactly one copy-paste command or console step plus one line on what it changes.
