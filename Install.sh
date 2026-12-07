#!/usr/bin/env bash
# Automatic installer for Agentic Work (skill package mode) on macOS and Linux.
# Open source: review everything it does before running it. It only installs what is missing on your computer.

set -euo pipefail

REPOSITORY="DavidZeir/Agentic-Work" # Public repository of the skill package.
REPOSITORY_URL="https://github.com/$REPOSITORY" # Full URL for the Antigravity/Gemini installer.
OS_NAME="$(uname -s)" # Identifies whether it is running on macOS (Darwin) or Linux.
MIN_NODE=22 # Minimum major Node.js version compatible with the CLIs (including Claude) and method scripts.

command_exists() { # Checks whether a program is available on the current PATH.
	command -v "$1" >/dev/null 2>&1
}

node_major_version() { # Returns the installed Node.js major version, or 0 if missing or unresponsive.
	if ! command_exists node; then
		printf '0'
		return
	fi
	local major
	major="$(node -p "process.versions.node.split('.')[0]" 2>/dev/null || true)"
	if [[ "$major" =~ ^[0-9]+$ ]]; then
		printf '%s' "$major"
	else
		printf '0'
	fi
}

npm_works() { # Checks that npm actually responds.
	command_exists npm && npm --version >/dev/null 2>&1
}

git_works() { # Checks that Git actually responds (on macOS avoids Apple's empty stub when CLT is missing).
	if [[ "$OS_NAME" == "Darwin" ]] && ! xcode-select -p >/dev/null 2>&1; then
		if [[ "$(command -v git 2>/dev/null || true)" == "/usr/bin/git" ]]; then
			return 1
		fi
	fi
	command_exists git && git --version >/dev/null 2>&1
}

ask_platforms() { # Reads the choice from /dev/tty so it also works when piped via curl | bash.
	printf '\n=== Agentic Work Installer ===\n'
	printf 'Only what is missing on your computer will be installed.\n\n'
	printf 'Which programs will you use? Enter the numbers separated by commas (example: 1 or 1,2):\n'
	printf '  1. Codex/ChatGPT\n'
	printf '  2. Antigravity/Gemini\n'
	printf '  3. Claude\n'
	while true; do
		printf 'Your choice: '
		IFS= read -r choice < /dev/tty
		choice="$(printf '%s' "$choice" | tr -d '[:space:]')"
		if [[ -n "$choice" && "$choice" =~ ^[1-3](,[1-3])*$ ]]; then
			SELECTION=",$choice,"
			return
		fi
		printf 'Enter only numbers between 1 and 3 separated by commas (example: 1 or 1,3).\n'
	done
}

ensure_git() { # Checks that Git works and installs it only if missing.
	if git_works; then
		printf '[OK] Git is already installed.\n'
		return
	fi
	if [[ "$OS_NAME" == "Darwin" ]]; then
		if command_exists brew; then
			printf 'Installing Git with Homebrew...\n'
			brew install git
		else
			printf 'Git is missing. Opening Apple Command Line Tools installer (xcode-select --install)...\n'
			xcode-select --install >/dev/null 2>&1 || true
			printf 'Once that window finishes, run this installer again.\n' >&2
			exit 1
		fi
	elif [[ "$OS_NAME" == "Linux" ]]; then
		if command_exists apt-get; then
			printf 'Installing Git with apt (may ask for your password)...\n'
			sudo apt-get update
			sudo apt-get install -y git
		elif command_exists dnf; then
			printf 'Installing Git with dnf (may ask for your password)...\n'
			sudo dnf install -y git
		elif command_exists pacman; then
			printf 'Installing Git with pacman (may ask for your password)...\n'
			if ! sudo pacman -S --needed git < /dev/tty; then
				printf 'Could not install Git without upgrading the system. Run sudo pacman -Syu git and run this installer again.\n' >&2
				exit 1
			fi
		else
			printf 'Git is missing. Install it with your distribution package manager and run this installer again.\n' >&2
			exit 1
		fi
	else
		printf 'Unrecognized system (%s). Install Git manually and run this installer again.\n' "$OS_NAME" >&2
		exit 1
	fi
	if ! git_works; then
		printf 'Git was installed, but this terminal still cannot find it. Open a new terminal and run this installer again.\n' >&2
		exit 1
	fi
	printf '[OK] Git installed.\n'
}

