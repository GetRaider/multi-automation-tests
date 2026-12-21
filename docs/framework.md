# Agentic Testing Framework

How a test goes from an idea to a merged spec, with any coding agent.

Status: v0 (December 2026). Not yet validated on a real test case.
Repo rules are in `AGENTS.md`. Adapted from the Agentic Development Framework in `idea-monorepo`.

## Principles

1. The repo is the source of truth.
2. Files are the handoff between steps and tools.
3. You decide at the gates, the agent does the rest.
4. One test case, or a small related group, per session.
5. A green run is not proof. A test is done when it has also been seen to fail.

## Workflow

| Step                 | Who                       | Skill             | Output                                                                  | Done when                                   |
| -------------------- | ------------------------- | ----------------- | ----------------------------------------------------------------------- | ------------------------------------------- |
| 0. Triage            | You                       | none              | Path                                                                    | You know what is tested, why, and the path  |
| 1. Plan              | Agent drafts, you approve | `write-test-plan` | `<feature>.test-plan.md` and `<feature>.test-cases.md` in `docs/<app>/` | You set the plan to `approved`              |
| 2. Implement         | Agent                     | `implement-test`  | Spec, pages, services                                                   | The test follows the case step by step      |
| 3. Agent Verify      | Agent                     | `implement-test`  | Manual pass or fail per step, check results                             | Manual testing and automated checks pass    |
| 4. Agent Code Review | Clean agent session       | `review-test`     | Findings                                                                | No open blockers                            |
| 5. Human Verify      | You                       | none              | Pass or fix list                                                        | The test does what the case says when you try it |
| 6. Human Code Review | You, on the PR            | none              | Approved and merged PR                                                  | You reviewed the diff and the findings      |
| 7. Run in its suite  | You                       | none              | A run of the suite that includes the test                               | The test has run and passed in CI           |

When a test fails at any point, use `triage-failure`.

`run-ai-manual-test` also works on its own: for a case that is not automated yet, or to check a branch or environment before a release. It takes cases, titles, suites, features or files, comma-separated, writes each run to `docs/ai-manual-test-runs/`, and sends results to a TMS when `docs/tms.md` enables one.

### Triage

| Request                                                        | Path                     |
| -------------------------------------------------------------- | ------------------------ |
| New feature coverage, or expectations nobody has written down  | 1 → 7                    |
| One more case next to existing tests, expectation already known | 2 → 7, plan is optional |
| Failing or flaky test                                          | `triage-failure`         |
| Change to the framework core (`src/helpers`, fixtures, config) | Design it with the agent first, then review |

### Agent Verify

Manual testing by the agent: it runs every case in the real app with the `run-ai-manual-test` skill and compares each step with its expected result. This checks the case against the real app, which a green test does not.

What the agent may not do itself, it leaves to you with the exact command, and marks the case `implemented`. The case becomes `done` when that run passes.

Automated checks:

1. `pnpm run codeCheck` passes.
2. The spec passes 5 times in a row with retries off:

   ```bash
   ENV=prod APP=<app> SPECS_TYPE=<web|api> SPECS_FOLDER_NAME= SPECS_REGEX=<spec name> EXCLUDE_SPECS_REGEX= TEST_RETRY=0 pnpm exec playwright test --repeat-each=5
   ```

   Pass all the variables, because a local `.env` can silently narrow the run.
3. The test fails when the expectation is broken on purpose: change the expected value, run it, see it fail for that reason, restore it.

### Human Verify

You walk the case yourself in the app, or watch it run with `pnpm test:ui`. Required for the first case of a feature and for every `high` priority case, otherwise on demand.

## Suites

A test nobody runs protects nothing. Each case gets a suite in the plan, approved with it.

| Suite        | What goes in                                              | How it gets there                                                                                   |
| ------------ | --------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `regression` | Every test. The default.                                   | Automatic for `bbc` web, `typicode` api and `webscraper` web. A new app or type needs its own job in `regression-test.yml`. |
| `smoke`      | Critical paths only: fast, stable, safe to run on any push | Also add the spec name to `SPECS_REGEX` in `smoke-test.yml`, and update `README.md`, in the same PR. |

`SPECS_REGEX` selects whole spec files, so a smoke case goes into a spec that holds only smoke cases.

Nothing runs on a schedule or on pull requests in this repository. A suite runs when you start it from Actions or a product repository calls it (`README.md`). After merge, start it or check the product's run, and use `triage-failure` if the test fails there.

## Gates

The agent stops and asks you before it:

- writes code for a plan that is not `approved`;
- changes an existing expectation or assertion;
- adds `skip` or `fixme`;
- raises a timeout or adds a retry to get a test through.

## Product source

When an app's product repository is listed in `docs/product-sources.md` (or you name a repository and branch) and it is readable, agents read it while planning, implementing and triaging. It shows how the app is built. It does not decide what the app should do.

## Browser tools

| Tool                                            | Use for                                                                 |
| ----------------------------------------------- | ----------------------------------------------------------------------- |
| Playwright CLI (`pnpm exec playwright cli`), default | Walking a case before writing it, checking locators, screenshots, inspecting a failure |
| `playwright-test` MCP                           | Only through the planner agent                                          |
| `playwright` MCP                                | Only for a client that cannot run shell commands                        |

The CLI is the default because it saves page snapshots to files instead of pushing them into the agent's context, and it works from any coding agent. Read pages and use generated refs to explore, but write locators by the rules in `implement-test`. The test run, not the browser session, is what verifies a test.

## Playwright test agents

`playwright-test-planner` may be used to explore an app and draft test cases for step 1. Its output goes into the test plan format under `docs/`, never into `specs/`.

The generator and healer are not used. The generator writes raw `test()` calls that bypass `runSuite` and page objects. The healer is allowed to change expectations to get a green run, which can hide a product bug.
