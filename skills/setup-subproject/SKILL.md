---
name: setup-subproject
description: "Sets up a subproject inside an Agentic Work project: creates its own folder in Bases (with its index, rationale, and decisions) and at the root if needed, organizes existing material on the topic from the bases, or updates an already configured subproject. Use when the Director wants to give a topic or workstream its own folder, or review an existing subproject's setup. Invoked only by the Director."
argument-hint: "[the subproject and its path, optional]"
disable-model-invocation: true
---

> **Agentic Work Core:** If you have not loaded the core in this session yet (or you are resuming after compaction), read `../agentic-work/SKILL.md` relative to this `SKILL.md` folder first. Resolve relative paths to package resources (`../../Common/...`, `../../Programs/...`, `../../Templates/...`, `../...`, `./...`) relative to the package file that contains them (project paths like `Bases/`, `Files/`, and `Temp/` always start from the project root), and invoke every `Programs/*.mjs` by its absolute path in quotes from the project root.

# Set Up a Subproject

Request: $ARGUMENTS

If nothing was provided, ask which part of the project should get its own folder or which subproject to review.

You set up a subproject inside `Bases` (and at the root, if needed) following the Agentic Work structure. Before making changes, identify which of the three cases applies to this subproject and confirm with the Director if there is any doubt.

## 1. Detect the Case and Read the Bases

1. Read `Index.md` in `Bases` and search all base documents for existing material on the topic, to know whether the subproject already exists or what material should be organized into its folder. Also check which letters existing subprojects already use, both in their `Index.md` files and in creation decisions in `Decisions.md`, so a new subproject gets the next letter without duplicating any.
2. Classify the request into one of three cases:
   - **Case 1 (New subproject from scratch):** Does not yet have a folder or scattered documents in the bases.
   - **Case 2 (Existing topic in the bases becoming a subproject):** There are loose documents or notes on the topic in other `Bases` documents (or a subfolder that does not yet have subproject structure) that need to be organized into its own folder.
   - **Case 3 (Already configured or partially configured subproject, bring up to date):** Already exists as a subproject (has its folder in `Bases`, its letter, or its entry in the parent index or `Decisions.md`), even if it is missing a base document, notice, link, or configuration. Complete only what is missing, keeping its letter, its decisions, and existing content without re-recording its creation.

## 2. Structure and Letter

There can be as many levels of folders inside `Bases` as the Director wants, and intermediate grouping folders have no special rules: each folder holds the documents it needs, even if they share a name with a parent document. If anything conflicts with the parent bases, that is a bases inconsistency and must be resolved with the Director.

Each subproject gets a letter in the order it is created: A for the first, B for the second, and so on. That letter is used to number its decisions, as described in `../../Common/Decisions Management.md`, and its steps, if it has them, such as A1, so they never collide with the project's steps or another subproject's steps.

## 3. Execute According to the Case

### Cases 1 and 2: Create the Folder, Organize Existing Material, and Connect

1. **Ask for what is missing (one thing at a time):**
   - **Technology for code subprojects:** If the Director has not chosen one yet, show the relevant options from `../../Connectors/Index.md`. If the technology has a connector, read it before choosing the path.
   - **The path:** Inside `Bases`, such as `BrandY/ProductZ`. Keep the path of an existing subproject. For a new one, use the path the Director specified or the one the connector suggests. Ask only if neither provides a path.
   - **The rationale:** The sections of its `Rationale.md`, listed in the next item.
   - **A folder at the root:** Whether the subproject needs one for its work, such as HTML designs or code. If it has no code, leave it out of the "Subprojects" section of the project's `AGENTS.md` and leave that section intact.