is_version_managed_node() { # Checks whether the Node.js binary belongs to a version manager to avoid mixing it with system packages.
	local node_path="$1"
	{ [[ -n "${NVM_BIN:-}" ]] && [[ "$node_path" == "$NVM_BIN/"* ]]; } ||
		{ [[ -n "${FNM_MULTISHELL_PATH:-}" ]] && [[ "$node_path" == "$FNM_MULTISHELL_PATH/"* ]]; } ||
		{ [[ -n "${VOLTA_HOME:-}" ]] && [[ "$node_path" == "$VOLTA_HOME/"* ]]; } ||
		{ [[ -n "${ASDF_DATA_DIR:-}" ]] && [[ "$node_path" == "$ASDF_DATA_DIR/"* ]]; } ||
		[[ "$node_path" =~ /\.?(nvm|fnm|fnm_multishells|volta|asdf|mise)/ ]]
}

check_npm_in_apt_nodejs() { # Avoids installing a conflicting npm package when NodeSource already bundles /usr/bin/npm inside nodejs.
	if command_exists dpkg && [[ "$(dpkg -S /usr/bin/npm 2>/dev/null || true)" == nodejs:* ]]; then
		if [[ -x "/usr/bin/npm" ]] && /usr/bin/npm --version >/dev/null 2>&1; then
			printf 'Node.js (%s) already includes /usr/bin/npm, but your terminal executes %s and it fails. Remove that copy or fix your PATH and run this installer again.\n' "$(node --version)" "$(command -v npm 2>/dev/null || printf 'npm')" >&2
		else
			printf 'Node.js (%s) already includes npm in its nodejs package, but npm does not respond. Repair that package and run this installer again.\n' "$(node --version)" >&2
		fi
		exit 1
	fi
}

