# Skills and Common Files

In the skills package, each skill lives in `skills/` (one folder per skill with its `SKILL.md`) and the shared instruction files used across skills live in `Common/`. Codex, Antigravity, and Claude Code load them directly from the installed package without manual symlinks or extra setup scripts.

The `agentic-work` skill is the core of the package (Glossary, Git Rules, Working Rules, communication rules, and guided first setup). The `use-computer` skill applies only to Codex computer use.

## Skills

Each skill lives in its own folder with its `SKILL.md` (and one file per area, such as `Software.md`, when it works by area). How the workflow skills connect is mapped in `Processes/Skills Map.html`:

- `agentic-work/`: Core of the package (Glossary, Git Rules, Working Rules, communication rules, and guided first setup).
- `include-idea/`: Adds a new idea to the project's bases, or removes something from the plan, checking for duplicates, conflicts, and logic gaps.
- `create-step/`: Turns approved ideas and pending tasks into steps in `Pending Steps.md`, with acceptance criteria.
- `do-step/`: Executes a pending step in stages, with protected acceptance tests and reviewers, until ready for the Director.
- `do-change/`: Makes a small change or fixes a bug outside planned steps, in a single session, with a short plan and a reviewer.
- `do-tweak/`: Makes a small tweak that can be verified just by looking at it, with no plan or reviewer (invoked directly or implicitly from `AGENTS.md`).
- `clean-tests/`: Organizes and cleans up the project's tests, and marks tests for previously fixed bugs.
- `setup-project/`: Sets up a project with Agentic Work: starts a new one from templates, adds the workflow to an existing one, prepares a freshly cloned one, or updates templates in a connected one.
- `setup-subproject/`: Creates or updates a subproject's dedicated folder in the bases (and at the root, if needed) and links it from the parent index.
- `audit-bases/`: Cold-audits all project bases to spot contradictions, gaps, or weak technical decisions before building, fixing only unambiguous mechanical issues in a loop.
- `audit-work-vs-bases/`: Audits the project's full output (code, design, documents, or other work) against current base specifications, fixing only unambiguous mechanical issues and reporting differences and leftovers.
- `review-and-fix/`: Reviews work done outside a step or change (code, bases, documents, skills, or other files) with the Principal Reviewer and fixes blocking issues round by round (with optional parameter `fix: no` for review-only).
- `explore-brand/`: Explores brand options in rounds with multiple agents, starting with a quick sketch round before full options, until the Director chooses one and adds it to the bases.
- `explore-web-design/`: Explores how the project's website looks in rounds, starting with the home page, from refining the brand to reinventing it.
- `explore-logo/`: Explores the project's SVG logo in rounds from its brand in `Design.md`, with a sketch round before drawing, a test sheet, and visual self-inspection.
- `use-css/`: Rules of the USE architecture for writing or editing HTML and CSS.
- `use-computer/`: Instructions for Codex computer use (linked only in Codex).

## Common instruction files

All other files in this folder, aside from this `Index.md`, are shared instructions used by skills: each skill references them in the step where they are needed. They are not skills, so they are not linked as such.

- `Reviewers.md`: The shared protocol reviewers receive in any area: general roles and how to report and classify each finding.
- `Review Software.md`: Software-specific review criteria (what to look for and the `Test Reviewer` role). Complements `Reviewers.md` and is sent alongside it in every software review.
- `Call Reviewers.md`: How to call reviewers from the terminal, with each program's command, what goes in the prompt, and what to do if they run out of quota. Their program, model, and reasoning come from the Director's preferences.
- `Antigravity Reviewer.json`: Read-only configuration passed to `agy --settings` when calling Antigravity as a reviewer, denying file writes, terminal commands, and MCP tools.
- `Verifier.md`: How a project's Verifier is created. Followed by the first code step.
- `Worktrees.md`: How a project's two worktree commands, `npm run setup` and `npm run start`, are created. Followed by the first code step and by a change that adds them to a project that already has code. In addition, `do-step` follows its "Worktrees in a project with subprojects" section in every step of a project with subprojects, so each worktree only checks out the subprojects it touches.
- `Implement Software.md`: Common coding rules followed by `do-step` Implementers and the `do-change` session (design, linter, focused tests, screenshot inspection, `npm run start`, logs, and closing processes).
- `Ideas Management.md`: How project ideas are saved and moved. Consulted by `include-idea` when recording what the Director decides, by `create-step` when moving an idea into a step, and by `do-change` and `do-tweak` when implementing an approved idea directly.
- `Decisions Management.md`: How a decision is numbered (including in subprojects), how an unpushed decision is corrected, and how an already-pushed decision is changed. Followed by `Ideas Management.md` and `setup-subproject` when recording a decision, and by any session editing `Decisions.md`.
- `Tasks Management.md`: How a task is saved in `Pending Tasks.md` and what happens when it is completed, such as moving it to `Completed Tasks.md`. Followed by `include-idea` when saving a task, and by any session that completes one.
- `Contacts Management.md`: How `Contacts.md` (the bases document with project members and external contacts) is filled in, what data belongs there, and how the AI knows the name of who confirms something. Followed by `Steps Management.md` and `Tasks Management.md`, and by any session that saves a contact.
- `Steps Management.md`: How a step's open items are resolved, how its criteria are checked off (including those confirmed by a person), and how it is closed. Followed by `do-step` when starting and closing a step, and by any session marking a criterion done.
- `Bases Management.md`: How the bases are updated when a change warrants it (criteria, conflicts, and Verifier values), and how skills check that the bases are properly cited using `Programs/Bases/Check.mjs`.
- `Write Summary.md`: How `do-step` and `do-change` write a step or change summary, with its sections, and its row in `History/Metrics.csv`.
- `Design Rounds.md`: How `explore-brand`, `explore-logo`, and `explore-web-design` work: in rounds, with one agent per option, reference sources, and the comparison page.
- `Fill Templates.md`: When and how to fill in with the Director what is still template text (inside double brackets) in a project's bases. Followed by `do-step`, `do-change`, and `explore-web-design` before working on the interface, and referenced by each template's notice and `Bases Management.md`.
- `Check Preferences.md`: How a skill checks the Director's preferences before starting, and what to do if they are invalid or if the session does not match.

