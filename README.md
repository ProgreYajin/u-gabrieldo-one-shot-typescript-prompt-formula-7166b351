# One-Shot TypeScript Prompt Formula

[![make.fun](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/ProgreYajin/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/ProgreYajin/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A reusable prompt that a developer pastes into an AI coding agent to get a clean, fully tested TypeScript app in one pass.

## What it does

`main.ts` is a Node 22 program that uses only the standard library. It writes the formula to `/output/entry.txt` and creates `/output` if it does not exist. It makes no network or model calls and uses no clock or randomness, so every run produces the same output.

```sh
node main.ts
```

## How the formula is built

- **Fill-in header**: `{{APP}}`, `{{SPEC}}`, `{{RUNTIME}}`, `{{FRAMEWORK}}`, `{{TEST_RUNNER}}` and `{{RULES}}` let the same text work for any project. `{{RULES}}` holds per-project add-ons, for example a schema per route for an API or accessibility and e2e tests for a UI.
- **Plan first**: the agent restates the requirements, edge cases and failure modes, and defines the types before writing code.
- **Non-negotiable rules**: strict `tsconfig` with no escape hatches (`any`, unsafe `as`, `!`, `@ts-ignore`, `eslint-disable`). External input is parsed at the boundary and errors are typed or named. Every requirement, edge case and error path gets a test. No dead code or stubs.
- **Verification loop**: `tsc --noEmit`, `eslint . --max-warnings 0`, the tests, the build, then running the built app on an example from the spec. After any failure the agent fixes the root cause and reruns all five. It may never weaken a test, type or rule to get a pass.
- **Proof of done**: the agent shows each command with its final output, a map from each requirement to its test, and the known limits. Without that proof, the app is not shipped.

## Why this version

Two drafts were compared against the judging criteria in priority order:

- **Kept**: a fill-in header, then hard rules, a fixed check loop and a proof contract. Every rule is a bullet the agent can check, and "done" is a proof the agent can fail.
- **Rejected**: a "senior engineer" role with four prose phases (plan, implement, verify, report). It covered the same ground but repeated itself, blurred which rules are absolute, and went over the 1000-character limit.

## License

MIT, see [LICENSE](LICENSE).