ensure_node() { # Checks for Node.js 22+ and working npm; installs only npm if system Node.js already meets the minimum, or both via the system package manager.
	local major node_path
	major="$(node_major_version)"
	if (( major >= MIN_NODE )) && npm_works; then
		printf '[OK] Node.js is already installed (%s).\n' "$(node --version)"
		return
	fi
	if (( major >= MIN_NODE )); then
		node_path="$(command -v node 2>/dev/null || true)"
		if [[ "$OS_NAME" == "Linux" ]] && [[ "$node_path" == "/usr/bin/node" ]]; then
			printf 'Node.js already meets the minimum (%s), but npm is missing.\n' "$(node --version)"
			if command_exists apt-get; then
				check_npm_in_apt_nodejs
				printf 'Installing npm with apt (may ask for your password)...\n'
				sudo apt-get update
				sudo apt-get install -y npm
			elif command_exists dnf; then
				printf 'Installing npm with dnf (may ask for your password)...\n'
				sudo dnf install -y npm
			elif command_exists pacman; then
				printf 'Installing npm with pacman (may ask for your password)...\n'
				sudo pacman -S --needed npm < /dev/tty || true
			fi
		else
			printf 'Node.js (%s) is installed at %s, but working npm is missing. Repair or reinstall that Node.js installation and run this installer again.\n' "$(node --version)" "$node_path" >&2
			exit 1
		fi
	else
		if (( major > 0 )); then
			node_path="$(command -v node 2>/dev/null || true)"
			if is_version_managed_node "$node_path"; then
				printf 'Found Node.js v%s managed by %s, but v%s+ is required. Activate Node.js %s+ (LTS recommended) in your version manager and run this installer again.\n' "$major" "$node_path" "$MIN_NODE" "$MIN_NODE" >&2
				exit 1
			fi
			printf 'Found Node.js v%s, but v%s or higher is required.\n' "$major" "$MIN_NODE"
		fi
		if [[ "$OS_NAME" == "Darwin" ]] && command_exists brew; then
			printf 'Installing or updating Node.js with Homebrew...\n'
			brew install node || brew upgrade node
		elif [[ "$OS_NAME" == "Linux" ]]; then
			if command_exists apt-get; then
				printf 'Checking the Node.js version available in apt (may ask for your password)...\n'
				sudo apt-get update
				local candidate apt_major
				candidate="$(LC_ALL=C apt-cache policy nodejs 2>/dev/null | awk '/Candidate:/ {print $2; exit}' || true)"
				apt_major="${candidate#*:}"
				apt_major="${apt_major%%.*}"
				if [[ "$apt_major" =~ ^[0-9]+$ ]] && (( apt_major >= MIN_NODE )); then
					printf 'Installing Node.js %s with apt...\n' "$apt_major"
					sudo apt-get install -y nodejs
					if ! npm_works; then
						check_npm_in_apt_nodejs
						sudo apt-get install -y npm
					fi
				fi
			elif command_exists dnf; then
				local dnf_candidate dnf_major
				dnf_candidate="$(LC_ALL=C dnf info --available nodejs 2>/dev/null | awk -F': *' '/^Version/ {print $2; exit}' || true)"
				dnf_major="${dnf_candidate#*:}"
				dnf_major="${dnf_major%%.*}"
				if [[ "$dnf_major" =~ ^[0-9]+$ ]] && (( dnf_major >= MIN_NODE )); then
					printf 'Installing Node.js %s and npm with dnf (may ask for your password)...\n' "$dnf_major"
					sudo dnf install -y nodejs npm
				fi
			elif command_exists pacman; then
				printf 'Installing Node.js and npm with pacman (may ask for your password)...\n'
				sudo pacman -S --needed nodejs npm < /dev/tty || true
			fi
		fi
	fi
	if (( $(node_major_version) >= MIN_NODE )) && npm_works; then
		printf '[OK] Node.js installed (%s).\n' "$(node --version)"
		return
	fi
	if (( $(node_major_version) >= MIN_NODE )); then
		printf 'Node.js is installed, but working npm is missing. Install npm with your system package manager and run this installer again.\n' >&2
		exit 1
	fi
	printf 'Node.js %s+ is required (LTS recommended). Install it from https://nodejs.org (or with Homebrew/nvm) and run this installer again.\n' "$MIN_NODE" >&2
	exit 1
}

shell_profile() { # Selects the active shell startup file, respecting ZDOTDIR in zsh and Bash's actual read order on macOS and Linux.
	case "${SHELL:-}" in
		*/zsh) printf '%s' "${ZDOTDIR:-$HOME}/.zshrc" ;;
		*/bash)
			if [[ "$OS_NAME" == "Darwin" ]]; then
				if [[ -f "$HOME/.bash_profile" ]]; then
					printf '%s' "$HOME/.bash_profile"
				elif [[ -f "$HOME/.bash_login" ]]; then
					printf '%s' "$HOME/.bash_login"
				elif [[ -f "$HOME/.profile" ]]; then
					printf '%s' "$HOME/.profile"
				else
					printf '%s' "$HOME/.bash_profile"
				fi
			else
				printf '%s' "$HOME/.bashrc"
			fi
			;;
		*)
			if [[ "$OS_NAME" == "Darwin" ]]; then
				printf '%s' "${ZDOTDIR:-$HOME}/.zshrc"
			else
				printf '%s' "$HOME/.profile"
			fi
			;;
	esac
}

is_shim_manager() { # Detects whether active Node.js is managed by asdf, mise, or Volta so we do not pin a specific version at the front of PATH.
	local node_path
	node_path="$(command -v node 2>/dev/null || true)"
	{ [[ -n "${ASDF_DATA_DIR:-}" ]] && [[ "$node_path" == "$ASDF_DATA_DIR/"* ]]; } ||
		{ [[ -n "${MISE_DATA_DIR:-}" ]] && [[ "$node_path" == "$MISE_DATA_DIR/"* ]]; } ||
		{ [[ -n "${VOLTA_HOME:-}" ]] && [[ "$node_path" == "$VOLTA_HOME/"* ]]; } ||
		[[ "$node_path" =~ /\.?(asdf|mise|volta)/ ]]
}

