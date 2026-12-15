# Login: Test Plan

App: webscraper | Type: web
Status: approved

## What can break

1. A visitor without a session reaches the protected page.
2. The valid account cannot log in.
3. Wrong credentials are accepted.
4. Logout leaves the session usable.
5. The form gives a wrong or missing validation message.

## Sources

- Page: https://webscraper.io/test-sites/website-state-setup-login (walked on 2026-12-15).
- Protected page: https://webscraper.io/test-sites/website-state-setup.
- Site script `https://webscraper.io/js/app.js?id=1ff8f80e2123740a9443261a0fd3e4fc`, read on 2026-12-15. It holds the whole login logic.
- No requirements and no product repository. The expected results describe what the site does now.

The login is client-side only: the script compares both values in the browser and sets the cookie `wss-logged-in=1` for one hour. Loading the login page deletes that cookie.

## Test cases

Full cases are in `login.test-cases.md`.

| ID                 | Title                                                      | Priority | Source of expectations     | Suite      | Status |
| ------------------ | ---------------------------------------------------------- | -------- | -------------------------- | ---------- | ------ |
| WEBSCRAPER-LOGIN-1 | Valid credentials open the protected page                  | high     | site script                | smoke      | done   |
| WEBSCRAPER-LOGIN-2 | The protected page redirects a visitor without a session   | high     | observed 2026-12-15        | smoke      | done   |
| WEBSCRAPER-LOGIN-3 | A wrong password is rejected                               | high     | site script                | regression | done   |
| WEBSCRAPER-LOGIN-4 | A wrong username is rejected                               | medium   | site script                | regression | done   |
| WEBSCRAPER-LOGIN-5 | An empty form shows both required-field messages           | medium   | observed 2026-12-15        | regression | done   |
| WEBSCRAPER-LOGIN-6 | Logout ends the session                                    | high     | site script                | regression | done   |

Priority: high, medium or low. Source: "site script" is read from the script above and not yet seen in the browser. Suite: `smoke` or `regression` (`docs/framework.md`, "Suites"). Status: `todo`, `implemented` (code ready, verification waits for you) or `done`.

## Scope Out

- Session expiry after one hour: too slow to wait for, and it is plain browser cookie behavior.
- Security of the login (setting the cookie by hand grants access): a demo site with client-side checks by design.
- Trimming of spaces around the username, letter case, long values: low risk here.
- Visual layout, cookie consent banner, site header and footer.

## Open questions

1. Cases 1, 3, 4 and 6 have not been run in the browser: planning did not type any password. Walk cases 1 and 6 once, or confirm that the script is enough.
2. What should the protected page show after login? Only the logout control is known from the script.
3. Should the password come from `USER_PASSWORD` in `.env`, or from a new variable for this app?
