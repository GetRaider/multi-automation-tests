# Test Management System

Where AI manual run results go besides `docs/ai-manual-test-runs/`.

Enabled: no
TMS: Testomat.io
Project ID:

## Rules for agents

1. Use the TMS only when `Enabled: yes` and it is reachable: an MCP server for it first, otherwise its documented API or CLI with a key from the environment. If neither works, keep the local report and say what is missing.
2. Before writing, show what will be created and get the user's yes, unless the request already asked to send the results.
3. One TMS test per case, titled `[<CASE-ID>] <title>`, state `manual`, inside a suite named `<app> / <feature>`. Search for the case ID first and create only what is missing.
4. One TMS run per report, kind `manual`, titled like the report. Add a result per case: `passed`, `failed`, or `skipped` for both skipped and blocked, with the reason in the message.
5. Finish the run, then put its link into the report.
6. Never send passwords, tokens or personal data. Never delete or overwrite anything in the TMS without being asked.

## Testomat.io setup

Official MCP server: [testomatio/mcp](https://github.com/testomatio/mcp). Export a project token and the project ID in the shell that starts your agent (the server does not read `.env`):

```bash
export TESTOMATIO_PROJECT_TOKEN=<token>
```

```bash
export TESTOMATIO_PROJECT_ID=<project id>
```

Add the server next to the others in `.mcp.json`, then set `Enabled: yes` above. Do not put the token into the file.

```json
"testomatio": {
  "command": "npx",
  "args": ["-y", "@testomatio/mcp@latest"]
}
```

Tools used: `suites` and `tests` (create, list), `runs` (create with `kind: manual`, update with `status_event: finish_manual`), `testruns` (create with `run_id`, `test_id`, `status`, `message`).