refresh_shims_if_needed() { # Regenerates asdf or mise shims after installing a global npm package without altering the profile PATH.
	local node_path
	node_path="$(command -v node 2>/dev/null || true)"
	if { { [[ -n "${ASDF_DATA_DIR:-}" ]] && [[ "$node_path" == "$ASDF_DATA_DIR/"* ]]; } || [[ "$node_path" =~ /\.?asdf/ ]]; } && command_exists asdf; then
		asdf reshim nodejs
	elif { { [[ -n "${MISE_DATA_DIR:-}" ]] && [[ "$node_path" == "$MISE_DATA_DIR/"* ]]; } || [[ "$node_path" =~ /\.?mise/ ]]; } && command_exists mise; then
		mise reshim
	fi
}

is_in_path() { # Compares by real path (cd -P) to recognize symlinks such as fnm's and avoid pinning a Node version in the profile.
	local target="$1"
	if [[ ":$PATH:" == *":$target:"* ]]; then
		return 0
	fi
	local target_real entry entry_real
	target_real="$(cd -P "$target" 2>/dev/null && pwd || printf '%s' "$target")"
	local IFS=':'
	for entry in $PATH; do
		[[ -d "$entry" ]] || continue
		entry_real="$(cd -P "$entry" 2>/dev/null && pwd || true)"
		if [[ -n "$entry_real" && "$entry_real" == "$target_real" ]]; then
			return 0
		fi
	done
	return 1
}

ensure_npm_permissions() { # Configures ~/.npm-global if the global prefix is owned by root and ensures its bin folder is available without breaking asdf or mise precedence.
	if is_shim_manager; then
		return
	fi
	local prefix
	prefix="$(npm prefix -g 2>/dev/null || true)"
	if [[ -z "$prefix" ]] || [[ ! -w "$prefix" ]] || { [[ -e "$prefix/lib/node_modules" ]] && [[ ! -w "$prefix/lib/node_modules" ]]; }; then
		prefix="$HOME/.npm-global"
		mkdir -p "$prefix/bin"
		npm config set prefix "$prefix"
		printf '[OK] Configured %s to install global npm packages without administrator privileges.\n' "$prefix"
	fi
	local bin_dir="$prefix/bin"
	mkdir -p "$bin_dir"
	if ! is_in_path "$bin_dir"; then
		export PATH="$bin_dir:$PATH"
		if [[ "${SHELL:-}" == */fish ]] && command_exists fish; then
			if fish -c "fish_add_path '$bin_dir'" >/dev/null 2>&1; then
				PATH_UPDATED=1
			fi
		else
			local profile
			profile="$(shell_profile)"
			local line="export PATH=\"$bin_dir:\$PATH\""
			if [[ ! -f "$profile" ]] || ! grep -Fq "$bin_dir" "$profile"; then
				printf '\n%s\n' "$line" >> "$profile"
				PATH_UPDATED=1
			fi
		fi
	fi
}

