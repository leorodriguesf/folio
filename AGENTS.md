## Project

Folio is a TypeScript/Node take on [rendercv](https://github.com/rendercv/rendercv): generate a PDF CV from structured data plus informal journal notes.

## Code style (owner's rules — follow strictly)

- Always define functions with the `function` keyword (no arrow-function declarations for named functions).
- Functions with more than one parameter take a single named-object parameter.
- Functions 4–20 lines; files under 500 lines; one responsibility per function/module.
- Specific, unique names; avoid `data`, `handler`, `Manager`.
- Explicit types; no `any`, no untyped functions.
- No duplication; early returns over nesting; max 2 indentation levels.
- Error messages must include the offending value and the expected shape.
- Comments explain WHY, not WHAT; keep existing comments when refactoring. Public functions get a docstring with intent plus a usage example. Reference issue numbers/SHAs for bug-driven lines.
- Inject dependencies via parameters/constructors, not global imports; wrap third-party libs behind a thin interface owned by this project.
- Tests: every new function gets one; bug fixes get a regression test; mock external I/O with named fake classes, not inline stubs; keep them F.I.R.S.T.
- Formatting is Prettier's call; don't debate style.
- Logging: structured JSON for debugging/observability; plain text only for user-facing CLI output.

## Tooling

- Package manager is **pnpm** (never npm/yarn). Commands live in `package.json` scripts; `pnpm run check` runs everything.
- Keep the repo root lean: configure each tool inside `package.json` (e.g. the `prettier` key) whenever the tool supports it. Create a dedicated config file only when the tool has no `package.json` support (currently: `tsconfig*.json`, `eslint.config.ts`, `vitest.config.ts`, `pnpm-workspace.yaml`, `.prettierignore`), and prefer CLI flags in scripts over a new file for trivial settings. When adding a tool, check its docs for `package.json` support first.

## Guardrails

- Git hooks (husky) are installed by `pnpm install`. `pre-commit` runs lint-staged (Prettier, ESLint `--fix`, tests related to staged files); `pre-push` runs `pnpm run check` (typecheck, build, lint, format check, tests).
- CI (`.github/workflows/ci.yml`) runs the same `pnpm run check`. Never bypass hooks with `--no-verify`; fix the cause instead.
