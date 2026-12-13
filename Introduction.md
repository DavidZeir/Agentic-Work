# Agentic Work

The future of work is a method that anyone can install, run, and improve.

In Agentic Work, you are the **Director** of your agents when you set the goal, decide what to delegate to them, and review the result.

Today, for every task there is a new company promising to handle it with AI: one for customer support, another for accounting, another for advertising, another for sales, another for code. Each comes with its own subscription, servers, limits, and way of doing things. In the end, a business pays for a dozen subscriptions that do not talk to each other, scatters its data across a dozen places, and lets a dozen companies decide how to run work that does not belong to them.

And there is something more expensive than the fee: the know-how of each business, what makes it distinct, ends up trapped inside someone else's product. If that company raises prices, changes the product, or shuts down, that know-how goes with it. The same thing happened with ERPs and CRMs: businesses ended up adapting their work to the software, and leaving was so expensive that nobody left.

With AI, you no longer need to lock yourself into anyone. What matters is knowing how the work gets done, and that can be written down: bases, processes, and programs, in files you own. Agentic Work is that method. The included setup comes ready for Codex/ChatGPT, Antigravity/Gemini, and Claude, which already work with a subscription of around $20 a month, and the method can be adapted to other tools that emerge and to whichever AI fits best: another subscription, an API, a free model, or one running on your own computer. If a better tool comes out tomorrow, you switch tools, and the method, the bases, and everything you have learned remain yours.

Inside this method, AI stops being a chat window where you ask a question and copy the answer, and actually gets to work. Each person directing agents is a Director: they can run a project or an entire business with its different areas together, while they direct and decide and the agents propose and execute, from idea to delivery.

## How it works

Agentic Work is not a loose collection of skills or prompts, but a complete method with objective checks and Director control:

- **Bases:** Each project's documents stating what the project already is, what will be done, and why. Together with the work, the bases are the project's source of truth. Nothing goes into the bases without the Director's approval.
- **A step-by-step plan:** Each step has its own criteria to be considered done.
- **Agents that do the work:** They plan, execute, and fix each step.
- **Your own programs:** They handle without AI what does not require judgment, deterministically and without spending AI: checking that the work meets requirements, such as passing code tests, running calculations, sorting data, or processing files. Agents run them when needed, and AI stays focused on what truly calls for judgment.
- **Another agent that reviews the work:** With two subscriptions, an AI from a different company can review it with fresh eyes; with a single subscription, another agent in the same program does it.
- **Director approval before anything ships:** Nothing is published, sent, or pushed without the Director.

To install Agentic Work and start a project, see `Configuration.md`. It installs as a **skill package** (plugin) directly from GitHub in Codex/ChatGPT, Antigravity/Gemini, or Claude, on Windows, macOS, and Linux: it does not modify your global rules and updates or uninstalls as a single unit. *(If you run your entire computer with the method, `Configuration.md` also includes an optional integrated mode.)*

## Agents do the work, and the Director decides how the way of working evolves

There are two very different operations:

- **Executing knowledge:** Applying the instructions, processes, and decisions that are already established.
- **Modifying knowledge:** Deciding which new ideas, principles, or learnings deserve to become part of those instructions. From stumbles encountered while finishing work, agents propose improvements, and the Director decides which ones to adopt.

The second is much more delicate. A poorly done task is redone until it meets the bases. By contrast, a poorly included idea in the bases damages every task that comes after it. And not everything that worked in one task applies to all others: it may have been an exception or a coincidence.

That is why there are two kinds of autonomy:

| What agents do | What the Director decides |
| --- | --- |
| Do the work | Change how it is done |
| Apply the bases | Include new ideas in the bases |
| Follow the processes | Change the processes |

The Director does not need to intervene in every action to remain at the center of the system. They decide at which points agents pause to wait for them, such as approving the plan, after each part of the work, or only at the end, depending on their trust level and what each job calls for, and they can change that anytime in a preferences file. That frees up more time for what only they bring: direction, ideas, creativity, and intuition for what their market needs.

## One shared backbone for any kind of work

Agents do not need to invent how every type of work is done. They need clear instructions on how that work is done. The backbone stays the same, and what changes in each area are the processes, tools, quality criteria, and work cycles. For example, between software and graphic design:

| | Software | Graphic design |
| --- | --- | --- |
| Plan | Requirements and architecture | Brief and exploration |
| Execute | Code and tests | Sketches and proposals |
| Verify | Tests and linter | Consistency, legibility, and fidelity to the brief |
| Review | Code review | Design critique |
| Deliver | Code and documentation | Files and specifications |

What is shared lives in general instructions used across all areas, and what is specific to each area lives in its skills, the instructions the AI follows in each process. Improving a shared skill, such as the one that includes ideas in the bases, benefits every area at once. And changing how a software step is carried out does not touch graphic design, which has its own similar but separate instructions. Sharing the rules does not force working the same way: two areas can store their knowledge in the same format and carry out their work in completely different ways.

## Generalizing what already works in common

Agentic Work generalizes what already works in common, not what it imagines ought to work in common. Many systems end up overcomplicated by anticipating twenty scenarios that do not exist yet.

That is why it started in software, where it is already proven on real projects. What has been learned in those projects provides a starting point for exploring how to apply the method in law, accounting, or architecture.

## How it is structured inside

Agentic Work is organized into three pieces:

