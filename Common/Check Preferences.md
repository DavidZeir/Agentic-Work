# Check Preferences

This is how an Agentic Work skill checks the Director's preferences, `~/.agentic-work/Preferences.json`, before starting. The keys are explained in `../Configuration.md`.

Run this program with your model and reasoning (resolving `../Programs/Preferences/Check.mjs` to its absolute path relative to this file, without changing directories):

```
node "<absolute path to ../Programs/Preferences/Check.mjs>" --model <your model> --reasoning <your reasoning>
```

Use your model's full name, such as `claude-opus-5-5`. Get your model and reasoning from the session data provided by your program, using the same names as the window selector: in the Claude desktop app, use the `get_session` tool with the `self` session, which reports `model` and `effort`. If your program exposes the model but not the reasoning, run `Check.mjs` with only `--model <your model>`. If it exposes neither (as in Antigravity), run `Check.mjs` with only `--program <your program>` (for example, `--program Antigravity`) to validate the preferences and check that your program has a section. Never ask the Director which model or reasoning is currently active.

- **If it exits with code 1:** The preferences are invalid. Stop and show the Director what the program outputs, with a link to `Preferences.json`.
- **If it exits with code 2:** Your session does not match what the preferences require. Stop and give two options: change the model or reasoning in the program window, or update the preferences, with a link to `Preferences.json`.
- **If it passes:** It prints what the preferences require, and you follow it throughout the skill.
  - **Reviewer and agent models:** Each family is printed with the exact name of its current version, according to `../Programs/Preferences/Models.json`. That exact name is used to call reviewers from the terminal and to launch Codex agents. Claude agents receive the family name (such as `sonnet`), because they do not accept the exact version name. In Antigravity, subagents only accept categories (`inherit`, `flash_lite`, `flash`, or `pro`, with no separate reasoning selector): use `inherit` only when the Implementer requests the same model and reasoning as the Leader (the recommended setup in Antigravity). If it requests a different model or reasoning that the tool cannot set on the subagent, stop before launching it and ask the Director whether to match the Implementer to the Leader in `Preferences.json` or accept one of those categories.
  - **Stops and limits:** When a stop is enabled, wait for the Director; when disabled, continue on your own. Also respect the other limits shown by the preferences: the maximum rounds for each reviewer, whether twin tests are enabled, the minimum size to open a dedicated stage, and whether to suggest design MCPs.
  - **Notice to the Director:** Before launching agents or calling a reviewer, tell the Director which model and reasoning each one will use, with a link to `Preferences.json`, inside what you already show them before starting (such as a step's plan or a design exploration brief). In Antigravity, when the Implementer uses `inherit` and the program did not expose the session's active model or reasoning, clarify that this value was requested in the preferences and that the effective one is inherited from the session. This is not a separate message or a stop.
