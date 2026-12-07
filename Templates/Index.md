# Templates

The templates of Agentic Work: those for each project using the workflow, copied as explained in "Starting a project" in `Configuration.md`, and those for each computer, such as its preferences.

- `Project Agents.md`: The Agentic Work section that goes into each project's `AGENTS.md`. Its subsections are filled in during the first step with code: the worktrees subsection names the two commands that prepare and start the separate folder in `Temp/` where each Implementer runs its stage in parallel with the others, and the Verifier subsection lists which files `/do-step` protects.
- `Files/`: The `Files` folder of a new project, containing only its `Index.md`, which explains that it holds project material kept outside git, such as the Director's notes, deliverables, or heavy work outputs. It also suggests a layout for the folder and explains that some of its subfolders can be links to shared folders in a service like Dropbox, created as explained in `Configuration.md`. That `Index.md` is the only file in the folder committed to git, so it arrives with every clone.
- `Bases/`: The `Bases` folder of a new project, with the minimum documents, their structure, and their default values.
- `Outside Git.md`: The list of files needed to work on a project that git does not carry, with the reason each stays out. It is not copied when starting the project: the AI creates it at the root when it leaves the first file outside git, as stated in the global `AGENTS.md`.
- `Template .claude/`: The `.claude` folder each project starts with, including its `settings.json`: the hard rules enforced by Claude Code so its tools do not open secret, key, or password files, and do not force-push. They only restrict the AI, not the project's programs, which still read their keys. Denying `.env` or `.dev.vars` also denies their variants such as `.env.example`, and Claude does not allow adding an exception inside a deny rule, so the AI does not read sample files either. Codex does not yet have equivalent rules.
- `Template .editorconfig`: The `.editorconfig` each project starts with, so editors also write LF line endings.
- `Template .gitattributes`: The `.gitattributes` each project starts with, so text files use LF line endings, including on Windows.
- `Template .gitignore`: The `.gitignore` each project starts with.
- `Template .ignore`: The `.ignore` each project starts with, so searches in Codex, Antigravity, and Claude skip `History/` and `Files/`.
- `Preferences.json`: The template for `~/.agentic-work/Preferences.json` for someone with a single subscription (Codex, Antigravity, or Claude), with reviewers from the same program and the remaining keys (detailed in `Configuration.md`) set to their defaults.
- `Preferences Two Subscriptions.json`: The base template for someone with two or more subscriptions, with reviewers from another provider. When creating `~/.agentic-work/Preferences.json`, follow the procedure in `Configuration.md` to keep only the available subscriptions and point reviewers to another subscription the Director has. Both templates always have the same keys.

The five templates that start with "Template" carry that word at the beginning of their name so they do not take effect here inside Agentic Work, because git, editors, and search tools recognize those files by name in any folder. Under their real names:

- **`.editorconfig` and `.gitattributes`:** They would conflict with the ones Agentic Work has at its root, which are a copy of these so its own files also use LF.
- **`.gitignore`:** Git would exclude what it lists from the repository, such as the `Bases/` folder here.
- **`.ignore`:** Searches in Codex and Claude would skip what it lists.
- **The `.claude` folder:** Claude Code would apply its rules to sessions opened in this folder.

When copied into a project, they get their real names. `Project Agents.md` does not need that prefix because it is not named `AGENTS.md`.

Templates that have placeholders to fill start with a notice pointing to `Common/Fill Templates.md`, which explains when and how to fill them with the Director, and each missing piece goes inside double square brackets stating what goes there and who decides it. The notice is deleted once no double square brackets remain. Templates that grow over time, such as `Decisions.md`, do not have it.

When a project template changes, the change is also applied to the projects listed in `~/.agentic-work/Projects.md`.