- **Documents:** `.md` files with the rules, process explanations, and each project's bases. Every idea enters the bases with the Director's approval (`Processes/Include Idea.md`), `Pending Steps.md` indicates what is next, and `Completed Steps.md` preserves finished steps along with their acceptance criteria.
- **Skills:** Programs written in plain English that the AI executes, such as `/include-idea`. They live in `skills/`.
- **Programs:** Code that handles without AI what does not require judgment, such as the Verifier, which checks each project's work. Those shared across all projects live in `Programs/`. In any area, custom scripts, libraries, or MCP servers that do the job of a small program work just as well, and a process can start as a program, for example in TypeScript or JavaScript, that provides the skeleton and calls AI only for the parts that require judgment.

Everything done once, per computer or when starting a project, is in `Configuration.md`.

### Software

In software, after the bases, execution has three processes, from largest to smallest, each explained in `Processes/`:

- `Do Step.md`: A pending step that agents implement with tests and reviews, up to the Director's approval.
- `Do Change.md`: A change, which is a smaller step for work outside the planned steps.
- `Do Tweak.md`: A tweak, for small edits that can be verified just by looking at them.

Each project's Verifier checks the code, and technology-specific details live in `Connectors/`.

### Other areas

Agentic Work handles the direction of each area, meaning deciding and changing how work is done: rules, pricing, templates, and processes. Day-to-day operations, such as each quote or each customer reply, are handled by their own program, such as the ERP, with its own owner. Agentic Work can build or modify that program, just like any other project. It is the same as in software, where it builds and modifies the application, and the application serves its users.

Outside software it is not yet battle-tested, but its structure works the same for any work that can be delegated to agents. In each area, the hard piece is automated checks: finding what a program can verify, such as checking that the numbers reconcile. Some areas where it could apply:

- **Marketing:** The plan and brand voice as the source of truth, copy reviewed by another AI, automated checks for spelling, links, and length, and Director approval before publishing.
- **Customer support:** The knowledge base as the source of truth, with rules like what cannot be promised, and every change approved by the Director before going into the program that serves customers.
- **Sales:** Commercial policy, pricing, and proposal templates as the source of truth, and every change approved by the Director before going into operational programs such as the ERP or customer support chatbot.
- **Content and manuals:** Guides and articles derived from the bases and reviewed against them.
- **Finance:** The budget and metric definitions as the source of truth, and automatic reconciliations in the reports the Director uses to decide, acting as a Verifier for the numbers.
- **Legal and compliance:** The rules and policy manual as the source of truth, and contract templates reviewed against it, with Director approval at the end.
- **Management:** Reports and tracking of pending items, with decisions recorded as in `Decisions.md`.

## Where everything goes

Each process has its explanation in `Processes/`: the big picture, what the Director does, and the reasons, criteria, and risks behind decisions. Roles and terms live in the core Glossary (`agentic-work`) so all AIs always have them in view. Explanations do not state how code is written or anything specific to one project. They are for the Director: no AI loads them on its own.

Each explanation carries the name of its main skill and sits next to its diagram with the same name, such as `/do-step`, `Do Step.md`, and `Do Step.html`. Each file has a clear role:

- **The skill:** Owns the operational instructions the AI follows to run the process (steps, commands, folders, parameters, loops, caps, stops, and cases where it halts). Because it is written in plain English, it is also where the Director checks operational details when needed.
- **The explanation:** Owns the big picture and the reasons, criteria, and risks of the process. It does not repeat the procedure from the skill or from the shared instruction files in `Common/`: it explains briefly how the pieces fit together and why the process works that way, linking to the skill for operational detail.
- **The diagram:** Represents the full process for the Director, drawn from the skill (sequence, actors, loops, caps, and stops) and the explanation (context and what the Director does outside the skill). If there is any operational difference, the skill wins. For everything else, the explanation wins. AIs do not read it except to redraw it.

Each place is read by someone different:

- **The core (`agentic-work`):** Loaded by sessions working with the method.
- **`Common/Reviewers.md` and the area's review file (such as `Common/Review Software.md`):** Given to each reviewer during its review.
- **Each skill:** Read only by the AI using it, at that moment.
- **The shared files in `Common/`:** Read only by the AI that reaches them from a skill, at the step where it needs them.
- **The explanations, their diagrams, `Configuration.md`, and `Introduction.md`:** For the Director to read; no AI loads them on its own.

## Where it is heading

Agentic Work is designed to grow on the same foundation (know-how written in files you own, deterministic checks without AI, and independent review), gradually addressing its current limits:

- **More areas beyond software (in progress):** The full workflow is mature in software and already includes skills for brand, logo, and web design exploration in rounds. The next step is bringing the same pattern of bases, deterministic verifier, and independent reviewer to analytics with certified metrics, graphic assets, and operational business programs.
- **Team collaboration and real-time work (without letting go of git):** From folder-level permissions and GitHub pull requests for small teams, to a lightweight, open, self-hostable live coordination service (starting on Cloudflare with Durable Objects and later opening deployment options on other infrastructure) for companies with non-technical areas, with git tracking the history of changes to the bases and the work.
- **Continuous evidence-based pruning:** Periodically auditing `Metrics.csv` and saved reviews to simplify or disable review gates that stop paying off as models improve, avoiding getting stuck in unnecessary ceremony.

## License

Copyright © 2026 David Zeir. Agentic Work is published under the GNU Affero General Public License, version 3, whose full text is in `LICENSE`. What you copy from its templates into your projects, and what AIs produce using its skills, is not subject to the AGPL, as stated in `Additional Permission.md`.
