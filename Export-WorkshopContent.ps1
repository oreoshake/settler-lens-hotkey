<#
    Export-WorkshopContent.ps1

    Copies ONLY the files that make up the Civ VII mod (the payload that gets
    uploaded to the Steam Workshop) into a fresh timestamped folder on your
    Desktop. Skips repo/build scaffolding: .git, *.md (README/WORKSHOP),
    workshop_item.vdf, .gitignore/.gitattributes, and this script itself.

    Kept: settler-lens-hotkey.modinfo, config\, text\, ui\, preview.png

    Usage (from anywhere):
        powershell -ExecutionPolicy Bypass -File .\Export-WorkshopContent.ps1

    If Windows blocks the script, right-click > Properties > Unblock, or run
    the command above (the -ExecutionPolicy Bypass handles it).
#>

[CmdletBinding()]
param(
    # Source = the repo. Defaults to the folder this script lives in.
    [string]$Source = $PSScriptRoot,

    # Where to drop the clean copy. Defaults to your Desktop.
    [string]$DestRoot = [Environment]::GetFolderPath('Desktop')
)

$ErrorActionPreference = 'Stop'

if (-not $Source) { $Source = (Get-Location).Path }
$Source = (Resolve-Path $Source).Path

# Timestamped output folder so repeat runs never clobber each other.
$stamp   = Get-Date -Format 'yyyyMMdd-HHmmss'
$modName = Split-Path $Source -Leaf
$Dest    = Join-Path $DestRoot "$modName-workshop-$stamp"

Write-Host "Source: $Source"
Write-Host "Dest:   $Dest"
Write-Host ""

# --- What to leave out -------------------------------------------------------
# Directories excluded anywhere in the tree (robocopy /XD).
$excludeDirs = @('.git')

# Files excluded by name/pattern anywhere in the tree (robocopy /XF).
$excludeFiles = @(
    '*.md'                      # README.md, WORKSHOP.md
    'workshop_item.vdf'         # steamcmd build script, not mod content
    '.gitignore'
    '.gitattributes'
    '*.ps1'                     # this script (in case it lives in the repo)
)

# robocopy: /E copy subdirs incl. empty, /NFL /NDL quiet file/dir lists,
# /NJH no job header, /NP no per-file percentage.
$roboArgs = @($Source, $Dest, '/E', '/NFL', '/NDL', '/NJH', '/NP')
$roboArgs += '/XD'; $roboArgs += $excludeDirs
$roboArgs += '/XF'; $roboArgs += $excludeFiles

& robocopy @roboArgs | Out-Null

# robocopy exit codes 0-7 are success (8+ = error). Don't let 1/2/3 look like a failure.
if ($LASTEXITCODE -ge 8) {
    Write-Error "robocopy failed with exit code $LASTEXITCODE"
    exit $LASTEXITCODE
}

Write-Host "Done. Clean upload folder:"
Write-Host "  $Dest"
Write-Host ""
Write-Host "Contents:"
Get-ChildItem -Recurse -File $Dest |
    ForEach-Object { "  " + $_.FullName.Substring($Dest.Length + 1) } |
    Sort-Object

# Open it in Explorer.
Start-Process explorer.exe $Dest