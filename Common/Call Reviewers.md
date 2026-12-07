# Call Reviewers

This is how a reviewer is called from an Agentic Work skill. The skill specifies which reviewer to call, when, what they need to review, and which folder stores their responses.

## Which reviewer to call

The Director's preferences (`~/.agentic-work/Preferences.json`) specify this under the session program's section: the Principal Reviewer under `PrincipalReviewer`, and the Stage Reviewer under `StageReviewer`. Each specifies its program, usually from the other provider, or the same one if the Director has a single subscription.

## The commands

Call the reviewer from the terminal in read-only mode, substituting `<model>` with the exact model name that `Check.mjs` prints next to the family requested in the preferences, `<reasoning>` with its reasoning level, and (in Codex) `<response file>` with the file where its response is saved as described in "Findings and fixes":

- **Codex:**

  ```
  codex exec -m <model> -c 'model_reasoning_effort="<reasoning>"' -s read-only --color never -o "<response file>"
  ```

- **Antigravity:**

  ```
  agy --model <model> --effort <reasoning> --disable-slash-commands --settings "<absolute path to ./Antigravity Reviewer.json>" --input-format stream-json --output-format stream-json
  ```

- **Claude:**

  ```
  claude -p --model <model> --effort <reasoning> --tools "Read,Grep,Glob" --disallowedTools "mcp__*"
  ```

If the command is not installed, ask the Director to install it from a regular terminal or PowerShell, following the missing-tools rule in `AGENTS.md`: in Codex with `npm install -g @openai/codex@latest`, in Antigravity with `irm https://antigravity.google/cli/install.ps1 | iex` on Windows or `curl -fsSL https://antigravity.google/cli/install.sh | bash` on macOS and Linux (followed by opening a new terminal and running `agy` to sign in), and in Claude with `npm install -g @anthropic-ai/claude-code@latest`.

If the call fails because the command cannot find or does not accept the model, do not swap it for another model or an older version. The CLI is most likely outdated and does not yet know the newer models (or, in Antigravity, the model does not support that reasoning level, such as `carbon` with `xhigh`): stop and ask the Director to update it from a regular terminal (PowerShell on Windows, using the same install command for Codex and Claude, and `agy update` for Antigravity) or adjust the preferences.

## The prompt

Resolve `./Antigravity Reviewer.json` to its absolute path relative to this file before calling `agy`, keeping the reviewed project's folder as the working directory. In the skills package, also include in the prompt the rule against opening, reading, or searching secret files (from Working Rules), the coding rules, and the Glossary definitions from `../skills/agentic-work/SKILL.md` that `Review Software.md` assumes, so the reviewer works and respects secrets even if the plugin is not installed in its program.

Each prompt includes the reviewer's role (such as "Plan Reviewer" or "Stage Reviewer"), the text of `./Reviewers.md`, the area review file (in software, `./Review Software.md`), and what needs to be reviewed. Changes go inside the prompt, extracted with `git diff`, because neither `claude -p` nor the Antigravity reviewer can run commands. Pass the prompt via standard input, because with the diff inside it can exceed Windows command-line length limits.

In Antigravity, standard input is UTF-8 without BOM as a single JSON line (`{"event":"user","message":{"content":"<prompt>"}}`), without creating temporary files, closing stdin after sending it so `agy` exits upon emitting the `result` event. When reading output (`stream-json`), verify the process exit code and that the `result` event has `status: "SUCCESS"`, and save only `result.response` as the Markdown report (preserving diagnostics if it fails). Do not set short timeouts on `--print-timeout` (its default `0` waits until completion).

Call the reviewer from the folder containing the code being reviewed. On the first prompt, do not tell the reviewer that something was already approved or pass arguments in its favor: decisions and arguments go only in subsequent rounds, in response to a finding.

## If it runs out of quota

If a call fails, inspect its output and log to confirm whether it was due to the subscription quota. If it was a quota limit, the message says when it resets, such as "try again at 7:10 AM" in Codex or "resets 1:10am" in Claude. If 12 hours or less remain, wait until that time and call it again. If more than 12 hours remain, stop and notify the Director.

## Findings and fixes

Each response is saved with the role and round in the filename, such as `Plan Reviewer 1.md` or `Stage Reviewer 2.md`, in the folder specified by the skill.

Do not accept a blocking finding blindly: the reviewer's severity label is only their judgment, not a verdict. Before changing anything, classify each blocking finding by checking the code, the plan, and the bases according to what concrete problem it causes in real use and how likely it is to happen:

- **Real failure in normal use, or rare but severe case** (such as losing user work, leaking data or secrets, or performing an irreversible action without permission): If rounds remain, fix it and call the reviewer again.
- **Misreading, misunderstanding, rare case with no severe impact, or complexity that is not worth it:** Do not brush it aside on your own: push back firmly with concrete evidence in the next round. The fact that the reviewer reproduced the case in an artificial test with chained rare conditions does not make it likely or blocking: if it almost never happens in normal use and has no severe impact, dispute it from the first round instead of patching just to close quickly. If the reviewer agrees, they withdraw it. If they insist without bringing new evidence that convinces you, do not give in or open another round over that point alone.

**Closing the cycle:** When no blocking findings remain to fix or dispute, or when the round cap is reached, close the cycle with that reviewer without making further fixes and respect the corresponding stop if the skill has one enabled at that point. Any remaining blocking finding, except what the skill instructs to discard, goes into the summary's unresolved findings: if there was disagreement, include both sides' arguments; if there was no disagreement (it was a real bug that ran out of rounds), list it as pending as-is.

Apply reviewer suggestions that fix something that came out wrong with the change, even on the last round when hitting the cap. Fixes for suggestions must not be speculative robustness; they must be targeted, a few lines, low risk, and aligned with the plan, the bases, and the step or change itself. Verify the fixes as instructed by the skill, without calling the reviewer again if there were no blocking findings.
