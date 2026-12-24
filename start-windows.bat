@echo off
setlocal
cd /d "%~dp0"

echo ======================================
echo  WeixiMD - WINDOWS STARTUP CHECK
echo ======================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js tidak ditemukan.
  echo Install Node.js versi 20 atau lebih baru, lalu buka terminal baru.
  exit /b 1
)

for /f "delims=" %%V in ('node --version 2^>nul') do set "NODE_VERSION=%%V"
node -e "process.exit(Number(process.versions.node.split('.')[0]) >= 20 ? 0 : 1)"
if errorlevel 1 (
  echo [ERROR] Versi Node.js saat ini %NODE_VERSION%. Bot memerlukan Node.js 20+.
  exit /b 1
)
echo [OK] Node.js %NODE_VERSION%

where npm.cmd >nul 2>nul
if errorlevel 1 (
  echo [ERROR] npm tidak ditemukan. Periksa instalasi Node.js.
  exit /b 1
)
for /f "delims=" %%V in ('call npm.cmd --version 2^>nul') do set "NPM_VERSION=%%V"
if not defined NPM_VERSION (
  echo [ERROR] npm tidak dapat dijalankan.
  exit /b 1
)
echo [OK] npm %NPM_VERSION%

set "PYTHON_FOUND="
where py.exe >nul 2>nul
if not errorlevel 1 (
  py -3 --version >nul 2>nul
  if not errorlevel 1 (
    for /f "delims=" %%V in ('py -3 --version 2^>^&1') do set "PYTHON_VERSION=%%V"
    set "PYTHON_FOUND=1"
  )
)
if not defined PYTHON_FOUND (
  where python.exe >nul 2>nul
  if not errorlevel 1 (
    python --version >nul 2>nul
    if not errorlevel 1 (
      for /f "delims=" %%V in ('python --version 2^>^&1') do set "PYTHON_VERSION=%%V"
      set "PYTHON_FOUND=1"
    )
  )
)
if defined PYTHON_FOUND (
  echo [OK] %PYTHON_VERSION% ^(opsional; hanya dibutuhkan jika modul native perlu dibangun^)
) else (
  echo [INFO] Python tidak ditemukan. Tidak wajib untuk menjalankan bot.
)

where ffmpeg.exe >nul 2>nul
if errorlevel 1 (
  echo [INFO] FFmpeg tidak ditemukan. Fitur pemrosesan audio/video tertentu mungkin tidak tersedia.
) else (
  echo [OK] FFmpeg ditemukan.
)

echo.
echo Memeriksa dependency produksi...
call npm.cmd ls --omit=dev --depth=0 --silent >nul 2>nul
if errorlevel 1 (
  echo [INFO] Sebagian dependency belum tersedia.
  choice /c YN /n /m "Install dependency produksi sekarang? [Y/N] "
  if errorlevel 2 (
    echo.
    echo Instalasi dibatalkan. Bot tidak dijalankan.
    exit /b 1
  )
  echo.
  echo Menggunakan cache npm bila tersedia. Dependency akan diunduh hanya jika diperlukan.
  call npm.cmd install --omit=dev --legacy-peer-deps --prefer-offline --no-audit --no-fund
  if errorlevel 1 (
    echo.
    echo [ERROR] Instalasi dependency gagal.
    exit /b 1
  )
)

echo.
echo Memulai WeixiMD...
node index.js
set "BOT_EXIT_CODE=%ERRORLEVEL%"
if not "%BOT_EXIT_CODE%"=="0" (
  echo.
  echo Bot berhenti dengan kode %BOT_EXIT_CODE%.
)
exit /b %BOT_EXIT_CODE%
