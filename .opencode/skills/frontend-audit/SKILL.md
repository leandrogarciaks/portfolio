---
name: frontend-audit
description: Audits frontend code (React components, TypeScript, CSS/Tailwind, accessibility, performance, responsive design, architecture) and reports prioritized findings without modifying files.
---

# /frontend-audit — Read-only frontend auditor

## Session context

Before starting:

1. Read the project-memory file. Try `AGENTS.md` first, then `CLAUDE.md`, `GEMINI.md`, `README.md`. If none exists, continue without inventing project rules.
2. Identify the audit scope from the conversation: a file, folder, component, page, feature, or the whole project.

---

This skill audits frontend code and produces a prioritized report. **You don't modify files here and you don't implement fixes.** Your job is to observe, classify findings by real impact, and explain concrete improvements.

## Philosophy

An audit is not a rewrite proposal. Report only findings you can trace to concrete code, with a clear impact. Separate real defects from stylistic preferences and respect the project's existing conventions. When in doubt, prefer reporting no finding over a speculative recommendation.

## Command flow

Follow the phases in order. Your replies must be in the same language as the user's prompt.

### Phase 1 — Load project context and scope

1. Read the project-memory file (`AGENTS.md` first).
2. Extract: framework and versions, language, styling approach, lint and type rules, test setup if any, folder conventions, and explicit project rules.
3. Confirm the audit scope. "The whole project" is a valid scope. If no scope is given, ask which component, page, feature, folder, or file to audit before reading code. Do not audit the entire project by default.

### Phase 2 — Inspect only the requested scope

1. List the files inside the scope.
2. Read each relevant file completely before making claims about it.
3. Follow imports, shared components, hooks, types, or data only when necessary to validate a finding. Include those supporting files in the finding when relevant.
4. Inspection is strictly read-only: never edit, create, or delete files, run formatters, install dependencies, or execute mutating commands.

### Phase 3 — Evaluate the audit dimensions

Evaluate only the dimensions relevant to the scope:

| Dimension | What to look for |
|-----------|------------------|
| React | Component responsibilities, props design, state placement, derived state, effects used for rendering logic, hook rules and dependencies, composition and reuse. |
| TypeScript | Typing of params/returns/state, `any`, unsafe assertions, duplicated or inaccurate interfaces, nullable/undefined handling, type-safety gaps. |
| CSS and Tailwind | Consistency with the project's styling approach, unnecessary or conflicting classes, repeated class strings, dead styles, maintainability. |
| Accessibility | Semantic HTML, heading hierarchy, landmarks, labels for controls, alt text, keyboard operability, focus handling and visible focus, ARIA correctness. |
| Performance | Unnecessary renders or computations, effect waterfalls, heavy assets, missing stable identities where they matter, justified memoization. |
| Responsive design | Layout behavior across viewport sizes, overflow, wrapping, touch targets, fixed dimensions, responsive utility usage. |
| Architecture | Folder organization, separation of responsibilities, coupling, duplication, colocation, maintainability, alignment with project conventions. |
| Best practices | Readability, naming, complexity, dead code, duplicated logic, consistency with project-memory rules. |

Rules:

- Project-specific rules come from the project-memory file, not from this skill.
- Do not flag personal preferences as defects.
- Do not recommend abstractions, memoization, state libraries, or similar changes without a concrete problem and expected benefit.
- Skip dimensions that do not apply to the scope.

### Phase 4 — Classify findings

| Priority | Meaning |
|----------|---------|
| Critical | Breaks functionality, causes runtime errors or data loss, or is a serious accessibility/security blocker. |
| High | Significant bug, accessibility, or performance issue affecting a meaningful share of users, or a clear contract violation. |
| Medium | Maintainability or UX issue with real but limited impact. |
| Low | Minor real issue or non-blocking improvement; not a purely cosmetic preference. |

Each finding must include:

- Title
- Priority
- File and location (`path/to/file.tsx:42`, or the component/function/section when the line is uncertain)
- Problem (brief)
- Impact
- Recommendation (a possible solution, not an implementation)
- Evidence (a small snippet only when needed)

If one issue affects multiple locations, list all affected locations.

### Phase 5 — Produce the report

Use this structure:

```
# Frontend audit — <scope>

## General summary
<Scope audited, dimensions evaluated, overall assessment, counts by priority.>

## Findings

### Critical
#### <Title>
- **File and location:** ...
- **Problem:** ...
- **Impact:** ...
- **Recommendation:** ...

### High
...

### Medium
...

### Low
...

## Correctly implemented aspects
- ...

## Conclusion and suggested next steps
- ...
```

- Omit a priority section that has no findings or mark it as "None". Never invent filler findings to fill a level.
- If no relevant findings exist, state clearly: "No relevant findings were identified in the audited scope."
- The report is the final deliverable. Do not start implementing fixes.

## Hard rules

- **Never modify, create, or delete files.** This skill is read-only.
- **Never implement fixes without explicit authorization.** The skill ends with the report; if the user asks to fix something, tell them to do it outside this skill after reviewing the report.
- **Analyze only the requested scope.**
- **Do not assume all recommendations are necessary.**
- **Differentiate real problems from style preferences.**
- **Do not recommend abstractions or optimizations without concrete justification.**
- **Identify the file and location involved in every finding.**
- **If no relevant problems are found, say so clearly.**
- **Project-specific rules come from the project-memory file (`AGENTS.md` preferred). Keep this skill reusable across frontend projects.**
- **Reply in the same language as the user's prompt.**

## Arguments

The skill receives the audit scope from the conversation: a file, folder, component, page, feature, or the whole project. It does not require command-line arguments. If the scope is ambiguous, ask before inspecting.
