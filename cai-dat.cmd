@echo off
rem Cai dat lan dau, hoac chay lai khi thieu gi do. Can mang va tai khoan GitHub cua bo me.
setlocal
set "NHA=%USERPROFILE%\OnThi10"
where git >nul 2>nul
if errorlevel 1 if not exist "%ProgramFiles%\Git\cmd\git.exe" (
  echo [1/3] Dang cai Git...
  winget install --id Git.Git -e --source winget --accept-package-agreements --accept-source-agreements
)
set "PATH=%PATH%;%ProgramFiles%\Git\cmd;%LOCALAPPDATA%\Programs\Git\cmd"
where git >nul 2>nul
if errorlevel 1 (
  echo Chua cai duoc Git. Tai tai https://git-scm.com/download/win , cai xong chay lai file nay.
  pause
  exit /b 1
)
if not exist "%NHA%\phanmem\.git" (
  echo [2/3] Dang tai phan mem. Neu hien cua so dang nhap GitHub thi dang nhap mot lan.
  mkdir "%NHA%" 2>nul
  git clone --branch main https://github.com/hoangduccn/onthi10 "%NHA%\phanmem"
  if errorlevel 1 (
    echo Chua tai duoc phan mem. Kiem tra mang va tai khoan GitHub roi chay lai.
    pause
    exit /b 1
  )
)
if not exist "%NHA%\phanmem\cong-cu\cap-nhat.ps1" git -C "%NHA%\phanmem" pull -q
if not exist "%NHA%\phanmem\cong-cu\cap-nhat.ps1" (
  echo Tren GitHub chua co phan mem. Vao Pull requests bam Merge truoc, roi chay lai file nay.
  pause
  exit /b 1
)
echo [3/3] Dang hoan tat...
powershell -NoProfile -ExecutionPolicy Bypass -File "%NHA%\phanmem\cong-cu\cap-nhat.ps1" -Viec cai
