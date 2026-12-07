# Connectors

This folder holds what connects Agentic Work to a specific technology: what needs to be installed to work with it, what a project using it already includes, and what changes in the workflow for those projects. Each technology has its own file, and it is only read in projects that use it. That is why the rest of Agentic Work does not name any technology except as an example.

The AI reads the project's technology file when starting it and when creating its Verifier and worktree commands, as stated in `Configuration.md`, `../Common/Verifier.md`, and `../Common/Worktrees.md`.

Available today:

- `Web Core.md`: Web projects built from Web Core, with TypeScript and Cloudflare.
- `Static Web.md`: Static websites in plain HTML, CSS, and JavaScript, without an application server or heavy dependencies.
- `.NET Desktop.md`: Desktop applications built with .NET, such as C# apps.

Each connector comes into play when a project uses that technology, and this file lists which ones exist.
