# Techsplained PC uploader: one-time setup on Windows (safe to run again; it keeps your settings).
# Open PowerShell (no need for administrator) and run:
#   irm https://raw.githubusercontent.com/anjana9969/techsplained/main/publish/pc/install_windows.ps1 | iex
#
# It installs Python 3 (if missing) and Playwright, puts the uploader in %LOCALAPPDATA%\Techsplained,
# asks for a GitHub token (and an optional ntfy topic for phone notifications), adds the hourly
# "Techsplained uploader" task to Task Scheduler and three desktop shortcuts, then opens the
# uploader's own browser window once so you can sign in to YouTube.

& {
$ErrorActionPreference = 'Stop'
try { [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12 } catch {}
$Repo = 'https://raw.githubusercontent.com/anjana9969/techsplained/main'
$AppDir = Join-Path $env:LOCALAPPDATA 'Techsplained'
$TaskName = 'Techsplained uploader'

function Say($text, $color = 'Cyan') { Write-Host $text -ForegroundColor $color }

function Find-Python {
  $cands = @()
  foreach ($cmd in @('py -3', 'python')) {
    try {
      $parts = @($cmd -split ' '); $exe = $parts[0]; $rest = @($parts | Select-Object -Skip 1)
      $p = & $exe @rest -c "import sys; print(sys.executable if sys.version_info >= (3, 9) else '')" 2>$null
      if ($p) { $cands += "$p".Trim() }
    } catch {}
  }
  $cands += @(Get-ChildItem "$env:LOCALAPPDATA\Programs\Python\Python3*\python.exe" -ErrorAction SilentlyContinue | Sort-Object FullName -Descending | ForEach-Object { $_.FullName })
  $cands += @(Get-ChildItem "$env:ProgramFiles\Python3*\python.exe" -ErrorAction SilentlyContinue | Sort-Object FullName -Descending | ForEach-Object { $_.FullName })
  foreach ($c in $cands) { if ($c -and (Test-Path $c)) { return $c } }
  return $null
}

Say "`n=== Techsplained PC uploader setup ===`n"
New-Item -ItemType Directory -Force -Path $AppDir | Out-Null

# 1. Python 3
$Python = Find-Python
if (-not $Python) {
  Say 'Python 3 is not installed. Installing it with winget (it may ask you to accept its terms) ...' Yellow
  try { winget install -e --id Python.Python.3.12 --scope user } catch {
    Say 'winget is not available. Install Python 3 from https://www.python.org/downloads/ (tick "Add python.exe to PATH"), then run this setup again.' Red
    return
  }
  $Python = Find-Python
  if (-not $Python) {
    Say 'Could not find Python after installing it. Close this window, open a new PowerShell window and run the setup command again.' Red
    return
  }
}
$Pythonw = Join-Path (Split-Path $Python) 'pythonw.exe'
if (-not (Test-Path $Pythonw)) { $Pythonw = $Python }
Say "Python: $Python"

# 2. Playwright (it drives the browser; it uses your installed Chrome or Edge, so no browser download)
Say 'Installing Playwright for Python ...'
& $Python -m pip install --upgrade --quiet --disable-pip-version-check playwright
if ($LASTEXITCODE -ne 0) { Say 'Installing Playwright failed (see the messages above). Fix that and run the setup again.' Red; return }

# 3. The uploader itself (it updates itself from GitHub afterwards)
Say 'Downloading the uploader ...'
foreach ($f in @('publish/pc/ts_publish.py', 'publish/studio_upload.js')) {
  Invoke-WebRequest -UseBasicParsing -Uri "$Repo/$f" -OutFile (Join-Path $AppDir (Split-Path $f -Leaf))
}
$Script = Join-Path $AppDir 'ts_publish.py'

# 4. Settings: GitHub token, optional ntfy topic
$ConfigPath = Join-Path $AppDir 'config.json'
$cfg = [ordered]@{ github_token = ''; ntfy_topic = ''; browser_path = ''; headless = $false; auto_update = $true }
if (Test-Path $ConfigPath) {
  try { $old = Get-Content $ConfigPath -Raw | ConvertFrom-Json; foreach ($p in $old.PSObject.Properties) { $cfg[$p.Name] = $p.Value } } catch {}
}
if (-not $cfg.github_token) {
  Say "`nThe uploader needs a GitHub token so it can write the video ids into plan.json." Yellow
  Say 'Make one at https://github.com/settings/personal-access-tokens/new'
  Say '  Token name: Techsplained uploader'
  Say '  Expiration: as long as you are happy with (the uploader tells you when it stops working)'
  Say '  Repository access: Only select repositories -> anjana9969/techsplained'
  Say '  Permissions: Repository permissions -> Contents -> Read and write'
  Say '  Press "Generate token" and copy it.'
  $sec = Read-Host 'Paste the token here and press Enter (it stays hidden)' -AsSecureString
  $bstr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($sec)
  try { $cfg.github_token = ([Runtime.InteropServices.Marshal]::PtrToStringBSTR($bstr)).Trim() }
  finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr) }
} else {
  Say 'GitHub token: already set (delete config.json in the Techsplained folder to change it).'
}
if (-not $cfg.ntfy_topic) {
  $suggest = 'techsplained-' + (Get-Random -Minimum 10000 -Maximum 99999)
  Say "`nOptional phone notifications: install the free ntfy app (Android or iPhone), tap +, and subscribe to a topic name only you know, such as $suggest."
  $t = Read-Host 'Type that topic name here, or just press Enter to skip'
  if ($t) { $cfg.ntfy_topic = $t.Trim() }
}
[IO.File]::WriteAllText($ConfigPath, ($cfg | ConvertTo-Json), (New-Object Text.UTF8Encoding($false)))

