# GSD API Example

## What This Is

A TypeScript API application built with Hono and Effect, deployed to Cloudflare Workers. The project demonstrates a clean integration between Hono (HTTP framework) and Effect (application logic/error handling) in a functional programming style.

## Core Value

A working, well-structured API that cleanly separates HTTP handling (Hono) from application logic (Effect) with typed error handling and production-ready deployment to Cloudflare Workers.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] TypeScript project foundation with testing, linting, formatting
- [ ] Hono + Effect API endpoint with typed error handling
- [ ] Cloudflare Workers deployment with Wrangler

### Out of Scope

- Frontend UI — API-only project
- Effect's built-in HTTP server — using Hono instead
- Class-based design — FP style preferred

## Context

- Target runtime: Cloudflare Workers
- HTTP framework: Hono
- Application logic: Effect (for error handling and composability)
- Package manager: npm
- Style: Functional programming, small composable functions, explicit failure modeling
- Three-slice approach: foundation → endpoint → deployment

## Constraints

- **Tech stack**: TypeScript, Hono, Effect, Cloudflare Workers
- **Package manager**: npm
- **Style**: FP — pure logic, small composable functions, no class-based design
- **Scope**: One endpoint to start, minimal viable deployment

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Hono over Effect HTTP | Keep HTTP layer thin, use Effect for logic only | — Pending |
| Cloudflare Workers | Specified deployment target | — Pending |
| FP style | Explicit in spec — no classes, composable functions | — Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd:transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd:complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-03-19 after initialization*
