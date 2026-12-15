# Test Automation Framework for UI & API tests

## Summary

### Test Automation framework that supports multi-applications for UI & API tests based on Playwright and written with TypeScript.

## Pre-requisites

- [node.js](https://nodejs.org/en) >= 20.18.0
- [pnpm](https://pnpm.io/) >= 10.9.0

## Pre-conditions

1. Execute `pnpm install`

## Environment Variables

| Variable                   | Example                     | Description                                                                                                                         |
| -------------------------- | --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| \*APP                      | `bbc`                       | required app name                                                                                                                   |
| \*ENV                      | `prod`                      | required env, default `prod`                                                                                                        |
| \*SPECS_TYPE               | `web`                       | required specs type to run. Can be: `web` or `api`                                                                                  |
| SPEC_NAMES                 | `sign-in,test-helper-usage` | requirespecs names separated by comma which will be executed locally, if no or disabled will execute all specs, disabled by default |
| WEBSCRAPER_PASSWORD        | `password`                  | password of the webscraper.io test account, needed by the `webscraper` specs                                                        |
| TEST_RETRY                 | `1`                         | retries N times if test fails, disabled by default                                                                                  |
| TEST_TIMEOUT               | `30_000`                    | custom test timeout, disabled by default                                                                                            |
| TEST_RUN_TIMEOUT           | `120_000`                   | custom test runner timeout, disabled by default                                                                                     |
| LOG_LEVEL                  | `DEBUG`                     | desired log level, disabled by default. Can be: ALL, TRACE, INFO, DEBUG                                                             |
| TESTOMAT_REPORT_GENERATION | `false`                     | desired option to generate testomat test run report or not. Can be: true or false                                                   |
| TESTOMATIO_TITLE           | `your own title`            | desired testomat test run report title to run locally.                                                                              |
| TESTOMAT_API_KEY           | `api key`                   | testomat api key to run locally. Can be taken from GH actions secrets or lastPass note                                              |

## Local test/s execution by mods:

- _**headed**_ - with opening browser (command can be shortened to `npm t`)

`pnpm test`

- _**ui**_ - with opening browser in specified app with all devtools, traces, and other playwright features

`pnpm test:ui`

- _**debug**_ - with opening browser and specified debug app to pause/resume test

`pnpm test:debug`

- _**headless**_ - without opening browser and other playwright features

`pnpm test:headless`

## CI

Manual runs from Actions:

- **Specific Test** chooses the app, type, and spec names. An empty `SPEC_NAMES` runs every spec for that app and type.
- **Smoke** runs `test-fixture-usage` for `bbc`, `todos` for `typicode`, or `login-smoke` for `webscraper`.
- **Regression** runs every `bbc` web spec, every `typicode` api spec and every `webscraper` web spec.
- **PR Healthcheck** does not run on pull requests or on `main`.

Smoke and regression schedules are commented out in the workflow files. Uncomment a `schedule` or `pull_request` block there to turn that run on inside this repository.

## Called from a product repository

Smoke and regression do not start from pushes in this repository. The product repository calls them. In the product repository settings, allow Actions to use workflows from `GetRaider/multi-automation-tests`. If this repository is private, add a secret named `CHECKOUT_TOKEN` in the product repository: a fine-grained token or GitHub App token with read access to this repository's contents. Pass Testomat the same way when that report is enabled.

Smoke runs when someone pushes a branch other than `main`. A merge to `main` is a push of `main`, so it is excluded here and covered by regression.

```yaml
name: Smoke tests

on:
  push:
    branches-ignore:
      - main

jobs:
  smoke:
    uses: GetRaider/multi-automation-tests/.github/workflows/smoke-test.yml@main
    with:
      APP: bbc
      REF: main
    secrets:
      CHECKOUT_TOKEN: ${{ secrets.CHECKOUT_TOKEN }}
      TESTOMAT_API_KEY: ${{ secrets.TESTOMAT_API_KEY }}
```

Regression runs when that push lands on `main` (a merge) or when a GitHub Release is published. Publishing a release from a tag such as `v1.2.0` is the other release path. Keep tag pushes in a separate workflow if you want them without a GitHub Release, because one `push` filter should not list both `branches` and `tags`.

```yaml
name: Regression tests

on:
  push:
    branches:
      - main
  release:
    types: [published]

jobs:
  regression:
    uses: GetRaider/multi-automation-tests/.github/workflows/regression-test.yml@main
    with:
      REF: main
    secrets:
      CHECKOUT_TOKEN: ${{ secrets.CHECKOUT_TOKEN }}
      TESTOMAT_API_KEY: ${{ secrets.TESTOMAT_API_KEY }}
```

`REF` is the git ref of this test repository, not the product branch. `APP: bbc` runs `test-fixture-usage`. `APP: typicode` runs `todos`. `APP: webscraper` runs `login-smoke`. Regression always runs every `bbc` web spec, every `typicode` api spec and every `webscraper` web spec. The `webscraper` specs need the `WEBSCRAPER_PASSWORD` secret.