# 5. Task Scheduler: every hour at :05 while you are signed in to Windows (quiet when nothing is waiting)
$action = New-ScheduledTaskAction -Execute $Pythonw -Argument "`"$Script`"" -WorkingDirectory $AppDir
$trigger = New-ScheduledTaskTrigger -Daily -At '00:05'
$trigger.Repetition = (New-ScheduledTaskTrigger -Once -At '00:05' -RepetitionInterval (New-TimeSpan -Hours 1) -RepetitionDuration (New-TimeSpan -Hours 23 -Minutes 55)).Repetition
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -ExecutionTimeLimit (New-TimeSpan -Hours 2) -MultipleInstances IgnoreNew
Register-ScheduledTask -TaskName $TaskName -Action $action -Trigger $trigger -Settings $settings -Force `
  -Description 'Uploads and schedules Techsplained videos in YouTube Studio (publish/pc/ts_publish.py). Quiet when nothing is waiting.' | Out-Null
Say "Task Scheduler: '$TaskName' runs every hour at :05."

# 6. Desktop shortcuts
$desk = [Environment]::GetFolderPath('Desktop')
$ws = New-Object -ComObject WScript.Shell
$links = @(
  @{ Name = 'Techsplained sign in'; Target = $Python; Args = "`"$Script`" --login --pause" },
  @{ Name = 'Techsplained upload now'; Target = $Python; Args = "`"$Script`" --pause" },
  @{ Name = 'Techsplained uploader log'; Target = "$env:WINDIR\notepad.exe"; Args = "`"$AppDir\logs\publish.log`"" }
)
foreach ($l in $links) {
  $lnk = $ws.CreateShortcut((Join-Path $desk ($l.Name + '.lnk')))
  $lnk.TargetPath = $l.Target; $lnk.Arguments = $l.Args; $lnk.WorkingDirectory = $AppDir; $lnk.Save()
}
New-Item -ItemType Directory -Force -Path (Join-Path $AppDir 'logs') | Out-Null
if (-not (Test-Path "$AppDir\logs\publish.log")) { Set-Content -Path "$AppDir\logs\publish.log" -Value '' }
Say 'Desktop shortcuts: "Techsplained sign in", "Techsplained upload now", "Techsplained uploader log".'

# 7. Sign in to YouTube once, then check everything
Say "`nNext, the uploader's own browser window opens (separate from your normal Chrome)." Yellow
Say 'Sign in to YouTube with the channel''s Google account, check that YouTube Studio shows Techsplained, then CLOSE that window.' Yellow
Read-Host 'Press Enter to open it'
& $Python $Script --login
if ($LASTEXITCODE -eq 0) {
  Say "`nAll set. The uploader runs every hour while this PC is on and you are signed in to Windows." Green
  $go = Read-Host 'Upload the videos that are waiting right now? (y/n)'
  if ($go -match '^[yY]') { & $Python $Script }
} else {
  Say "`nSomething needs fixing (see the lines above). Fix it, then run the setup command again or double-click 'Techsplained sign in'." Red
}
}
