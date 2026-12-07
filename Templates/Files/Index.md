# Files

This folder belongs to the Director. It holds everything in the project that does not go into git: notes, unsorted ideas, references, resources, data, screenshots, and backups, deliverables such as a compiled program or a sent report, and, in areas where the work output is a heavy file such as a design or a video, the output itself. What governs each case is stated in the bases, which may cite a file from here. The Director organizes it however they like, with whatever folders and files are useful.

## Folders

It starts with a suggested layout that works in any area. Each folder is created when needed, and the Director can adapt this list to use it as a real index of what is stored here (without listing confidential names if other people can see the repository, since this file does go into git):

- **`References`:** Material consulted that does not enter the output, such as standards, manuals, supplier catalogs, competitor examples, or studies.
- **`Resources`:** Material that enters the output, such as logos, photos, templates, fonts, input data, or recordings.
- **`Work`:** One folder per piece of work, starting with the date, such as `2026-11-23 Sales Report`. Holds working files and the final output, such as a compiled program, a finished design, or a sent report.
- **`Archive`:** Material no longer in use but kept for reference, such as previous versions, assets from an old system, or closed work.

## Rules

- **Outside git:** Nothing placed here enters the repository, except this file, which exists so the folder arrives with every clone, explains what it is for, and serves as an index of its contents. That is why personal, private, and heavy files belong here. On another computer, everything else is copied by hand or linked, as explained in `Outside Git.md`.
- **Outside AI scope:** Codex, Antigravity, and Claude do not read this folder, do not search in it, and do not change or delete anything here on their own, as stated in the project's `AGENTS.md`. If the Director wants them to use something from here, they ask for it or cite it in a base.
- **Bases rule:** What counts for the project lives in `Bases/`. An idea that starts here enters the bases through `/include-idea`.

## Shared folders

A folder here can be a link to a shared folder in a service like Dropbox, OneDrive, or Google Drive. That way, several people and several computers work with the same files, with no stale copies, and each person's permissions are managed by that service. For example, `Resources` can link to a folder shared with the whole team, and `Management` to one shared only with those who should see it, with its own `Work` and `Archive` inside. If the project already has a folder in the service, each of its subfolders can be linked under its own name, and the full folder as `Loose Files`, to also reach files sitting directly inside it. Anything too heavy for the service, or that does not need to be shared or synced, goes in regular folders here that live only on each computer.

A change or deletion in a linked folder syncs to everyone sharing it, and git cannot undo it.

How to create and remove a link on each computer is explained in "Shared folders in Files" in `Configuration.md` of Agentic Work.
