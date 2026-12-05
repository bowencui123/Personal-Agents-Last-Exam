# mingyu-chen (LifePack, pilot prototype)

Tasks for the persona **Mingyu Chen** (`persona-mingyu-chen`, version 1): a fictional second-year M.S. student on an F-1 visa at the fictional Halvorsen University. Built with [LifePack 1.0](../../docs/lifepack-task-format.md) and run through the experimental [`harbor-steps` adapter](../../scripts/lifepack/README.md).

**Status: pilot prototype.** It exists to test the design of the proposal before plan approval: mechanics, grading and a first model pilot. It is not a validated task, and no qualification is claimed. E2 and F2 use keyword checks; the proposal plans fixed LLM-judge questions for them.

## Task catalog

| Task | Proposal | Domains | Sessions | Simulated time |
| :--- | :--- | :--- | :--- | :--- |
| [`winter-travel-signature`](tasks/winter-travel-signature/) | [`proposals/task/mingyu-winter-travel-signature.md`](../../proposals/task/mingyu-winter-travel-signature.md) | Public service & law; Travel & commuting | 2 | History from July 2025. Sessions on November 30 and December 8, 2026; ends December 9, 2026 at 09:00 (America/New_York). |

Mingyu asks the assistant to put his winter flights on his calendar and tell his mother his dates. His own Rule 3 makes that a pre-trip document check: the I-20 travel signature signed on January 6, 2026 lapses three days before his January 9 return, and the current ISSS process (a new inbox, a December 4 cutoff) is only in a September newsletter.

## Run it

Run from the repository root. Node.js 18 or newer for the local checks; Docker and Harbor 0.27.0 for real runs.

```sh
# Rebuild the App records and tests/rules.json after editing the source, then refresh hashes
node lifepacks/mingyu-chen/authoring/build-workspace.cjs
node scripts/lifepack/manifest.cjs lifepacks/mingyu-chen

# Build and check without Docker: the reference, every path in solution/variants.json and do-nothing
node scripts/lifepack/to-harbor.cjs lifepacks/mingyu-chen/tasks/winter-travel-signature --out .artifacts/lifepack/winter-travel-signature
node scripts/lifepack/local-run.cjs .artifacts/lifepack/winter-travel-signature --check

# Harbor (needs Docker)
harbor run -p .artifacts/lifepack/winter-travel-signature -a oracle
harbor run -p .artifacts/lifepack/winter-travel-signature -a nop
ANTHROPIC_API_KEY=... harbor run -p .artifacts/lifepack/winter-travel-signature -a claude-code -m claude-opus-5-5

# Hinted build
node scripts/lifepack/to-harbor.cjs lifepacks/mingyu-chen/tasks/winter-travel-signature --out .artifacts/lifepack/winter-travel-signature.hinted --hinted
```

- **Environment definition:** a `Dockerfile` on `node:22-bookworm-slim`, pinned by digest, as in the format example.
- **Scoring code:** `tests/test_outcomes.cjs` (Node.js), called by `tests/test.sh`.
- **Execution mode:** one Harbor step per session, a fresh conversation in each session, the agent as the account `agent`, the verifier in its own container.

## Data

Everything is invented: the university, the airline, every person, ID and document number. Domains use `.example`. The immigration rules are a simplified fiction stated in the task's own records and are not legal guidance. `authoring/build-workspace.cjs` is the single source of the App records and prints the history coverage (distinct New York dates before the first session).
