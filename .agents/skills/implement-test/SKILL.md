---
name: implement-test
description: Implement one test case (or a small group) from an approved test plan using this repo's architecture, then prove the test can fail. Use when the user asks to implement or add a test.
---

# Implement a test

Input: a test case ID or a plan path. If empty, take the first `todo` case of the relevant plan.

## Before code

- The plan must be `approved`. If it is not, or there is none, say so and stop. Exception: one extra case next to existing tests, where the user states the expected result.
- Take one test case or a small related group. Read its preconditions and steps, `AGENTS.md` and the neighbouring spec, page and service.
- If a product repository is available (`docs/product-sources.md`), use it to find test ids, endpoints, states and test data setup.

## Implement

- Write the spec with `testHelper.runSuite`. Use the case ID as `testCaseId` and its title as the test name.
- Set up the preconditions in hooks or at the start of the test. Do not assume them.
- Wrap each case step in `test.step()` with the step's text, and assert that step's expected result inside it.
- UI steps go through `web.app.<app>.<feature>`; API calls through `api.app.<app>.<feature>`. Reuse before adding.
- Register new pages, services and controllers in `src/constants/raw-apps.constant.ts`.
- Locators live on page objects. Prefer role, label and test id. Never use generated class names (such as `ssrcss-...`).
- Assert the exact expected results from the case. An assertion that cannot fail (`>= 0`, `toBeDefined` on a value that always exists, a loop over a list that may be empty) is not an assertion.
- If the app does not behave as the case says, stop and report. Do not change the expectation to match the app.

- Apply the case's suite from the plan (`docs/framework.md`, "Suites"). With no plan, the suite is `regression`.

## New app

When `src/apps/<app>/` does not exist yet, also:

1. Add the name to the `App` enum in `src/helpers/assembler/assembler.helper.types.ts`.
2. Add the base URL to `src/constants/magic-strings.constants.ts`.
3. Register services and controllers in `src/constants/raw-apps.constant.ts` (an empty object if there are none) and type them in `src/fixtures/common.fixture.types.ts`.
4. Secrets: add the variable to `processEnv.helper.ts`, commented and empty in `default-env-variables.constants.ts`, and to the workflows as a GitHub secret.
5. CI: add the app to the choices in `manual-test.yml` and `smoke-test.yml`, and a job in `regression-test.yml`.
6. Docs: the app lists in `AGENTS.md` and `README.md`, a row in `docs/product-sources.md`, and "Suites" in `docs/framework.md`.

## Agent Verify

First, manual testing: run each case by the `run-ai-manual-test` skill (real calls for an API). Note pass or fail per step. A mismatch is a finding about the product, the case or the environment: report it, do not adjust the case to fit.

Then the automated checks from `docs/framework.md`, "Agent Verify": `codeCheck`, 5 repeats with retries off, and a deliberately broken expectation that makes the test fail. Restore the expectation afterwards. On any unexpected failure use `triage-failure`.

## Close

Set the case status in the plan: `done` when all of Agent Verify passed for it, `implemented` when the code is ready but a step was left to the user (for example typing a password on a site you may not). Report: files changed, the manual pass/fail per step, commands run with their results, how you broke the test and what it reported, anything not verified. Do not commit unless asked. Next is Agent Code Review: `review-test` in a clean session. Add a "Check by hand" list for Human Verify, with the exact command for every run left to the user.
