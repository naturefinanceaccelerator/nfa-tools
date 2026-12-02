@echo off
chcp 65001 >nul
setlocal EnableDelayedExpansion
cd /d "%~dp0"
title NFA toolbox - GitHub sync

rem ------------------------------------------------------------------
rem  Double-click to sync this folder with GitHub:
rem    this folder  <->  github.com/naturefinanceaccelerator/nfa-tools
rem  It saves your local changes, fetches changes made on GitHub
rem  (for example the weekly update), then uploads.
rem  The page https://naturefinanceaccelerator.github.io/nfa-tools/
rem  updates about two minutes later.
rem  First run: sets up Git, asks once for your GitHub e-mail,
rem  opens a browser window to sign in to GitHub.
rem  Same pattern as sync-github.bat in _NFA_Metadata.
rem ------------------------------------------------------------------

set "GH=https://github.com/naturefinanceaccelerator"
set "R=nfa-tools"

where git >nul 2>&1
if errorlevel 1 (
  echo Git is not installed. The download page opens now.
  echo Install it with the default options, then double-click this file again.
  start "" https://git-scm.com/download/win
  pause
  exit /b 1
)

git config --global user.name >nul 2>&1 || git config --global user.name "Matthias Häni"
git config --global user.email >nul 2>&1
if errorlevel 1 (
  set /p "MAIL=Your GitHub e-mail address: "
  git config --global user.email "!MAIL!"
)

for /f %%d in ('powershell -NoProfile -Command "Get-Date -Format yyyy-MM-dd_HH:mm"') do set "STAMP=%%d"

echo.
echo ===== %R%
if not exist ".git\" (
  git init -b main >nul
  git remote add origin %GH%/%R%.git
  echo   Git set up for %R%.
)
git config core.autocrlf false
git config core.safecrlf false
git add -A >nul 2>&1
git diff --cached --quiet
if errorlevel 1 (
  git commit -q -m "Update %STAMP%"
  echo   Changes saved.
) else (
  echo   No local changes.
)
git ls-remote --exit-code --heads origin main >nul 2>&1
if not errorlevel 1 (
  git pull -q --rebase -X theirs origin main >nul 2>&1
  if errorlevel 1 (
    echo   Could not merge changes made on GitHub. Nothing was overwritten.
    git rebase --abort >nul 2>&1
    pause
    exit /b 1
  )
  echo   Changes from GitHub fetched.
)
git push -q -u origin main >nul 2>&1
if errorlevel 1 (
  echo   Upload failed. Check that the repository %GH%/%R% exists and that you are signed in.
  pause
  exit /b 1
)
echo   Uploaded to %GH%/%R%
echo.
echo All done. The page updates on GitHub in about two minutes:
echo   https://naturefinanceaccelerator.github.io/nfa-tools/
echo.
echo First time only: GitHub - nfa-tools - Settings - Pages - Deploy from a branch - main, / (root).
pause
exit /b 0
