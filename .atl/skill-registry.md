# Skill Registry — ai-orchestrator-setup

<!-- Regenerated with gentle-ai, then restricted to public repository-owned skills. -->

Last updated: 2026-12-24

## Sources scanned

- config/skills

## Contract

**Delegator use only.** This registry is an index, not a summary. Any agent that launches subagents reads it to select relevant skills, then passes exact `SKILL.md` paths for the subagent to read before work.

`SKILL.md` remains the source of truth. Do not inject generated summaries or compact rules by default; pass paths so subagents load the full runtime contract and preserve author intent.

## Skills

| Skill | Trigger / description | Scope | Path |
| --- | --- | --- | --- |
| `aws-rules` | Trigger: AWS, aws cli, S3, CloudFront, Lambda, ECS, RDS, WAF, IAM, Secrets Manager, Heroku, infra, console. Safety rules for any infra work: read-only by default, the user runs every change. | project | `config/skills/aws-rules/SKILL.md` |
| `branch-pr` | Create AI Orchestrator pull requests with issue-first checks. Trigger: creating, opening, or preparing PRs for review. | project | `config/skills/branch-pr/SKILL.md` |
| `chained-pr` | Trigger: PRs over 400 lines, stacked PRs, review slices. Split oversized changes into chained PRs that protect review focus. | project | `config/skills/chained-pr/SKILL.md` |
| `cognitive-doc-design` | Design docs that reduce cognitive load. Trigger: writing guides, READMEs, RFCs, onboarding, architecture, or review-facing docs. | project | `config/skills/cognitive-doc-design/SKILL.md` |
| `comment-writer` | Write warm, direct collaboration comments. Trigger: PR feedback, issue replies, reviews, chat messages, or GitHub comments. | project | `config/skills/comment-writer/SKILL.md` |
| `go-testing` | Trigger: Go tests, go test coverage, Bubbletea teatest, golden files. Apply focused Go testing patterns. | project | `config/skills/go-testing/SKILL.md` |
| `guided-steps` | Trigger: setup, research, investigation, validation, collect data, screenshot, paste JSON, any step needing the user's input. One step at a time, explain the why simply. | project | `config/skills/guided-steps/SKILL.md` |
| `issue-creation` | Create AI Orchestrator issues with issue-first checks. Trigger: creating GitHub issues, bug reports, or feature requests. | project | `config/skills/issue-creation/SKILL.md` |
| `judgment-day` | Trigger: judgment day, dual review, adversarial review. Run blind dual review, fix confirmed issues, then re-judge. | project | `config/skills/judgment-day/SKILL.md` |
| `plan-first-flow` | Trigger: feature, bug fix, refactor, schema change, third-party integration, any non-trivial change. Check rules, investigate, plan with open questions, wait for an explicit go, code minimally, verify, commit and push. | project | `config/skills/plan-first-flow/SKILL.md` |
| `skill-creator` | Trigger: new skills, agent instructions, documenting AI usage patterns. Create LLM-first skills with valid frontmatter. | project | `config/skills/skill-creator/SKILL.md` |
| `skill-improver` | Trigger: improve skills, audit skills, refactor skills, skill quality. Audit and upgrade existing LLM-first skills. | project | `config/skills/skill-improver/SKILL.md` |
| `work-unit-commits` | Plan commits as reviewable work units. Trigger: implementation, commit splitting, chained PRs, or keeping tests and docs with code. | project | `config/skills/work-unit-commits/SKILL.md` |

## Loading protocol

1. Match task context and target files against the `Trigger / description` column.
2. Pass only the matching `Path` values to the subagent under `## Skills to load before work`.
3. Instruct the subagent to read those exact `SKILL.md` files before reading, writing, reviewing, testing, or creating artifacts.
4. If no matching skill exists, proceed without project skill injection and report `skill_resolution: none`.
