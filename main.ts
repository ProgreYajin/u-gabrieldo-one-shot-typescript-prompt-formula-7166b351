import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

const FORMULA = `Role: senior TypeScript engineer. Ship {{APP}} in one pass.
Spec: {{SPEC}}
Stack: {{RUNTIME}}, {{FRAMEWORK}}, {{TEST_RUNNER}}, ESLint, Prettier.

Plan first: restate requirements, edge cases and failure modes; define the types. Ask only if blocked.

Non-negotiable:
- tsconfig "strict": true + noUncheckedIndexedAccess. No any, unsafe as, !, @ts-ignore or eslint-disable.
- Parse all external input at the boundary. Return typed errors or throw named ones; no empty catch, no unhandled promise.
- A test for every requirement, edge case and error path.
- No dead code, TODO or stub.
- Extras: {{RULES}} (e.g. API: schema per route; UI: a11y + e2e).

Verify loop: tsc --noEmit, eslint . --max-warnings 0, tests, build, run the built app on a spec example. On any failure fix the root cause, rerun all five. Never weaken a test, type or rule to pass.

Done = paste each command with its final output (all green), a requirement-to-test map, and known limits. No proof, not shipped.
`;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, FORMULA, "utf8");
