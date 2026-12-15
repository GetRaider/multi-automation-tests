---
name: write-test-plan
description: Draft a test plan and its test cases for one feature of an app before any test code is written. Use when the user asks what to test, or for a test plan, test cases or scenarios.
---

# Write a test plan

Input: app and feature, optionally a product repository ref. Output, in `docs/<app>/`: `<feature>.test-plan.md` and `<feature>.test-cases.md`, from the two templates in `docs/templates/`.

1. Read `AGENTS.md`, the existing specs in `specs/<app>/` and the pages and services in `src/apps/<app>/`. Do not plan what is already covered.
2. If `docs/product-sources.md` lists the app or the user names a repository, read the relevant code by the rules in that file and record the commit sha under Sources. If you cannot read it, say so.
3. Walk each flow with `pnpm exec playwright cli` (skill `playwright-cli`), or use the `playwright-test-planner` agent for broad exploration. For an API, call the real endpoints. Do not submit real credentials, payments or destructive actions.
4. Write the plan (risks, case list with a suite for each case, Scope Out), then one test case per row: title, preconditions, steps with an expected result for each step, attachments. One behavior per case. "Works correctly" is not an expected result.
5. Put unconfirmed expectations under Open questions instead of guessing, and mark in the plan's Source column where each one came from.
6. Set `Status: draft`, show the cases and questions, and stop. Only the user sets `approved`.

Do not write test code and do not write anything into `specs/`.