install_codex_plugin() { # Installs the Codex/ChatGPT CLI if missing or its shim does not respond, and always registers or updates the marketplace and plugin.
	if ! (command_exists codex && codex --version >/dev/null 2>&1); then
		ensure_npm_permissions
	fi
	if ! (command_exists codex && codex --version >/dev/null 2>&1); then
		printf 'Installing the Codex/ChatGPT CLI...\n'
		npm install -g @openai/codex@latest
		refresh_shims_if_needed
		NEW_CLIS+=("codex")
	else
		printf '[OK] Codex/ChatGPT CLI is already installed.\n'
	fi
	local codex_help codex_version codex_compatible
	codex_help="$(codex plugin --help 2>&1 || true)"
	codex_version="$(codex --version 2>&1 || true)"
	codex_compatible=0
	if [[ "$codex_version" =~ ([0-9]+)\.([0-9]+)\.[0-9]+ ]]; then
		if (( BASH_REMATCH[1] > 0 || BASH_REMATCH[2] >= 142 )); then
			codex_compatible=1 # Root marketplace (source.path "./") requires Codex 0.142.0 or higher.
		fi
	fi
	if (( codex_compatible == 0 )) || [[ "$codex_help" != *"codex plugin"* ]] || [[ "$codex_help" != *"marketplace"* ]]; then
		printf 'Your Codex/ChatGPT CLI version is older than 0.142.0 or does not support this plugin format. Update it with npm install -g @openai/codex@latest and run this installer again.\n' >&2
		exit 1
	fi
	printf 'Installing or updating the plugin in Codex/ChatGPT...\n'
	local codex_marketplaces
	if ! codex_marketplaces="$(codex plugin marketplace list)"; then
		printf 'Could not query Codex/ChatGPT marketplaces.\n' >&2
		exit 1
	fi
	if printf '%s\n' "$codex_marketplaces" | grep -Eq '^agentic-work([[:space:]]|$)'; then
		codex plugin marketplace upgrade agentic-work
	else
		codex plugin marketplace add "$REPOSITORY"
	fi
	codex plugin add agentic-work@agentic-work
	printf '[OK] Plugin installed in Codex/ChatGPT.\n'
}

install_antigravity_plugin() { # Installs the Antigravity/Gemini CLI if missing and installs or updates the plugin from GitHub.
	local agy_cmd="agy"
	if ! command_exists agy; then
		if [[ -x "$HOME/.local/bin/agy" ]] && "$HOME/.local/bin/agy" --version >/dev/null 2>&1; then
			agy_cmd="$HOME/.local/bin/agy"
			CLIS_OUTSIDE_PATH+=("$HOME/.local/bin (agy)")
		elif [[ -x "$HOME/.antigravity/bin/agy" ]] && "$HOME/.antigravity/bin/agy" --version >/dev/null 2>&1; then
			agy_cmd="$HOME/.antigravity/bin/agy"
			CLIS_OUTSIDE_PATH+=("$HOME/.antigravity/bin (agy)")
		fi
	fi
	if [[ "$agy_cmd" == "agy" ]] && ! command_exists agy; then
		printf 'Installing the Antigravity/Gemini CLI...\n'
		curl -fsSL https://antigravity.google/cli/install.sh | bash
		if ! command_exists agy; then
			export PATH="$HOME/.local/bin:$HOME/.antigravity/bin:$PATH"
			PATH_UPDATED=1
		fi
		if ! command_exists agy; then
			printf 'Antigravity/Gemini CLI was installed, but this terminal still cannot find agy. Open a new terminal and run this installer again.\n' >&2
			exit 1
		fi
		NEW_CLIS+=("$(command -v agy)")
	else
		printf '[OK] Antigravity/Gemini CLI is already installed (%s).\n' "$agy_cmd"
	fi
	printf 'Installing or updating the plugin in Antigravity/Gemini...\n'
	"$agy_cmd" plugin install "$REPOSITORY_URL"
	printf '[OK] Plugin installed in Antigravity/Gemini.\n'
}