## When to use helper agents

When building this workflow or any other AI workflow, a single agent should do the work unless there is a clear reason to split it. A separate agent usually spends more tokens and loses context at each handoff: it only knows what it is told, and what it discovers comes back summarized to the main agent.

- **Yes:**
  - **An independent perspective:** Reviewing another agent's work without its context or arguments, as reviewers do.
  - **Truly independent parts when speed matters:** They do not touch the same files or depend on each other's decisions, and each takes long enough that running them in parallel saves significant time. For example, researching several distinct sources at once.
  - **Large material where only the conclusion matters:** Scanning it in another agent that returns only the conclusion, so the main agent does not reread that material on every turn.
  - **A part that should run with fewer tools:** Reading external content such as emails or websites without being able to write or send anything, passing only the structured data needed back to the main agent without raw free text.
- **No:**
  - **For interdependent parts:** Each agent would make decisions without seeing the others', and they would collide later.
  - **For small tasks:** The handoff costs more than doing them directly.
- **Maybe:**
  - **For focus:** A clean context helps on a long, isolated task, but only if it does not depend on what was already discussed.

## Where to find third-party skills

For a specific task (such as marketing, sales, or finance), a skill from these catalogs may help, as-is or adapted. Copy it as your own skill in your project or in a copy of the package, along with the license file from its repository. Check Anthropic's catalog first, since it is official.

- **[knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins), by Anthropic:** One plugin per area for Claude Cowork, covering sales, finance, legal, marketing, design, HR, support, data, and product. Its Apache 2.0 license also requires noting what was changed in each file.
- **[alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills):** A large catalog covering engineering, marketing, product, compliance, finance, operations, research, and executive advisory. MIT license.
- **[borghei/Claude-Skills](https://github.com/borghei/Claude-Skills):** Another large catalog covering similar areas, also including agents and Python tools (among them some for LinkedIn). Licensed under MIT with Commons Clause, which forbids selling the skills or charging for a service that depends on them.
- **[phuryn/product-engineering](https://github.com/phuryn/product-engineering), by The Product Compass:** 43 skills in six packages for taking a product with coding agents from idea to first customers, aimed at someone reviewing the product rather than the code. Includes skills for deciding what to build (segments, competitors, value proposition), reviewing and launching an AI-built app with security and performance audits, working with multiple agents, setting up a SaaS with Next.js, Supabase, Clerk, and Netlify, and making copy not sound AI-written. Its companion, [phuryn/pm-skills](https://github.com/phuryn/pm-skills), includes over 100 product management skills. Both are MIT licensed.
- **[slavingia/skills](https://github.com/slavingia/skills):** Skills for starting a business, such as validating an idea, getting first customers, and setting pricing, drawn from Sahil Lavingia's book *The Minimalist Entrepreneur*. No license, so it cannot be copied: take ideas only.
- **[cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill), by Cloudflare:** A deep six-phase security audit skill with parallel subagents, a coverage ledger, adversarial validation (another agent tries to refute each finding), and zero-dependency Node validators. Covers web, cloud, data isolation, desktop apps, and AI/LLM, intended to run on demand before shipping to production or periodically on projects with users or sensitive data (not on every step). MIT licensed and installed with `npx skills add https://github.com/cloudflare/security-audit-skill --skill security-audit`.
