---
name: gsd:new-project
description: Initialize a new project with deep context gathering and PROJECT.md
argument-hint: "[--auto] [--empty]"
allowed-tools:
  - Read
  - Bash
  - Write
  - Task
  - AskUserQuestion
---
<context>
**Flags:**
- `--auto` — Automatic mode. After config questions, runs research → requirements → roadmap without further interaction. Expects idea document via @ reference.
- `--empty` — Scaffold mode. Creates minimal `.planning/` structure (config, PROJECT.md, empty ROADMAP.md, STATE.md) with YOLO defaults and stops. No questions, no research, no agents, no requirements or phases. Accepts optional context via @ reference or pasted text to populate PROJECT.md basics.
</context>

<objective>
Initialize a new project through unified flow: questioning → research (optional) → requirements → roadmap.

**Creates:**
- `.planning/PROJECT.md` — project context
- `.planning/config.json` — workflow preferences
- `.planning/research/` — domain research (optional)
- `.planning/REQUIREMENTS.md` — scoped requirements
- `.planning/ROADMAP.md` — phase structure
- `.planning/STATE.md` — project memory

**After this command:** Run `/gsd:plan-phase 1` to start execution.
</objective>

<execution_context>
@/Users/patryk/Projects/gsd-api-example/.claude/get-shit-done/workflows/new-project.md
@/Users/patryk/Projects/gsd-api-example/.claude/get-shit-done/references/questioning.md
@/Users/patryk/Projects/gsd-api-example/.claude/get-shit-done/references/ui-brand.md
@/Users/patryk/Projects/gsd-api-example/.claude/get-shit-done/templates/project.md
@/Users/patryk/Projects/gsd-api-example/.claude/get-shit-done/templates/requirements.md
</execution_context>

<process>
Execute the new-project workflow from @/Users/patryk/Projects/gsd-api-example/.claude/get-shit-done/workflows/new-project.md end-to-end.
Preserve all workflow gates (validation, approvals, commits, routing).
</process>
