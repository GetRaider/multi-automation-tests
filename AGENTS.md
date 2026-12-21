# multi-automation-tests

Playwright and TypeScript tests for more than one app. Use pnpm. Do not add another lockfile.

## Run

`.env` is created on install when it is missing. Required variables: `APP` (`bbc`, `typicode` or `webscraper`), `ENV` (`prod` or `custom`), `SPECS_TYPE` (`web` or `api`).

- `pnpm test` — headed
- `pnpm test:headless`
- `pnpm test:ui`
- `pnpm test:debug`
- `pnpm run codeCheck` — `tsc` and eslint; run this before you call a change done

`SPECS_REGEX` is a comma-separated list of spec file names or `@tags`, not both; each entry is a regex. Leave it empty to run every spec for that app and type. `EXCLUDE_SPECS_REGEX` leaves matches out.

## Layout

- Specs live in `specs/<app>/web` and `specs/<app>/api`.
- App pages, services, and API controllers live in `src/apps/<app>/`.
- Shared elements and the HTTP client live in `src/apps/shared/`.
- `src/fixtures/common.fixture.ts` exposes the `web` and `api` fixtures.
- `src/constants/raw-apps.constant.ts` registers pages, services, and controllers.

Write specs with `testHelper.runSuite`. UI steps go through `web.app.<app>.<feature>`. Put locators on page objects and resolve them with `ElementFinderHelper`.

## Workflow

New tests follow `docs/framework.md`: Triage, Test Plan with test cases, Implement, Agent Verify, Agent Code Review, Human Verify, Human Code Review, Run in its suite. Skills: `write-test-plan`, `implement-test`, `triage-failure`, `review-test`. To run a case by hand: `run-ai-manual-test`.

When an app has a product repository in `docs/product-sources.md`, or the user names one, read it by the rules there.

## Rules

- Await helper results. `promiseHelper.allTrue` returns a promise, and a bare promise is always truthy.
- `envHelper.isCI` is a method. Call it.
- A custom API base URL is `CUSTOM_API_URL`. A custom web base URL is `CUSTOM_WEB_URL`.
- When a fixture creates a Playwright API request context, dispose that context after `use`.
- Do not use `page.waitForTimeout`.
- Do not change an expectation, add `skip` or `fixme`, or raise a timeout or retry without the user's approval.
- An assertion must be able to fail.
- Secrets come from `.env` locally and from GitHub secrets in CI. Never write their values into specs, constants, docs or logs, and never print them in an assertion.
- When you change an existing app, keep its page, service, and element style.
- `specs/` is the executable suite. Test plans and planner output go to `docs/<app>/`, not there.
- `seed.spec.ts` is only the seed for Playwright's test agents. It is not selected by `SPECS_REGEX`.

## Agents

This file is the instruction source for every coding agent. `CLAUDE.md` is a symlink to it. Skills are installed in `.agents/skills`. `.claude/skills` and `.cursor/skills` are symlinks to that directory.

- Coding agents drive the browser with `pnpm exec playwright cli`. The skill name is `playwright-cli`.
- The `playwright` MCP server in `.mcp.json` is `@playwright/mcp`.
- The planner definition is in `.claude/agents/`. It calls the `playwright-test` MCP server (`playwright run-test-mcp-server`).

Regenerate the Claude definitions with `pnpm exec playwright init-agents --loop=claude`. That command overwrites `.mcp.json`. Afterward, restore the `playwright` server next to `playwright-test`, and delete the generator and healer definitions it adds (see `docs/framework.md`). Keep project rules in this file. Cursor reads this file directly. Claude Code reads it through the `CLAUDE.md` symlink. `.cursor/mcp.json` is a symlink to `.mcp.json`.

`@playwright/test` and the CI image stay on the same version: `1.66.0`, image `mcr.microsoft.com/playwright:v1.66.0-jammy`.
