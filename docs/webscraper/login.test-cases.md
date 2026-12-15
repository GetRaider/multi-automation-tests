# Login: Test Cases

Plan: `login.test-plan.md`. Approving the plan approves these cases. A changed case returns the plan to `draft`.

Login page: `/test-sites/website-state-setup-login`. Protected page: `/test-sites/website-state-setup`. Both on https://webscraper.io. The username of the test account is `webscraper`. Its password comes from `.env`.

---

## WEBSCRAPER-LOGIN-1: Valid credentials open the protected page

### Preconditions

- New browser context without the `wss-logged-in` cookie.
- Cookie consent banner, if shown, is declined.

### Steps

| #   | Step                        | Expected result                                                         |
| --- | --------------------------- | ----------------------------------------------------------------------- |
| 1   | Open the login page         | Username, Password and Submit are visible                               |
| 2   | Enter the username          | The field holds `webscraper`                                            |
| 3   | Enter the valid password    | The field holds the value, masked                                       |
| 4   | Click Submit                | The URL is the protected page, a logout control is visible, the cookie `wss-logged-in=1` is set |
| 5   | Reload the page             | The protected page stays open                                           |

### Attachments

none

---

## WEBSCRAPER-LOGIN-2: The protected page redirects a visitor without a session

### Preconditions

- New browser context without the `wss-logged-in` cookie.

### Steps

| #   | Step                            | Expected result                                       |
| --- | ------------------------------- | ----------------------------------------------------- |
| 1   | Open the protected page by URL  | The URL becomes the login page and the form is visible |

### Attachments

none

---

## WEBSCRAPER-LOGIN-3: A wrong password is rejected

### Preconditions

- New browser context without the `wss-logged-in` cookie.
- Cookie consent banner, if shown, is declined.

### Steps

| #   | Step                                            | Expected result                                                                     |
| --- | ----------------------------------------------- | ----------------------------------------------------------------------------------- |
| 1   | Open the login page                             | The form is visible                                                                 |
| 2   | Enter `webscraper` and the password `wrong-password` | Both fields hold the values                                                     |
| 3   | Click Submit                                    | `Invalid password.` is shown, no username message, the URL stays, no session cookie |

### Attachments

none

---

## WEBSCRAPER-LOGIN-4: A wrong username is rejected

### Preconditions

- New browser context without the `wss-logged-in` cookie.
- Cookie consent banner, if shown, is declined.

### Steps

| #   | Step                                  | Expected result                                                                     |
| --- | ------------------------------------- | ----------------------------------------------------------------------------------- |
| 1   | Open the login page                   | The form is visible                                                                 |
| 2   | Enter `nobody` and the valid password | Both fields hold the values                                                         |
| 3   | Click Submit                          | `Invalid username.` is shown, no password message, the URL stays, no session cookie |

### Attachments

none

---

## WEBSCRAPER-LOGIN-5: An empty form shows both required-field messages

### Preconditions

- New browser context without the `wss-logged-in` cookie.
- Cookie consent banner, if shown, is declined.

### Steps

| #   | Step                | Expected result                                                                                   |
| --- | ------------------- | ------------------------------------------------------------------------------------------------- |
| 1   | Open the login page | Both fields are empty and no message is shown                                                     |
| 2   | Click Submit        | `Username is required.` and `Password is required.` are shown, the URL stays, no session cookie |

### Attachments

none

---

## WEBSCRAPER-LOGIN-6: Logout ends the session

### Preconditions

- Logged in with the test account (WEBSCRAPER-LOGIN-1, steps 1 to 4).

### Steps

| #   | Step                           | Expected result                              |
| --- | ------------------------------ | -------------------------------------------- |
| 1   | Click the logout control       | The login page opens and the session cookie is gone |
| 2   | Open the protected page by URL | The URL becomes the login page               |

### Attachments

none
