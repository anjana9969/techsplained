# Techsplained on the PC: one-time setup on Windows, the same way Guess It in 3 works. It installs
# the video maker (ts_make.py: makes the videos on this PC) and the uploader (ts_publish.py: YouTube
# Data API). No browser automation, no Claude. Safe to run again.
# Open PowerShell (no administrator needed) and run:
#   irm https://raw.githubusercontent.com/anjana9969/techsplained/main/publish/pc/install_windows.ps1 | iex
#
# It makes F:\CosmosByNumbers\Techsplained (or %LOCALAPPDATA%\Techsplained when there is no
# F:\CosmosByNumbers), a Python environment with Google's API libraries and the maker's voice,
# animation and sound libraries, copies the Google API key (client_secret.json) from Guess It in 3,
# adds the "Techsplained - make" task (every 4 hours and when the PC starts) and the hourly
# "Techsplained - upload" task, and opens Google once so you can pick the Techsplained channel.

& {
$ErrorActionPreference = 'Stop'
try { [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12 } catch {}
$Repo = 'https://raw.githubusercontent.com/anjana9969/techsplained/main'
$TaskName = 'Techsplained - upload'
if (Test-Path 'F:\CosmosByNumbers') { $Dir = 'F:\CosmosByNumbers\Techsplained' } else { $Dir = Join-Path $env:LOCALAPPDATA 'Techsplained' }

function Say($text, $color = 'Cyan') { Write-Host $text -ForegroundColor $color }

function Find-Python {
  foreach ($cmd in @('py -3.12', 'py -3.13', 'py -3.11', 'py -3.10', 'py -3', 'python')) {
    try {
      $parts = @($cmd -split ' '); $exe = $parts[0]; $rest = @($parts | Select-Object -Skip 1)
      $p = & $exe @rest -c "import sys; print(sys.executable if sys.version_info >= (3, 10) else '')" 2>$null
      if ($p -and (Test-Path "$p".Trim())) { return "$p".Trim() }
    } catch {}
  }
  foreach ($c in @(Get-ChildItem "$env:LOCALAPPDATA\Programs\Python\Python3*\python.exe" -ErrorAction SilentlyContinue | ForEach-Object { $_.FullName })) { return $c }
  return $null
}

Say "`n=== Techsplained maker + uploader setup ===`nFolder: $Dir`n"
New-Item -ItemType Directory -Force -Path $Dir, "$Dir\tools", "$Dir\logs", "$Dir\content", "$Dir\secrets" | Out-Null

# 1. Python and Google's API libraries in the folder's own environment
$Py = Find-Python
if (-not $Py) {
  Say 'Python 3 is not installed. Installing it with winget (it may ask you to accept its terms) ...' Yellow
  try { winget install -e --id Python.Python.3.12 --scope user } catch {
    Say 'winget is not available. Install Python 3.12 from https://www.python.org/downloads/ and run this again.' Red; return
  }
  $Py = Find-Python
  if (-not $Py) { Say 'Python was installed. Close this window, open a new PowerShell and run the command again.' Red; return }
}
if (-not (Test-Path "$Dir\.venv\Scripts\python.exe")) {
  Say "Creating the Python environment with $Py ..."
  & $Py -m venv "$Dir\.venv"
  if ($LASTEXITCODE -ne 0) { Say 'Could not create the Python environment.' Red; return }
}
$VPy = "$Dir\.venv\Scripts\python.exe"
$VPyw = "$Dir\.venv\Scripts\pythonw.exe"
Say "Installing Google's YouTube API libraries ..."
& $VPy -m pip install --upgrade --quiet --disable-pip-version-check google-api-python-client google-auth-oauthlib google-auth-httplib2
if ($LASTEXITCODE -ne 0) { Say 'Installing the libraries failed (see above). Check the internet and run this again.' Red; return }
Say "Installing the video maker's libraries (voice, animation, sound; a few minutes the first time) ..."
& $VPy -m pip install --upgrade --quiet --disable-pip-version-check kokoro-onnx==0.6.1 onnxruntime soundfile numpy scipy playwright pillow imageio-ffmpeg
if ($LASTEXITCODE -ne 0) { Say 'Installing the maker libraries failed (see above). Check the internet and run this again.' Red; return }
$browsers = @("$env:ProgramFiles\Google\Chrome\Application\chrome.exe", "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
  "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe", "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe", "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe")
if (-not ($browsers | Where-Object { $_ -and (Test-Path $_) })) {
  Say 'No Chrome or Edge found: getting a browser for the animation ...'
  & $VPy -m playwright install chromium
}

# 2. The maker and the uploader (they keep themselves up to date from GitHub afterwards)
Invoke-WebRequest -UseBasicParsing -Uri "$Repo/publish/pc/ts_publish.py" -OutFile "$Dir\ts_publish.py"
Invoke-WebRequest -UseBasicParsing -Uri "$Repo/publish/pc/ts_make.py" -OutFile "$Dir\ts_make.py"

# 3. The Google API key: the same one Guess It in 3 uses
if (-not (Test-Path "$Dir\client_secret.json")) {
  foreach ($src in @("$Dir\..\GuessItIn3\client_secret.json", "$Dir\..\CosmosByNumbers\client_secret.json", 'F:\CosmosByNumbers\GuessItIn3\client_secret.json')) {
    if ((-not (Test-Path "$Dir\client_secret.json")) -and (Test-Path $src)) { Copy-Item $src "$Dir\client_secret.json"; Say "Copied the Google API key from $src" }
  }
}
if (-not (Test-Path "$Dir\client_secret.json")) { Say "client_secret.json not found. Copy it from your Guess It in 3 folder into $Dir and run this again." Red; return }

# 4. Double-click files, like Guess It in 3
$bats = @{
  'Upload Now.bat'          = "@echo off`r`ncd /d `"%~dp0`"`r`ntitle Techsplained - upload now`r`n`".venv\Scripts\python.exe`" ts_publish.py run --pause`r`n"
  'Connect YouTube.bat'     = "@echo off`r`ncd /d `"%~dp0`"`r`ntitle Techsplained - connect YouTube`r`necho A browser opens. Sign in with the Google account that owns the channel,`r`necho pick the TECHSPLAINED channel and allow access.`r`n`".venv\Scripts\python.exe`" ts_publish.py connect --pause`r`n"
  'Check.bat'               = "@echo off`r`ncd /d `"%~dp0`"`r`ntitle Techsplained - check`r`n`".venv\Scripts\python.exe`" ts_publish.py check`r`n`".venv\Scripts\python.exe`" ts_make.py check --pause`r`n"
  'Make Videos Now.bat'     = "@echo off`r`ncd /d `"%~dp0`"`r`ntitle Techsplained - make videos now`r`necho Making the videos for the next 2 days (a few minutes each) ...`r`n`".venv\Scripts\python.exe`" ts_make.py run --pause`r`n"
  'tools\Connect YouTube (Claude browser).bat' = "@echo off`r`ncd /d `"%~dp0..`"`r`ntitle Connect YouTube - finish signing in in the Claude app`r`n`".venv\Scripts\python.exe`" -u ts_publish.py connect --claude-browser`r`ntimeout /t 20 >nul`r`n"
}
foreach ($name in $bats.Keys) { [IO.File]::WriteAllText((Join-Path $Dir $name), $bats[$name], (New-Object Text.ASCIIEncoding)) }

# 5. Task Scheduler: every hour at :10 while you are signed in to Windows, no window (quiet when nothing is waiting)
$action = New-ScheduledTaskAction -Execute $VPyw -Argument "`"$Dir\ts_publish.py`" run" -WorkingDirectory $Dir
$trigger = New-ScheduledTaskTrigger -Daily -At '00:10'
$trigger.Repetition = (New-ScheduledTaskTrigger -Once -At '00:10' -RepetitionInterval (New-TimeSpan -Hours 1) -RepetitionDuration (New-TimeSpan -Hours 23 -Minutes 55)).Repetition
$logon = New-ScheduledTaskTrigger -AtLogOn -User "$env:USERDOMAIN\$env:USERNAME"
$logon.Delay = 'PT1M'  # also as soon as the PC is turned on
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -ExecutionTimeLimit (New-TimeSpan -Hours 2) -MultipleInstances IgnoreNew
Register-ScheduledTask -TaskName $TaskName -Action $action -Trigger @($trigger, $logon) -Settings $settings -Force `
  -Description 'Uploads and schedules Techsplained videos with the YouTube API (ts_publish.py). Quiet when nothing is waiting.' | Out-Null
Say "Task Scheduler: '$TaskName' runs every hour at :10."

# 5b. The maker: every 4 hours from 09:40 and 3 minutes after the PC starts, at low priority (it only works
# when the next 2 days still need videos)
$MakeTask = 'Techsplained - make'
$mAction = New-ScheduledTaskAction -Execute $VPyw -Argument "`"$Dir\ts_make.py`" run" -WorkingDirectory $Dir
$mDaily = New-ScheduledTaskTrigger -Daily -At '09:40'
$mDaily.Repetition = (New-ScheduledTaskTrigger -Once -At '09:40' -RepetitionInterval (New-TimeSpan -Hours 4) -RepetitionDuration (New-TimeSpan -Hours 23 -Minutes 55)).Repetition
$mLogon = New-ScheduledTaskTrigger -AtLogOn -User "$env:USERDOMAIN\$env:USERNAME"
$mLogon.Delay = 'PT3M'
$mSettings = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -ExecutionTimeLimit (New-TimeSpan -Hours 8) -MultipleInstances IgnoreNew -Priority 7
Register-ScheduledTask -TaskName $MakeTask -Action $mAction -Trigger @($mDaily, $mLogon) -Settings $mSettings -Force `
  -Description 'Makes the next Techsplained videos on this PC from the plan (ts_make.py, no Claude). Quiet when the next 2 days are ready.' | Out-Null
Say "Task Scheduler: '$MakeTask' runs every 4 hours and when the PC starts."
& $VPy "$Dir\ts_make.py" check

# 6. Connect the channel once (skipped when it is already connected)
& $VPy "$Dir\ts_publish.py" check | Out-Null
if ($LASTEXITCODE -ne 0) {
  if ($env:TS_CONNECT_CLAUDE) {  # set by Claude when it finishes the Google sign-in in the Claude app's browser
    Say "`nWaiting for the YouTube sign-in to be finished in the Claude app's browser panel (link: $Dir\logs\connect-url.txt) ..." Yellow
    & $VPy "$Dir\ts_publish.py" connect --claude-browser
  } else {
    Say "`nA browser opens now. Sign in with the Google account that owns the channel, pick TECHSPLAINED (not Guess It in 3 or Cosmos by Numbers) and allow access." Yellow
    & $VPy "$Dir\ts_publish.py" connect
  }
}
& $VPy "$Dir\ts_publish.py" check
if ($LASTEXITCODE -eq 0) {
  Say "`nAll set. The PC makes the next videos by itself and uploads them every hour." Green
  & $VPy "$Dir\ts_publish.py" run
} else {
  Say "`nSomething needs fixing (see above). Then double-click 'Connect YouTube.bat' in $Dir." Red
}
Start-ScheduledTask -TaskName $MakeTask
Say "The maker has started in the background: the first time it downloads the voice (about 350 MB) and then makes the next videos. Its log: $Dir\logs\maker.log" Green
}
