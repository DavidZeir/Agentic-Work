---
name: setup-project
description: "Sets up a project with Agentic Work: starts a new project from templates, adds the workflow to an existing project, finishes setting up a freshly cloned project on another computer, or compares an already connected project against current templates and connectors to bring it up to date. Invoked only by the Director."
argument-hint: "[repository URL or instructions, optional]"
disable-model-invocation: true
---

> **Agentic Work Core:** If you have not loaded the core in this session yet (or you are resuming after compaction), read `../agentic-work/SKILL.md` relative to this `SKILL.md` folder first. Resolve relative paths to package resources (`../../Common/...`, `../../Programs/...`, `../../Templates/...`, `../...`, `./...`) relative to the package file that contains them (project paths like `Bases/`, `Files/`, and `Temp/` always start from the project root), and invoke every `Programs/*.mjs` by its absolute path in quotes from the project root.

# Set Up a Project

Request: $ARGUMENTS

You configure the current folder to work with the Agentic Work workflow. Before making changes, identify which of the four cases applies to this folder and confirm with the Director if there is any doubt.

## 1. Detect the Case and Check Requirements

1. Inspect the current folder: whether it is empty, whether it already has files or a git repository, whether it already has `Bases/`, and whether `AGENTS.md` already contains the `## Agentic Work` section.
2. Classify the folder into one of four cases:
   - **Case 1 (New project):** Empty folder (or freshly created to clone an empty repository).
   - **Case 2 (Existing project without the full workflow):** Has files or code, but still lacks workflow setup (no `## Agentic Work` in `AGENTS.md`, no `Bases/`, or only partial setup). Complete only what is missing, respecting what already exists.
   - **Case 3 (Workflow project freshly cloned on another computer):** Already has `Bases/` and `## Agentic Work` in `AGENTS.md`, and the Director says they just cloned it here (or `Files/` or items listed in `Outside Git.md` are missing). If the Director asked to update templates or connectors, prioritize Case 4.
   - **Case 4 (Already connected project, bring up to date):** Already uses the workflow on this computer and the Director wants to check what changed in the current templates or connector.
3. Check whether any computer requirement needed for the workflow is missing (such as `git`, `node`, the CLI commands `codex`, `agy`, or `claude` according to the Director's preferences, or whatever the project's connector requires) and report what is missing.

## 2. Choose or Identify the Connector

In Cases 1 and 2, ask the Director what kind of project this is, with these options in this order:

- **General project:** A company, business, brand, organization, or product, as well as anything that is not a software program, such as research, an event, or a book. Listed first because it is the most common project type. It uses no connector: set it up with the general steps below, with no code at the root. If it later has a website or app, that enters as a subproject via `/setup-subproject` using its technology's connector, if one exists.
- **The files in `../../Connectors/`, excluding `Index.md`:** One option for each, for a project that is purely a software program in that technology, such as a website or a desktop app.
- **Other:** A software program in a technology that does not have a connector yet.

If the Director chooses a connector, read it in full before continuing: it describes how to configure that type of project, and wherever it differs from the general steps below, the connector takes precedence.

In Cases 3 and 4, identify which connector the project uses, if any (or ask if it is not obvious), and read it in full before continuing, to check local computer requirements and connector updates.

## 3. Execute According to the Case

### Case 1: New Project

1. Before copying files, decide with the Director where the git repository will live. Explain that it is the folder that holds the project and the history of its changes. It can stay on this computer or connect to GitHub for backup and work from other computers. Offer two options:
   - **On this computer for now:** A good choice for trying the method or starting without a GitHub account or repository. Initialize the folder with `git init`.
   - **Connected to GitHub from the start:** If the Director has a private, empty GitHub repository or wants to create one, guide them through it. When they give you the address, verify that the repository is private, or ask them if you cannot verify it, and clone it directly into the current folder. If the repository is public, explain that `Bases/` goes into git with the project's decisions and ask the Director to confirm that they want to make it public before continuing.

   Wait for the Director's answer before continuing.

   **Signing in to GitHub:** The Director signs in from their own PowerShell or Terminal. If git asks for sign-in or authentication fails, stop and show them how to do it. On Windows, they can use `git credential-manager github login`, choose the browser, and authorize GitHub. Have them tell you when they are ready to continue.
2. **Git commit identity.** After creating or cloning the repository, check the configured name and email with `git config user.name` and `git config user.email`. Keep any values already set.
   - If both are set, continue without asking.
   - If a value is missing and the project uses GitHub, check the username with `git credential-manager github list`. If there are several accounts, ask which one to use. If no account is listed or the credential manager is missing, ask for their GitHub username. Look up their public `id` and `name` at `https://api.github.com/users/<username>`, using the username if the name is missing. Set only the missing values in this repository with `git config user.name "<name>"` or `git config user.email "<id>+<username>@users.noreply.github.com"`.
   - If a value is missing and the repository is local, ask what name or username to use in the project history. Set the missing values in this repository using `git config user.name "<name>"` or `git config user.email "local+<lowercase-name-without-spaces>@users.noreply.github.com"`.
