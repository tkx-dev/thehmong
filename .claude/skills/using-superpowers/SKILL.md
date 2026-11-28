---
name: using-superpowers
description: Use at the start of any LARGE or HIGH-PRECISION task in The Hmong project - a new page/route or content domain, a feature touching several files, i18n/SEO/API-layer architecture, a refactor, or a bug whose cause is not obvious - to pick the right Superpowers workflow (brainstorming, writing-plans, systematic-debugging, TDD, verification). Not for small, single-file, or obvious edits.
---

<SUBAGENT-STOP>
If you were dispatched as a subagent to execute a specific task, ignore this skill.
</SUBAGENT-STOP>

## Project adaptation (The Hmong)

This copy is installed as project skills in `.claude/skills/`, not as a plugin.
Wherever a skill says `superpowers:<name>`, invoke the project skill `<name>`
(e.g. `superpowers:brainstorming` → `brainstorming`).

**When Superpowers applies here** (decided by CLAUDE.md, which takes precedence):

- **Use it** for large or precision-critical work: a new page/route or content
  domain from `docs/SCOPE.md`, multi-file features, architecture (i18n, SEO,
  `useApi` composables, routeRules), refactors, and non-obvious bugs.
- **Skip it** for small, single-file, or mechanical changes (copy tweaks, a CSS
  fix, renaming, answering a question). Just do those directly.
- When unsure whether a task is "large", state your call in one line and move on.

Work that is also visual (pages, components, layout, color, typography) uses
Superpowers for the process **and** `ui-ux-pro-max` for design decisions.

## The Rule

**For a qualifying task, invoke the relevant skill BEFORE acting** — including clarifying questions or exploring the codebase.

**Before entering plan mode:** if you haven't already brainstormed, invoke the brainstorming skill first.

Then announce "Using [skill] to [purpose]" and follow the skill exactly. If it has a checklist, create a todo per item.

## Skill Priority

When multiple skills apply, process skills come first — they set the approach, then implementation skills (frontend-design, etc.) carry it out. Brainstorming and systematic-debugging are Superpowers' most common process skills, but the rule holds for any of them.

- "Let's build X" → superpowers:brainstorming first, then implementation skills.
- "Fix this bug" → superpowers:systematic-debugging first, then domain skills.

## Red Flags

These thoughts mean STOP—you're rationalizing:

| Thought | Reality |
|---------|---------|
| "This is just a simple question" | Questions are tasks. Check for skills. |
| "I need more context first" | Skill check comes BEFORE clarifying questions. |
| "Let me explore the codebase first" | Skills tell you HOW to explore. Check first. |
| "I can check git/files quickly" | Files lack conversation context. Check for skills. |
| "Let me gather information first" | Skills tell you HOW to gather information. |
| "This doesn't need a formal skill" | If a skill exists, use it. |
| "I remember this skill" | Skills evolve. Read current version. |
| "This doesn't count as a task" | Action = task. Check for skills. |
| "The skill is overkill" | Simple things become complex. Use it. |
| "I'll just do this one thing first" | Check BEFORE doing anything. |
| "This feels productive" | Undisciplined action wastes time. Skills prevent this. |
| "I know what that means" | Knowing the concept ≠ using the skill. Invoke it. |

## Platform Adaptation

If your harness appears here, read its reference file for special instructions:

- Claude Code: `references/claude-code-tools.md`
- Codex: `references/codex-tools.md`
- Pi: `references/pi-tools.md`
- Antigravity: `references/antigravity-tools.md`
- Hermes Agent: `references/hermes-tools.md`
- Muse: `references/muse-tools.md`

## User Instructions

User instructions (CLAUDE.md, AGENTS.md, GEMINI.md, etc, direct requests) take precedence over skills, which in turn override default behavior. Only skip skill workflows or instructions when your human partner has explicitly told you to.
