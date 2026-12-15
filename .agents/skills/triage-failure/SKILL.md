---
name: triage-failure
description: Find the cause of a failing or flaky test before changing anything. Use whenever a test fails, locally or in CI.
---

# Triage a failing test

The goal is the cause, not a green run. Do not edit until you have classified the failure.

1. Reproduce: run the spec alone with retries off (command in `docs/framework.md`, "Agent Verify"). Read the full error, the trace and the response or page state.
2. Look at the page with `pnpm exec playwright cli` when the failure is in the UI. If a product repository is available (`docs/product-sources.md`), check what changed there.
3. Classify, with evidence:

| Cause       | Sign                                                        | Action                                                        |
| ----------- | ----------------------------------------------------------- | ------------------------------------------------------------- |
| Product     | The app contradicts the expectation in the test case             | Report the bug. Leave the test red                            |
| Test        | The product is right, the locator, wait or logic is wrong   | Fix the test. The expectation stays                           |
| Data        | The state or data the test relies on changed                | Make the test own or find its data                            |
| Environment | Network, outage, rate limit, browser install, configuration | Report it. Do not change test code                            |

4. If the cause is unclear, say so. Do not pick the most convenient one.
5. Changing an expectation or assertion, adding `skip` or `fixme`, raising a timeout or adding a retry needs the user's approval first.
6. After a fix, run the Agent Verify checks again.

Report: cause, evidence, what changed or what you need from the user.
