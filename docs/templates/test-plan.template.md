# <Feature>: Test Plan

App: <app> | Type: web | api
Status: draft | approved

## What can break

The risks worth testing, most costly first.

## Sources

Requirements, tickets, designs, and the product repository ref with commit sha if it was read (`docs/product-sources.md`).

## Test cases

Full cases are in `<feature>.test-cases.md`, from `docs/templates/test-cases.template.md`.

| ID                | Title                 | Priority | Source of expectations | Suite      | Status |
| ----------------- | --------------------- | -------- | ---------------------- | ---------- | ------ |
| <APP>-<FEATURE>-1 | <behavior under test> | high     | requirement            | regression | todo   |

Priority: high, medium or low. Source: requirement, product owner, `code <owner/name>@<sha>` or `observed <date>`. Suite: `smoke` or `regression` (`docs/framework.md`, "Suites"). Status: `todo`, `implemented` (code ready, verification waits for you) or `done`.

## Scope Out

What is deliberately not tested, and why.

## Open questions

Expectations nobody has confirmed. A case that depends on one is not ready to implement.
