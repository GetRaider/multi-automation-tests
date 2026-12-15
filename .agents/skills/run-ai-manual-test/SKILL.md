---
name: run-ai-manual-test
description: AI manual test run. The agent performs test cases step by step in the real app through the Playwright CLI, without test scripts, records pass or fail in docs and can send the results to a TMS. Takes cases, titles, suites, features, apps or files, comma-separated. Use when the user asks to run or check test cases manually, or to test a branch or environment without writing code.
---

# AI manual test run

This skill changes no tests, test cases or plan statuses.

## Arguments

One or more selectors, comma-separated, in any mix. Optionally an environment URL and a product ref, named in words. Default environment: the app's `prod` base URL in `src/constants/magic-strings.constants.ts`.

| Selector              | Example                         | Selects                                                       |
| --------------------- | ------------------------------- | ------------------------------------------------------------- |
| Case ID               | `WEBSCRAPER-LOGIN-3`            | That case                                                     |
| Test name             | `A wrong password is rejected`  | Cases whose title matches, fully or in part                   |
| Suite                 | `smoke`, `regression`           | `smoke`: cases with that suite in their plan. `regression`: every case |
| Feature or suite name | `login`, `webscraper/login`     | All cases of that feature                                     |
| App                   | `webscraper`                    | All cases of the app                                          |
| File name or path     | `login.test-cases.md`           | All cases in the file                                         |

An app narrows a suite when written together: `webscraper smoke`.

Resolve against `docs/*/*.test-cases.md` and their `*.test-plan.md`. Take the union without duplicates. A selector that matches nothing, or a name that matches several unrelated things, is a question to the user, not a guess. Show the resolved list and the environment before running.

## Before the run

- Read every selected case. Ask about ambiguous steps now, in one message, not in the middle of the run.
- Destructive or paid actions, and anything that changes real data, need the user's approval first.
- Create the run report from `docs/templates/ai-manual-test-run.template.md` as `docs/ai-manual-test-runs/<YYYY-MM-DD-HHmm>-<selection>.md`, with every case `not run`.

## Run

Run first the cases that need nothing from the user, then the rest together.

For each case:

1. Start a clean browser the user can watch: `pnpm exec playwright cli -s=<case-id> open <url> --headed`.
2. Set up the preconditions. If you cannot, the case is `blocked`.
3. Do one step at a time and check its expected result against the page (`snapshot`, `find`, `eval`). Judge by what you see now, not by an earlier run or the automated test.
4. Save evidence: `screenshot --filename=artifacts/manual-runs/<run>/<case-id>/step-<n>.png`.
5. On a site that is not local or a test environment, the user types passwords and submits in the open window. Ask and wait. Take no snapshot or screenshot while a password field is filled. Do not read `.env`. If the user is not available, the case is `blocked`.
6. `close` the session and write the result into the report at once, so an interrupted run keeps what it has.

A failed or blocked case does not stop the run.

| Result    | Meaning                                                  |
| --------- | -------------------------------------------------------- |
| `passed`  | Every step matched its expected result                   |
| `failed`  | A step did not match                                     |
| `blocked` | It could not be run: precondition, access, password, outage |
| `skipped` | The user excluded it                                     |

For each failure write a bug draft in the report and say whether it looks like a product bug, a wrong case or the environment.

## Finish

Complete the summary in the report and show it in the chat. No passwords, tokens or personal data in the report or in evidence.

Then, if `docs/tms.md` has a TMS enabled, send the results by the rules in that file.
