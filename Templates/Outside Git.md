# Outside Git

> **Note for AI:** This template is unfilled. Everything inside double square brackets is filled in as explained in the common file "Fill Templates" of Agentic Work. When none remain, delete this notice.

The files in this list are needed to work on [[The project name. Filled in by the AI when creating this file.]], but git does not carry them. On a new computer, after cloning, they must be copied into place by hand, or linked if they are shared folders in `Files/`.

They stay outside git for one of three reasons:

- **Secrets:** They never enter the repository, so they never end up in its history or on every computer or service that clones it.
- **Personal files:** Such as personal linter rules, which are not imposed on other users of the project, and the `Files/` folder containing the Director's notes and documents.
- **Heavy files:** Such as a model or a tool. Every version committed to git stays in the history forever, even if deleted later. The repository grows with each one, and cloning, every pull, and the GitHub backup become slower and heavier.

Whenever another file needed for work is kept outside git, add it here.

| File | What it is | Where to copy it from | If missing |
| --- | --- | --- | --- |
| [[One row per file, filled in by the AI when keeping it outside git: its path from the project root.]] | [[What it is, in one sentence.]] | [[Where to copy it from, such as another computer or a download.]] | [[What happens if it is missing, such as the error shown and when it appears.]] |
| [[One row per folder in `Files/` that is a link to a shared folder, if any: its path, such as `Files/Management`.]] | [[What it stores, in one sentence.]] | [[Not copied: linked following "Shared folders in Files" in `Configuration.md` of Agentic Work. Note the service and folder name (for example "Management on Dropbox"), never the local path, which varies by computer.]] | [[What happens if it is missing, such as the AI not finding what a base cites from there.]] |
