---
name: frontend-audit
description: Audits frontend code and visual design (React, TypeScript, CSS/Tailwind, accessibility, performance, responsive design, architecture) and produces prioritized findings. Read-only by default, with optional persistent reports when explicitly requested.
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
4. Inspection must never modify or delete application files.
   Do not implement fixes, run formatters, install dependencies,
   or execute mutating commands.

5. Creating audit reports is allowed only when explicitly requested
   by the user, following the Report persistence rules.
6. If the screenshot cannot be accessed or the implemented UI cannot be observed, report this limitation instead of assuming visual differences.

### Phase 3 — Evaluate the audit dimensions

Evaluate only the dimensions relevant to the scope:

| Dimension         | What to look for                                                                                                                                                                                                                                  |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| React             | Component responsibilities, props design, state placement, derived state, effects used for rendering logic, hook rules and dependencies, composition and reuse.                                                                                   |
| TypeScript        | Typing of params/returns/state, `any`, unsafe assertions, duplicated or inaccurate interfaces, nullable/undefined handling, type-safety gaps.                                                                                                     |
| CSS and Tailwind  | Consistency with the project's styling approach, unnecessary or conflicting classes, repeated class strings, dead styles, maintainability.                                                                                                        |
| Accessibility     | Semantic HTML, heading hierarchy, landmarks, labels for controls, alt text, keyboard operability, focus handling and visible focus, ARIA correctness.                                                                                             |
| Performance       | Unnecessary renders or computations, effect waterfalls, heavy assets, missing stable identities where they matter, justified memoization.                                                                                                         |
| Responsive design | Layout behavior across viewport sizes, overflow, wrapping, touch targets, fixed dimensions, responsive utility usage.                                                                                                                             |
| Architecture      | Folder organization, separation of responsibilities, coupling, duplication, colocation, maintainability, alignment with project conventions.                                                                                                      |
| Best practices    | Readability, naming, complexity, dead code, duplicated logic, consistency with project-memory rules.                                                                                                                                              |
| Visual design     | Compare the implemented UI against supplied reference images. Evaluate visual hierarchy, spacing, alignment, proportions, typography, colors, component positioning, consistency, and responsive behavior when viewport information is available. |

Rules:

- Project-specific rules come from the project-memory file, not from this skill.
- Do not flag personal preferences as defects.
- Do not recommend abstractions, memoization, state libraries, or similar changes without a concrete problem and expected benefit.
- Skip dimensions that do not apply to the scope.
- When reference screenshots are provided, compare them against the actual implementation.
- Do not assume visual properties that cannot be verified from the screenshot.
- Distinguish observable visual differences from subjective design preferences.
- If the screenshot represents only one viewport, do not assume the intended behavior at other viewport sizes.

### Phase 4 — Classify findings

| Priority | Meaning                                                                                                                    |
| -------- | -------------------------------------------------------------------------------------------------------------------------- |
| Critical | Breaks functionality, causes runtime errors or data loss, or is a serious accessibility/security blocker.                  |
| High     | Significant bug, accessibility, or performance issue affecting a meaningful share of users, or a clear contract violation. |
| Medium   | Maintainability or UX issue with real but limited impact.                                                                  |
| Low      | Minor real issue or non-blocking improvement; not a purely cosmetic preference.                                            |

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

- Never modify or delete application files.
- Never create files unless the user explicitly requests persistent audit output.
- **In Plan mode, create nothing.** Never create, write, edit, or delete any file, inside or outside the project (including `specs/audits/`, `~/.opencode/plan`, and `/tmp`). Present the audit report only in the conversation and state that saving it requires leaving Plan mode.
- Creating an audit report does not authorize implementation or application changes.
- **Never implement fixes without explicit authorization.** The skill ends with the report; if the user asks to fix something, tell them to do it outside this skill after reviewing the report.
- **Analyze only the requested scope.**
- **Do not assume all recommendations are necessary.**
- **Differentiate real problems from style preferences.**
- **Do not recommend abstractions or optimizations without concrete justification.**
- **Identify the file and location involved in every finding.**
- **If no relevant problems are found, say so clearly.**
- **Project-specific rules come from the project-memory file (`AGENTS.md` preferred). Keep this skill reusable across frontend projects.**
- **Reply in the same language as the user's prompt.**
- This skill is exclusively for auditing. Never implement,
  fix, refactor, or improve application code.
- Never delegate implementation tasks to another agent or skill.
- Recommendations must remain descriptive. Do not execute them.
- If the user requests improvements while invoking this skill,
  audit and document the required changes without implementing them.

## Arguments

The skill receives the audit scope from the conversation: a file, folder, component, page, feature, or the whole project. It does not require command-line arguments. If the scope is ambiguous, ask before inspecting.

## Report persistence

- By default, present the audit report in the conversation without creating files.
- If the user explicitly requests a persistent report, save it as a Markdown file.
- **Plan mode overrides persistence:** if the agent is in Plan mode, never create, write, edit, or delete any file anywhere (including `specs/audits/`, the plan directory, and `/tmp`). Present the report only in the conversation and tell the user that saving it requires leaving Plan mode.
- Store all audit reports in `specs/audits/`.
- Use sequential numeric prefixes starting with `01`.
- Generate a descriptive kebab-case filename based on the audit scope.
- Before creating a report, inspect existing audit files to determine the next available number.
- Never overwrite or delete existing audit reports.
- Each audit must have its own independent report.
- Do not append unrelated audit findings to existing reports.
- Creating an audit report does not authorize modifying application source files.
- Ensure the `specs/audits/` directory exists before saving an audit report.
- If the directory does not exist, create it.
- Save the report inside that directory using the next available sequential number.