3. Copy from `../../Templates/`:
   - `Bases/` and `Files/`, with those names.
   - `Project Agents.md` as `AGENTS.md`.
   - Create `CLAUDE.md` with a single line: `@AGENTS.md`.
   - `Template .gitignore`, `Template .ignore`, `Template .gitattributes`, and `Template .editorconfig` under their real names (`.gitignore`, `.ignore`, `.gitattributes`, and `.editorconfig`).
   - `Template .claude/` as `.claude/`.
4. Put the project name (the current folder's name) in the title of `Bases/Index.md`. Stage only the setup files that Git does not ignore and commit them locally with the message "Initial Agentic Work setup". Do not push them.
5. After committing the setup, ask the Director for the project's purpose and write it under "The purpose" in `Bases/Rationale.md`, following `../../Common/Fill Templates.md`. If they are not sure yet, leave it for later. Leave the purpose and all other changes made after setup unstaged.
6. If `~/.agentic-work/` exists, record this folder's name in `~/.agentic-work/Projects.md` (create it if it does not exist).

### Case 2: Existing Project Without the Full Workflow

1. **Git repository and privacy:** If the folder is not yet a git repository, follow the explanation, options, and privacy and sign-in rules in step 1 of Case 1 before configuring the local commit identity. For an existing folder, run `git init` and, if connecting to GitHub, link it with `git remote add origin <address>`. If it already has a remote, verify that it is private or ask the Director if you cannot check. For a public remote, follow the same explicit confirmation in Case 1 before adding `Bases/`.
2. **`Bases/` and `Files/`:** If either folder does not exist, copy it from `../../Templates/`. If it already exists, compare it with its template and copy only missing template files (such as `Bases/Index.md`), keeping intact any files the Director already filled out. If you created `Bases/Index.md`, put the project name in its title.
3. **`AGENTS.md` and `CLAUDE.md`:** Check each piece separately before adding it. If `AGENTS.md` does not exist, copy `../../Templates/Project Agents.md`. If it already exists and does not yet have the `## Agentic Work` section, prepend it and keep the previous content after the closing divider line (if it already has it, do not duplicate it). If `CLAUDE.md` does not exist, create it with `@AGENTS.md`. If it already exists and does not contain `@AGENTS.md`, prepend that line.
4. **`.gitignore`, `.ignore`, `.gitattributes`, `.editorconfig`, and `.claude/settings.json`:** If any does not exist, copy it from its template under its real name. If it already exists, add only the missing blocks or rules, keeping the blocks from `Template .gitignore` intact (because `Programs/Share/Copy.mjs` looks them up by exact text). If the project already had text files using CRLF, convert them to LF (and note in the final summary how many were normalized).
5. Ask for the purpose for `Bases/Rationale.md` if it is still empty and the Director wants to fill it in now. If there is a git repository, follow step 2 of Case 1.
6. If `~/.agentic-work/` exists, record the project in `~/.agentic-work/Projects.md`.

### Case 3: Freshly Cloned Project on Another Computer

1. If `~/.agentic-work/` exists, record the project in `~/.agentic-work/Projects.md` if it is not listed yet.
2. Read `Outside Git.md` if it exists at the project root, and tell the Director which files they need to copy from the other computer and which `Files/` links need to be created (as described in "Shared folders in Files" in `../../Configuration.md`).
3. If `user.name` or `user.email` is still missing for this repository on this computer, follow step 2 of Case 1.

### Case 4: Already Connected Project (Bring Up to Date)

1. Compare the project's configuration files (`AGENTS.md`, `CLAUDE.md`, `.gitignore`, `.ignore`, `.gitattributes`, `.editorconfig`, `.claude/settings.json`, and whatever its connector requires) and the structure of `Bases/` (new documents and sections in `../../Templates/Bases/`) against the current templates.
2. Show the Director a short list of differences found and what you propose to update.
3. Apply only the changes the Director approves. Never overwrite already filled sections in `AGENTS.md` or modify `Bases/` documents without explicit approval.

## 4. Close

1. If the project has `Bases`, check its references as described in "Check references" in `../../Common/Bases Management.md`.
2. Summarize in a few lines which case was detected, what was created or updated, and which requirements or manual steps remain pending (if any).
3. If in Cases 1 or 2 the Director chose **General project**, ask whether they want to create a subproject right now, such as a website or an app, since most projects end up having at least a website. Tell them they can also leave it for later when the project needs it. If they say yes, continue immediately with `../setup-subproject/SKILL.md`: their reply counts as invoking it.
4. End with a one-line reminder that the Director can use the `help` skill whenever they are unsure what to do or which skill to use.
