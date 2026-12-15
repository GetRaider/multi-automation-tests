# AI Manual Test Run: webscraper smoke, WEBSCRAPER-LOGIN-5, 2026-12-16 00:07

Environment: https://webscraper.io | Product ref: unknown | Run by: Claude Code (claude-sonnet-5-5), headless
Arguments: `webscraper smoke, WEBSCRAPER-LOGIN-5`
TMS run: not sent (`docs/tms.md` is not enabled)

## Summary

Passed: 2 | Failed: 0 | Blocked: 1 | Skipped: 0

| Case ID            | Title                                                    | Result  | Failed step | Note                                    |
| ------------------ | -------------------------------------------------------- | ------- | ----------- | --------------------------------------- |
| WEBSCRAPER-LOGIN-1 | Valid credentials open the protected page                | blocked |             | Needs the user to type the password     |
| WEBSCRAPER-LOGIN-2 | The protected page redirects a visitor without a session | passed  |             | Redirected to the login page            |
| WEBSCRAPER-LOGIN-5 | An empty form shows both required-field messages         | passed  |             | Both messages shown, no session cookie  |

## Failures and blocked cases

### WEBSCRAPER-LOGIN-1: Valid credentials open the protected page

Not run: the site is neither local nor a test environment, so the password has to be typed by the user, and the run was unattended.

Evidence: `artifacts/manual-runs/2026-12-16-0007/`, local and not committed.