install_claude_plugin() { # Installs the Claude CLI if missing or its shim does not respond, and always registers or updates the marketplace and plugin.
	local claude_cmd="claude"
	if ! (command_exists claude && claude --version >/dev/null 2>&1); then
		if [[ -x "$HOME/.local/bin/claude" ]] && "$HOME/.local/bin/claude" --version >/dev/null 2>&1; then
			claude_cmd="$HOME/.local/bin/claude" # Reuses the official native Claude installation even if ~/.local/bin is not on PATH.
			CLIS_OUTSIDE_PATH+=("$HOME/.local/bin (claude)")
		else
			ensure_npm_permissions
		fi
	fi
	if [[ "$claude_cmd" == "claude" ]] && ! (command_exists claude && claude --version >/dev/null 2>&1); then
		printf 'Installing the Claude CLI...\n'
		npm install -g @anthropic-ai/claude-code@latest
		refresh_shims_if_needed
		NEW_CLIS+=("claude")
	else
		printf '[OK] Claude CLI is already installed (%s).\n' "$claude_cmd"
	fi
	local claude_help
	claude_help="$("$claude_cmd" plugin --help 2>&1 || true)"
	if [[ "$claude_help" != *"claude plugin"* ]] || [[ "$claude_help" != *"marketplace"* ]]; then
		if [[ "$claude_cmd" == "$HOME/.local/bin/claude" ]] || [[ "$(command -v claude 2>/dev/null || true)" == "$HOME/.local/bin/claude" ]]; then
			printf 'Your Claude CLI version does not support plugins. Update it with %s update and run this installer again.\n' "$claude_cmd" >&2
		else
			printf 'Your Claude CLI version does not support plugins. Update it with npm install -g @anthropic-ai/claude-code@latest and run this installer again.\n' >&2
		fi
		exit 1
	fi
	printf 'Installing or updating the plugin in Claude...\n'
	local claude_marketplaces
	if ! claude_marketplaces="$("$claude_cmd" plugin marketplace list)"; then
		printf 'Could not query Claude marketplaces.\n' >&2
		exit 1
	fi
	if printf '%s\n' "$claude_marketplaces" | grep -Eq '(^|[[:space:]])agentic-work([[:space:]]|$)'; then
		"$claude_cmd" plugin marketplace update agentic-work
	else
		"$claude_cmd" plugin marketplace add "$REPOSITORY"
	fi
	local claude_list_output claude_state
	if ! claude_list_output="$("$claude_cmd" plugin list --json)"; then
		printf 'Could not query the Claude plugin list.\n' >&2
		exit 1
	fi
	if ! claude_state="$(printf '%s' "$claude_list_output" | node -e "const d = JSON.parse(require('fs').readFileSync(0,'utf8')); if (!Array.isArray(d)) process.exit(1); const p = d.find(x => x.id === 'agentic-work@agentic-work' && x.scope === 'user'); console.log(!p ? 'missing' : (p.enabled === false ? 'disabled' : 'active'));")"; then
		printf 'Claude returned an unexpected response when listing plugins:\n%s\n' "$claude_list_output" >&2
		exit 1
	fi
	if [[ "$claude_state" == "missing" ]]; then
		"$claude_cmd" plugin install agentic-work@agentic-work --scope user
	else
		"$claude_cmd" plugin update agentic-work@agentic-work --scope user
		if [[ "$claude_state" == "disabled" ]]; then
			"$claude_cmd" plugin enable agentic-work@agentic-work --scope user
		fi
	fi
	printf '[OK] Plugin installed in Claude.\n'
}

SELECTION=""
NEW_CLIS=()
CLIS_OUTSIDE_PATH=()
PATH_UPDATED=0

ask_platforms
printf '\n'
ensure_git
ensure_node

if [[ "$SELECTION" == *",1,"* ]]; then install_codex_plugin; fi
if [[ "$SELECTION" == *",2,"* ]]; then install_antigravity_plugin; fi
if [[ "$SELECTION" == *",3,"* ]]; then install_claude_plugin; fi

printf '\n=== Installation complete ===\n'
if (( PATH_UPDATED == 1 )); then
	printf -- '- Open a new terminal so the newly installed global commands are available on your PATH.\n'
fi
if (( ${#CLIS_OUTSIDE_PATH[@]} > 0 )); then
	printf -- '- Add the folders where these commands were already installed to your PATH and verify with --version that they respond: %s.\n' "${CLIS_OUTSIDE_PATH[*]}"
fi
if (( ${#NEW_CLIS[@]} > 0 )); then
	printf -- '- Open each newly installed CLI once (%s) to sign in if you have not done so yet.\n' "${NEW_CLIS[*]}"
fi
printf -- '- Next step: open your AI app and type $agentic-work:agentic-work (in Codex/ChatGPT) or /agentic-work (in Antigravity/Gemini or Claude) to finish the guided setup.\n\n'
