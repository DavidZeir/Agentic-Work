# Automatic installer for Agentic Work (skill package mode) on Windows.
# Open source: review everything it does before running it. It only installs what is missing on your computer.

& { # Encapsulates the entire script so it does not leave variables, functions, or ErrorActionPreference altered in the user's terminal after running with iex.
	$ErrorActionPreference = 'Stop'
	$Repository = 'DavidZeir/Agentic-Work' # Public repository of the skill package.
	$RepositoryUrl = "https://github.com/$Repository" # Full URL for the Antigravity/Gemini installer.
	$MinNode = 22 # Minimum major Node.js version compatible with the CLIs (including Claude) and method scripts.

	function CommandExists([string]$name) { # Checks whether a program is available on the current PATH.
		return $null -ne (Get-Command $name -ErrorAction SilentlyContinue)
	}

	function RefreshPath { # Preserves active session paths (such as fnm or nvm) and appends only new Machine and User PATH entries.
		$current = @($env:Path -split ';' | Where-Object { $_ -ne '' })
		$added = @(
			([Environment]::GetEnvironmentVariable('Path', 'Machine') -split ';')
			([Environment]::GetEnvironmentVariable('Path', 'User') -split ';')
		) | Where-Object { $_ -ne '' }
		$result = [System.Collections.Generic.List[string]]::new()
		$seen = [System.Collections.Generic.HashSet[string]]::new([System.StringComparer]::OrdinalIgnoreCase)
		foreach ($entry in @($current + $added)) {
			if ($seen.Add($entry)) { $result.Add($entry) }
		}
		$env:Path = $result -join ';'
	}

	function RunQuiet([scriptblock]$command) { # Runs an external program without PowerShell 5.1 turning stderr warnings into terminating errors when redirecting 2>$null.
		$previous = $ErrorActionPreference
		$ErrorActionPreference = 'Continue'
		try {
			return & $command 2>$null
		} finally {
			$ErrorActionPreference = $previous
		}
	}

	function NodeMajorVersion { # Returns the installed Node.js major version, or 0 if missing or unresponsive.
		if (-not ((CommandExists 'node') -and (CommandExists 'npm'))) { return 0 }
		$output = (RunQuiet { & node -p "process.versions.node.split('.')[0]" }) -join ''
		if ($LASTEXITCODE -ne 0 -or -not ($output -match '^\d+$')) { return 0 }
		return [int]$output
	}

	function AskPlatforms { # Asks the user which AI programs they use so only their CLIs and plugins are installed.
		Write-Host ''
		Write-Host '=== Agentic Work Installer ===' -ForegroundColor Cyan
		Write-Host 'Only what is missing on your computer will be installed.'
		Write-Host ''
		Write-Host 'Which programs will you use? Enter the numbers separated by commas (example: 1 or 1,2):'
		Write-Host '  1. Codex/ChatGPT'
		Write-Host '  2. Antigravity/Gemini'
		Write-Host '  3. Claude'
		while ($true) {
			$inputText = (Read-Host 'Your choice').Trim()
			$parts = $inputText -split ',' | ForEach-Object { $_.Trim() } | Where-Object { $_ -ne '' }
			$valid = $parts | Where-Object { $_ -in @('1', '2', '3') } | Select-Object -Unique
			if ($parts.Count -gt 0 -and $valid.Count -eq $parts.Count) { return @($valid) }
			Write-Host 'Enter only numbers between 1 and 3 separated by commas (example: 1 or 1,3).' -ForegroundColor Yellow
		}
	}

	function EnsurePowerShellPolicy { # Configures RemoteSigned only if the effective policy blocks scripts, without weakening an existing AllSigned policy.
		$effective = Get-ExecutionPolicy
		if ($effective -in @('RemoteSigned', 'Unrestricted', 'Bypass')) {
			Write-Host "[OK] PowerShell execution policy is already configured ($effective)." -ForegroundColor Green
			return
		}
		if ($effective -eq 'AllSigned') {
			throw 'This machine requires signed scripts (AllSigned). To avoid weakening that policy automatically, check with your administrator or adjust it manually before continuing.'
		}
		Write-Host 'Configuring PowerShell execution policy (RemoteSigned for current user)...'
		Set-ExecutionPolicy -Scope CurrentUser RemoteSigned -Force
		Write-Host '[OK] PowerShell execution policy configured.' -ForegroundColor Green
	}

	function InstallWithWinget([string]$packageId, [string]$displayName, [string]$manualUrl) { # Installs a prerequisite via winget, which prompts for Windows elevation only if needed.
		if (-not (CommandExists 'winget')) {
			throw "$displayName is missing and winget was not found on this computer. Install it from $manualUrl and run this installer again."
		}
		Write-Host "Installing $displayName with winget (a Windows permission prompt may appear)..."
		& winget install --id $packageId -e --accept-source-agreements --accept-package-agreements | Out-Host
		if ($LASTEXITCODE -ne 0) {
			throw "Could not install $displayName with winget. Install it from $manualUrl and run this installer again."
		}
		RefreshPath
	}

	function EnsureGit { # Checks whether Git responds and installs it only if missing.
		if (CommandExists 'git') {
			RunQuiet { & git --version } | Out-Null
			if ($LASTEXITCODE -eq 0) {
				Write-Host '[OK] Git is already installed.' -ForegroundColor Green
				return $false
			}
		}
		InstallWithWinget 'Git.Git' 'Git' 'https://git-scm.com'
		RunQuiet { & git --version } | Out-Null
		if ($LASTEXITCODE -ne 0) {
			throw 'Git was installed, but this window still cannot find it. Open a new PowerShell window and run this installer again.'
		}
		Write-Host '[OK] Git installed.' -ForegroundColor Green
		return $true
	}

	function EnsureNode { # Checks whether Node.js 22+ and npm are available and installs or updates them only if missing.
		$major = NodeMajorVersion
		if ($major -ge $MinNode) {
			Write-Host "[OK] Node.js is already installed ($(& node --version))." -ForegroundColor Green
			return $false
		}
		if ($major -gt 0) {
			$nodeSource = (Get-Command node -ErrorAction SilentlyContinue).Source
			$nodeFolder = if ($nodeSource) { Split-Path -Parent $nodeSource } else { '' }
			$isVersionManager = ($nodeSource -match '(?i)\\(fnm|fnm_multishells|nvm|volta|scoop|asdf|mise)\\') -or
				($env:NVM_SYMLINK -and $nodeFolder.StartsWith($env:NVM_SYMLINK, [System.StringComparison]::OrdinalIgnoreCase)) -or
				($env:FNM_MULTISHELL_PATH -and $nodeFolder.StartsWith($env:FNM_MULTISHELL_PATH, [System.StringComparison]::OrdinalIgnoreCase))
			if ($isVersionManager) {
				throw "Found Node.js v$major managed by '$nodeSource', but v$MinNode+ is required. Activate Node.js $MinNode+ (LTS recommended) in your version manager and run this installer again."
			}
			Write-Host "Found Node.js v$major, but v$MinNode or higher is required. Installing Node.js LTS..." -ForegroundColor Yellow
		}
		InstallWithWinget 'OpenJS.NodeJS.LTS' 'Node.js LTS' 'https://nodejs.org'
		if ((NodeMajorVersion) -lt $MinNode) {
			throw "Node.js LTS was installed, but this window still cannot find version $MinNode+. Open a new PowerShell window and run this installer again."
		}
		Write-Host "[OK] Node.js installed ($(& node --version))." -ForegroundColor Green
		return $true
	}

	function InstallCodexPlugin { # Installs the Codex/ChatGPT CLI if missing and always registers or updates the marketplace and plugin.
		$installedCli = $false
		if (-not (CommandExists 'codex')) {
			Write-Host 'Installing the Codex/ChatGPT CLI...'
			& npm install -g '@openai/codex@latest' | Out-Host
			if ($LASTEXITCODE -ne 0) { throw 'Could not install @openai/codex.' }
			RefreshPath
			$installedCli = $true
		} else {
			Write-Host '[OK] Codex/ChatGPT CLI is already installed.' -ForegroundColor Green
		}
		$codexHelp = (RunQuiet { & codex plugin --help }) -join "`n"
		$codexVersion = (RunQuiet { & codex --version }) -join ' '
		$codexCompatible = $false
		if ($codexVersion -match '(\d+)\.(\d+)\.\d+') {
			$codexCompatible = ([int]$Matches[1] -gt 0) -or ([int]$Matches[2] -ge 142) # Root marketplace (source.path "./") requires Codex 0.142.0 or higher.
		}
		if ($LASTEXITCODE -ne 0 -or -not $codexCompatible -or $codexHelp -notmatch 'codex plugin' -or $codexHelp -notmatch '\bmarketplace\b') {
			throw 'Your Codex/ChatGPT CLI version is older than 0.142.0 or does not support this plugin format. Update it with npm install -g @openai/codex@latest and run this installer again.'
		}
		Write-Host 'Installing or updating the plugin in Codex/ChatGPT...'
		$marketplaces = (RunQuiet { & codex plugin marketplace list }) -join "`n"
		if ($marketplaces -match '(?m)^agentic-work\b') {
			& codex plugin marketplace upgrade agentic-work | Out-Host
			if ($LASTEXITCODE -ne 0) { throw 'Could not update the Agentic Work marketplace in Codex/ChatGPT.' }
		} else {
			& codex plugin marketplace add $Repository | Out-Host
			if ($LASTEXITCODE -ne 0) { throw 'Could not register the Agentic Work marketplace in Codex/ChatGPT.' }
		}
		& codex plugin add 'agentic-work@agentic-work' | Out-Host
		if ($LASTEXITCODE -ne 0) { throw 'Could not install or update the plugin in Codex/ChatGPT.' }
		Write-Host '[OK] Plugin installed in Codex/ChatGPT.' -ForegroundColor Green
		return $installedCli
	}

	function InstallAntigravityPlugin { # Installs the Antigravity/Gemini CLI if missing and installs or updates the plugin from GitHub.
		$installedCli = $false
		if (-not (CommandExists 'agy')) {
			Write-Host 'Installing the Antigravity/Gemini CLI...'
			Invoke-RestMethod 'https://antigravity.google/cli/install.ps1' | Invoke-Expression | Out-Host
			RefreshPath
			if (-not (CommandExists 'agy')) {
				throw 'Antigravity/Gemini CLI was installed, but this window still cannot find agy. Open a new PowerShell window and run this installer again.'
			}
			$installedCli = $true
		} else {
			Write-Host '[OK] Antigravity/Gemini CLI is already installed.' -ForegroundColor Green
		}
		Write-Host 'Installing or updating the plugin in Antigravity/Gemini...'
		& agy plugin install $RepositoryUrl | Out-Host
		if ($LASTEXITCODE -ne 0) { throw 'Could not install the plugin in Antigravity/Gemini.' }
		Write-Host '[OK] Plugin installed in Antigravity/Gemini.' -ForegroundColor Green
		return $installedCli
	}

	function InstallClaudePlugin { # Installs the Claude CLI if missing and always registers or updates the marketplace and plugin.
		$installedCli = $false
		if (-not (CommandExists 'claude')) {
			Write-Host 'Installing the Claude CLI...'
			& npm install -g '@anthropic-ai/claude-code@latest' | Out-Host
			if ($LASTEXITCODE -ne 0) { throw 'Could not install @anthropic-ai/claude-code.' }
			RefreshPath
			$installedCli = $true
		} else {
			Write-Host '[OK] Claude CLI is already installed.' -ForegroundColor Green
		}
		$claudeHelp = (RunQuiet { & claude plugin --help }) -join "`n"
		if ($LASTEXITCODE -ne 0 -or $claudeHelp -notmatch 'claude plugin' -or $claudeHelp -notmatch '\bmarketplace\b') {
			throw 'Your Claude CLI version does not support plugins. Update it with npm install -g @anthropic-ai/claude-code@latest and run this installer again.'
		}
		Write-Host 'Installing or updating the plugin in Claude...'
		$marketplaces = (RunQuiet { & claude plugin marketplace list }) -join "`n"
		if ($marketplaces -match '(?m)\bagentic-work\b') {
			& claude plugin marketplace update agentic-work | Out-Host
			if ($LASTEXITCODE -ne 0) { throw 'Could not update the Agentic Work marketplace in Claude.' }
		} else {
			& claude plugin marketplace add $Repository | Out-Host
			if ($LASTEXITCODE -ne 0) { throw 'Could not register the Agentic Work marketplace in Claude.' }
		}
		$listJson = (RunQuiet { & claude plugin list --json }) -join "`n"
		$userEntry = $null
		if ($listJson.Trim().StartsWith('[')) {
			$plugins = $listJson | ConvertFrom-Json # Without @(...) so PowerShell 5.1 does not wrap the entire array as a single element when filtering.
			$userEntry = @($plugins | Where-Object { $_.id -eq 'agentic-work@agentic-work' -and $_.scope -eq 'user' }) | Select-Object -First 1
		}
		if ($null -ne $userEntry) {
			& claude plugin update 'agentic-work@agentic-work' --scope user | Out-Host
			if ($LASTEXITCODE -ne 0) { throw 'Could not update the plugin in Claude.' }
			if ($userEntry.enabled -eq $false) {
				& claude plugin enable 'agentic-work@agentic-work' --scope user | Out-Host
				if ($LASTEXITCODE -ne 0) { throw 'The plugin was updated, but could not be re-enabled in Claude.' }
			}
		} else {
			& claude plugin install 'agentic-work@agentic-work' --scope user | Out-Host
			if ($LASTEXITCODE -ne 0) { throw 'Could not install the plugin in Claude.' }
		}
		Write-Host '[OK] Plugin installed in Claude.' -ForegroundColor Green
		return $installedCli
	}

	$platforms = AskPlatforms
	Write-Host ''
	EnsurePowerShellPolicy
	$installedGit = EnsureGit
	$installedNode = EnsureNode
	$installedBase = $installedGit -or $installedNode
	$newClis = @()
	if ($platforms -contains '1') { if (InstallCodexPlugin) { $newClis += 'codex' } }
	if ($platforms -contains '2') { if (InstallAntigravityPlugin) { $newClis += 'agy' } }
	if ($platforms -contains '3') { if (InstallClaudePlugin) { $newClis += 'claude' } }

	Write-Host ''
	Write-Host '=== Installation complete ===' -ForegroundColor Cyan
	if ($installedBase) {
		Write-Host '- If you plan to keep running terminal commands, open a new PowerShell window.'
	}
	if ($newClis.Count -gt 0) {
		Write-Host "- Open each newly installed CLI once ($($newClis -join ', ')) to sign in if you have not done so yet."
	}
	Write-Host '- Next step: open your AI app and type $agentic-work:agentic-work (in Codex/ChatGPT) or /agentic-work (in Antigravity/Gemini or Claude) to finish the guided setup.'
	Write-Host ''
}
