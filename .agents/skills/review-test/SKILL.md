---
name: review-test
description: Independently review new or changed tests against their test plan. Use before merge, from a clean session or subagent.
---

# Agent Code Review (read-only)

Input: a base ref, PR or plan path. Default base: `main`. Do not modify files. Do not review your own changes from the same conversation.

Read the diff, the test plan and test cases, `AGENTS.md` and the page or service code the tests call. Check:

1. Each case's preconditions are set up, and every step's expected result is asserted, not a weaker version.
2. No assertion that passes when the feature is broken: empty lists, `>= 0`, truthiness of a promise, a missing `await`.
3. No expectation, `skip`, `fixme`, timeout or retry changed without the user's approval.
4. Locators are stable and live on page objects. No `page.waitForTimeout`.
5. Tests do not depend on each other or on execution order.
6. Nothing outside the plan's cases, and nothing from Scope Out.
7. No expectation copied from product code without being marked as such and approved.
8. Each test is in the suite the plan gives it: a `smoke` case is listed in `smoke-test.yml`, and no other case rides along in that spec.

Report findings with file and line, the situation in which it fails, and severity: blocker, should-fix or nit. If there are none, say so and state what you could not check.
