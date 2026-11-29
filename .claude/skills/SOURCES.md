# Vendored skills

Installed 2026-11-28 as project skills (not plugins).

| Skills | Source | Commit | License |
| --- | --- | --- | --- |
| brainstorming, dispatching-parallel-agents, executing-plans, finishing-a-development-branch, receiving-code-review, requesting-code-review, subagent-driven-development, systematic-debugging, test-driven-development, using-git-worktrees, using-superpowers, verification-before-completion, writing-plans, writing-skills | https://github.com/obra/superpowers | 22f0b46 | MIT (`SUPERPOWERS-LICENSE`) |
| ui-ux-pro-max | https://github.com/nextlevelbuilder/ui-ux-pro-max-skill | 11ca2b3 | MIT (`ui-ux-pro-max/LICENSE`) |

## Local changes (re-apply after updating)

- `using-superpowers`: triggers only on large or precision-critical tasks (not every conversation); `superpowers:<name>` maps to the project skill `<name>`; non-Claude harness references removed.
- `brainstorming`: description narrowed to non-trivial new work.
- `test-driven-development`: note on how to verify until a test runner exists.
- `ui-ux-pro-max`: added a "Project context: The Hmong" section; upstream `scripts/tests/` removed.
- Not installed: `diagnosing-superpowers`, the superpowers SessionStart hook, and the ui-ux-pro-max sibling skills (slides, banner-design, brand, design, design-system, ui-styling).