2. **Create `Bases/[path]/` with three documents:**
   - **`Index.md`:** Its index. States what the subproject is and its letter (used to number its decisions and steps), links to the Glossary, and has its "By topic" table, like the project's `Index.md`.
   - **`Rationale.md`:** With these sections:
     - **"The purpose":** Why the subproject is being created.
     - **"Why it has its own folder":** What makes its documents belong in their own folder rather than mixed with the rest of the project.
     - **"How it connects":** What it takes from the rest of the project and what it contributes back.
     - **"The scope":** What it includes and what it leaves out.
     - **"Stakeholders":** Who participates and who is responsible for it.
     - **"When it ends":** If it has a finish line, such as renovating a warehouse, what must happen to consider it complete. If it continues as long as the project exists, such as a product line, omit this section.
   - **`Decisions.md`:** States that its decisions are numbered with D and its letter.

   Other documents, such as `Pending Tasks.md` with `Completed Tasks.md`, the idea lists, or `Pending Steps.md` with `Completed Steps.md`, are created in the subproject's folder the first time they are needed, from the templates in `../../Templates/Bases/`. `Design.md` and `Glossary.md` are rarely needed, because the whole project usually shares its brand and definitions.

   Every document in the folder that shares a name with a parent document, such as `Index.md`, `Decisions.md`, or `Pending Tasks.md`, starts right after its title with this notice linking to the nearest parent document of the same name. That way, a session opening only the subproject's file knows it also needs to read the parent file:

   ```
   > **Read together with** [the parent document](path to parent) in the project bases: only what is specific to [the subproject] goes here.
   ```

   This also applies to documents created later, the first time they are needed.

   If the subproject needs a folder at the root, create it with the same path as its folder in `Bases`, such as `BrandY/ProductZ/`.

   For a code subproject, follow the connector's setup instructions first, if it has one. Then follow the "Subprojects" section of the project's `AGENTS.md`. If the connector already created an `AGENTS.md` in the subproject, keep its instructions when completing it. In the first step with code, complete any missing parts of the Verifier as described in `../../Common/Verifier.md`.
3. **Organize existing material (Case 2 only):** If the bases already had material about the subproject, scattered across other documents or in a subfolder without subproject structure, distribute it into the subproject's documents without losing anything, and remove it from where it was:
   - **What currently holds:** Into an owner document of the subproject, written in present tense.
   - **Decisions:** Any that already have a number in a `Decisions.md` stay there with their number, because they are history and other documents may cite them. Only update where they point if their owner document moves into the subproject's folder. If a parent document shares the same name, such as `Rationale.md`, the arrow uses a relative link with the section, such as `→ [Rationale](BrandY/ProductZ/Rationale.md#the-purpose)`, because the name alone would point to the parent one. Decisions that were loose in other documents without a number move to the subproject's `Decisions.md` with its lettered numbers, each pointing to the section of its owner document.
   - **Open options:** Into its `Proposed Ideas.md`.
   - **Pending items:** Into its `Pending Tasks.md`.
4. **Connect to the parent bases:**
   - **The index:** Add the subproject to the "By topic" table of the parent index, with a link to its `Index.md`. The parent index is the `Index.md` of the folder containing the subproject. If that folder does not have one (such as `Bases/BrandY/` when it only groups subprojects), use the next parent folder up that has one, such as `Bases/`.
   - **The decision:** The parent `Decisions.md` records that the subproject was created, with its path and letter.

### Case 3: Already Configured or Partial Subproject (Bring Up to Date)

1. Check the subproject's folder in `Bases/[path]/` and, if it has code, its folder at the root:
   - That `Index.md` (with its letter and "By topic" table), `Rationale.md`, and `Decisions.md` exist, preserving the assigned letter and existing content.
   - That every document sharing a name with a parent document has the "Read together with" notice linking to the nearest parent file.
   - That it is linked in the parent `Index.md` and recorded in the parent `Decisions.md` (without duplicating the decision if it already exists).
   - If it is a code subproject, that it is listed under "Subprojects" in the root `AGENTS.md` and its folder has its own `AGENTS.md` with the opening subproject line.
2. Show the Director a short list of what is missing or should be updated.
3. Apply only the changes the Director approves. Never overwrite existing content in the bases without explicit approval.

## 4. Close

1. Check the bases' references as described in "Check references" in `../../Common/Bases Management.md`.
2. Summarize in a few lines which case was detected, what was created, organized, or updated, and in which files.
