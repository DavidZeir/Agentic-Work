# Configuration

What you do once: set up Agentic Work on each computer and start each project. Day-to-day processes are in `Processes/`.

## Set up Agentic Work

Once per computer. The default and recommended mode is the **skill package**, for Windows, macOS, and Linux.

### Quick install (recommended)

1. **Run the one-line installer:**
   - **Windows:** Press the Windows key or click **Start**, type **PowerShell**, and open it normally. Use a regular PowerShell window without administrator privileges. Avoid the terminal inside an AI app. Paste this command and press **Enter**:
     ```powershell
     irm https://raw.githubusercontent.com/DavidZeir/Agentic-Work/main/Install.ps1 | iex
     ```
   - **macOS and Linux:** Open **Terminal**. On macOS, press `Cmd + Space`, type **Terminal**, and press **Enter**. On Linux, press `Ctrl + Alt + T` or find **Terminal** in the app menu. Paste this command and press **Enter**:
     ```bash
     curl -fsSL https://raw.githubusercontent.com/DavidZeir/Agentic-Work/main/Install.sh | bash
     ```

   The installer checks what you already have on the computer and installs only what is missing (Git, Node.js 22 or higher, preferably LTS, the PowerShell execution policy on Windows, the CLI tools for the AI programs you choose, and the plugin from `DavidZeir/Agentic-Work`). On Linux or macOS without Homebrew, if your system does not include Node.js 22+, it tells you where to install it before continuing. It does not manually clone the repository, does not require Windows Developer Mode to install (that is only needed if a project creates symbolic links for secrets in worktrees or shared folders in `Files/`), and does not touch your global AI rules (`~/.codex/AGENTS.md`, `~/.gemini/`, or `~/.claude/CLAUDE.md`). Your preferences are saved in `~/.agentic-work/Preferences.json`, shared across all three programs. Both installers are open source and can be reviewed in full before running them at [Install.ps1](https://github.com/DavidZeir/Agentic-Work/blob/main/Install.ps1) and [Install.sh](https://github.com/DavidZeir/Agentic-Work/blob/main/Install.sh).

2. **Guided first setup:** If you do not yet have the Codex/ChatGPT, Antigravity/Gemini, or Claude app installed on your computer, download it from its website. If you have not signed in yet to a reviewer's CLI (`codex`, `agy`, or `claude`), run it once before continuing. Open Codex/ChatGPT, Antigravity/Gemini, or Claude and activate the core skill (`$agentic-work:agentic-work` or from `/skills` in Codex/ChatGPT; `/agentic-work` in Antigravity/Gemini and Claude). The AI asks about your subscriptions, reviewers, and areas you know well (`DirectorKnowledge`), creates `~/.agentic-work/Preferences.json` from the matching template, validates it with `Programs/Preferences/Check.mjs`, and checks the CLI commands of your chosen reviewers. If you use more than one of those programs and it detects different global personal instructions across them, it explains how to unify them manually using native imports and the exact paths on your computer, without touching any global file on its own or creating OS links.

   `Preferences.json` configures the following keys: `Models` (model family and reasoning level for `Leader`, `Implementer`, `StageReviewer`, and `PrincipalReviewer` in each program), `Stops` (points where the AI pauses to wait for you: `ReviewTests`, `ApprovePlan`, `ReviewEachStage`, and `ApproveBeforePush`, which always stays active), `MaxRounds` (maximum iteration limit for each reviewer), `TwinTests` (whether the Leader runs twin tests after each stage), `LinesForOwnStage` (approximate size threshold to split out a dedicated stage), `SuggestDesignMcp` (whether design skills suggest connecting optional free MCP servers), and `DirectorKnowledge` (list of areas you know well, or `[]` if none, to adapt explanations).

3. **Final steps:** Check "Final steps" below.

**Updating or uninstalling the package:**

- **Update:** Re-run the one-line installer, or update manually in each program:
  - **Codex/ChatGPT:** `codex plugin marketplace upgrade agentic-work` and then `codex plugin add agentic-work@agentic-work`.
  - **Antigravity/Gemini:** `agy plugin install https://github.com/DavidZeir/Agentic-Work` (or update from Customizations).
  - **Claude:** `/plugin marketplace update agentic-work`, then `claude plugin update agentic-work@agentic-work` in your terminal (or choose **Update now** from `/plugin`) and run `/reload-plugins` or restart the session.
- **Uninstall:** Disable or uninstall the plugin from each program's manager. If you also want to clean up your local preferences, delete `~/.agentic-work/Preferences.json` (or the entire `~/.agentic-work/` folder if you do not want to keep `Projects.md` or `reglas-estilo.mts`). Because package mode never touches your global rules or stores them there, your personal instructions stay intact.

### Manual install (step by step)

If you prefer to install each prerequisite yourself instead of using the quick installer (or if you plan to use the advanced mode below):

#### Prerequisites

With a single subscription (Codex/ChatGPT, Antigravity/Gemini, or Claude), install only what belongs to that program. On Windows, install everything from a PowerShell window opened from the Start menu, as administrator or without administrator privileges as each program requires, and never from the terminal inside a Codex/ChatGPT, Antigravity/Gemini, or Claude app. Those apps can store what is installed from their terminals inside their own package, leaving hidden copies that the rest of Windows cannot see and that disappear if the app is reinstalled.

- **Git:** On Windows (PowerShell as administrator), run `winget install --id Git.Git -e`, or download it from its website.
- **Node.js, 22 or higher (LTS recommended):** On Windows (PowerShell as administrator), run `winget install --id OpenJS.NodeJS.LTS -e`, or download it from its website. It includes `npm`, which is used to install the Codex/ChatGPT and Claude CLIs and to run project Verifiers. After installing it, open a new terminal so it can find `npm`.
- **The Codex/ChatGPT, Antigravity/Gemini, or Claude apps:** From their download pages.
- **PowerShell execution policy (Windows only):** In a non-administrator PowerShell window, run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`. Without this change, PowerShell blocks `npm`, `codex`, `claude`, and the Verifiers. Undo it with `Set-ExecutionPolicy -Scope CurrentUser Undefined`.
- **The CLI tools for Codex/ChatGPT, Antigravity/Gemini, and Claude:** Needed in addition to the apps, because they are used to call the reviewers. Install them in a non-administrator PowerShell or terminal:
  - **Codex/ChatGPT:** Run `npm install -g @openai/codex@latest` (the same command updates it).
  - **Antigravity/Gemini:** On Windows (PowerShell), run `irm https://antigravity.google/cli/install.ps1 | iex`, and on macOS or Linux run `curl -fsSL https://antigravity.google/cli/install.sh | bash` (update with `agy update`). After installing it, open a new terminal so it can find `agy`.
  - **Claude:** Run `npm install -g @anthropic-ai/claude-code@latest` (the same command updates it).
  Afterward, open each one once (`codex`, `agy`, or `claude`) to sign in; if it already shares a session with its app, it will not ask again. To verify they work, ask your main app to send a short question to the installed CLI tools.
- **MarkText:** Optional, useful for reading `.md` files with formatting.
- **Technology-specific tools:** Tools needed only by projects using a specific stack, such as a language SDK, a cloud service login, or Playwright browsers, are listed in that technology's file under `Connectors/`. Install them the first time you work on one of those projects on this computer.

If you chose **Integrated Agentic Work**, skip straight to the **Advanced mode** section below instead of installing the plugin.

#### Install the plugin manually

With the prerequisites ready, add the plugin from `DavidZeir/Agentic-Work` in each program you use, follow step 2 (**Guided first setup**) above, and finish with **Final steps**:

- **Codex/ChatGPT:** In a regular terminal, run `codex plugin marketplace add DavidZeir/Agentic-Work` and then `codex plugin add agentic-work@agentic-work`.
- **Antigravity/Gemini:** In a regular terminal, run `agy plugin install https://github.com/DavidZeir/Agentic-Work` (or place it in `~/.gemini/config/plugins/`).
- **Claude:** In a Claude session or CLI, run `/plugin marketplace add DavidZeir/Agentic-Work` and then `/plugin install agentic-work@agentic-work`.

### Distribution mode

The English edition (`DavidZeir/Agentic-Work`) is distributed exclusively in **skill package (plugin) mode**, which works on Windows, macOS, and Linux without touching your global AI rules.

### Final steps

1. To prevent the computer from going to sleep due to inactivity in the middle of a step, check the settings of each program you use. In Codex desktop, enable "Prevent sleep while running" under Settings -> General (currently available only on macOS and Linux). In Claude desktop, enable the option to keep the computer awake.

2. Read `Director Practices.md`: short tips for working with the main agent that are not part of the method itself, but make a real difference day to day.

## Starting a project

1. Create a folder on your computer for the whole project. Give it the project name you want to use in the bases. Keep it outside OneDrive and Dropbox, since syncing a git folder causes problems.

2. Open Codex/ChatGPT, Antigravity/Gemini, or Claude in that folder and invoke `/setup-project` (or choose `setup-project` from `/skills` in Codex/ChatGPT). The skill helps you choose between starting on this computer and connecting to a private GitHub repository. It walks you through creating the repository or signing in, copies the method templates, and sets up a connector if your project's technology has one. If you already created a private, empty GitHub repository, you can paste its address right away. Keep it empty of README, `.gitignore`, and license files because the bases are stored in git.

3. In a new project, the initial setup is already committed on your computer. Review the summary and, if you have more changes to save, tell the AI "Stage the changes". If you connected GitHub, tell it "Push the changes" when you are ready. If you work only on this computer, commit the changes you staged.

From then on, always open sessions in the project folder. If "The purpose" in `Rationale.md` was left for later, it is the first idea worth including with `/include-idea`.

Each project's `Files/` folder stays outside git: each Director keeps their own copy on their computer. If its files are shared with other people or used across multiple computers, some of its subfolders can be links to shared folders in a service like Dropbox or OneDrive, which handles per-person permissions. How to link them is in "Shared folders in Files" below, and the folder's `Index.md` suggests a structure for it.

If the project already existed, if you are just cloning it on another computer, or if Agentic Work's templates or connector change, use the same `/setup-project` skill in the project folder: it detects the case, respects what already exists, and proposes only what is missing or changed, without overwriting the bases without the Director's approval.

## Shared folders in Files

A folder inside `Files/` can be a link to a shared folder from a service like Dropbox or OneDrive, as explained in that folder's `Index.md`. The link is created on each computer, because each person stores the shared folder in a different location: the AI asks the Director where it is and creates the link. On Windows, with Developer Mode enabled and without administrator privileges:

```
cmd /c mklink /D "Files\[Name]" "[Path to the shared folder on this computer]"
```

- **Record it in `Outside Git.md`:** List each linked folder by its name in the sync service rather than its local path, which varies by computer.
- **Make available offline:** Mark each linked folder as available offline in the sync service so the AI always finds its files locally.
- **To remove a link:** Delete only the link with `cmd /c rmdir "Files\[Name]"`, without `/s`, which leaves everything in the shared folder untouched.
