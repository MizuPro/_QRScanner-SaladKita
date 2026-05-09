@echo off
setlocal EnableExtensions
pushd "%~dp0"

rem Isi dengan dev domain ngrok kamu kalau sudah punya, contoh:
rem set "NGROK_DOMAIN=namamu.ngrok-free.app"
set "NGROK_DOMAIN="

echo =========================================
echo  Starting Salad Kita Public Demo - ngrok
echo =========================================

where ngrok >nul 2>nul
if errorlevel 1 (
  echo.
  echo ERROR: ngrok belum terinstall atau belum ada di PATH.
  echo Install: https://ngrok.com/download
  echo Setelah itu login dan jalankan: ngrok config add-authtoken TOKEN_KAMU
  echo.
  pause
  exit /b 1
)

if not exist ".tunnel-logs" mkdir ".tunnel-logs"
del ".tunnel-logs\ngrok-tunnel.log" >nul 2>nul

echo.
if defined NGROK_DOMAIN (
  echo Starting ngrok tunnel dengan domain: %NGROK_DOMAIN%
  start "Salad Kita - ngrok Tunnel" powershell -NoExit -ExecutionPolicy Bypass -Command "& { ngrok http --url='%NGROK_DOMAIN%' 5173 2>&1 | Tee-Object -FilePath '%CD%\.tunnel-logs\ngrok-tunnel.log' }"
) else (
  echo Starting ngrok tunnel ke frontend localhost:5173...
  echo Catatan: jika URL yang muncul berubah-ubah, isi NGROK_DOMAIN di run.bat dengan dev domain ngrok kamu.
  start "Salad Kita - ngrok Tunnel" powershell -NoExit -ExecutionPolicy Bypass -Command "& { ngrok http 5173 2>&1 | Tee-Object -FilePath '%CD%\.tunnel-logs\ngrok-tunnel.log' }"
)

echo.
echo Menunggu URL public dari ngrok...
for /f "usebackq delims=" %%A in (`powershell -NoProfile -ExecutionPolicy Bypass -Command "$deadline=(Get-Date).AddSeconds(90); $url=$null; while((Get-Date) -lt $deadline -and -not $url){ if(Test-Path '.tunnel-logs\ngrok-tunnel.log'){ $match=Select-String -Path '.tunnel-logs\ngrok-tunnel.log' -Pattern 'https://[-a-zA-Z0-9.]+\.ngrok[-a-zA-Z0-9.]*' | Select-Object -First 1; if($match){ $url=$match.Matches[0].Value } }; Start-Sleep -Milliseconds 500 }; if($url){ $url } else { exit 1 }"`) do set "FRONTEND_PUBLIC_URL=%%A"

if not defined FRONTEND_PUBLIC_URL (
  echo.
  echo ERROR: Gagal mendapatkan URL ngrok.
  echo Cek window "Salad Kita - ngrok Tunnel".
  echo.
  pause
  exit /b 1
)

echo.
echo Starting Backend Server...
start "Salad Kita - Backend" cmd /k "cd /d ""%CD%\backend"" && set FRONTEND_URL=%FRONTEND_PUBLIC_URL%&& rtk npm run dev"

echo Starting Frontend Server...
start "Salad Kita - Frontend" cmd /k "cd /d ""%CD%\frontend"" && set VITE_API_URL=/api&& rtk npm run dev -- --host 0.0.0.0"

echo.
echo =========================================
echo  LINK DEMO PUBLIC
echo =========================================
echo %FRONTEND_PUBLIC_URL%
echo.
echo API juga lewat link yang sama:
echo %FRONTEND_PUBLIC_URL%/api/health
echo.
echo Untuk QR print, pastikan QR dibuat setelah script ini aktif.
echo QR akan memakai FRONTEND_URL:
echo %FRONTEND_PUBLIC_URL%
echo.
echo Biarkan semua window terminal tetap terbuka selama demo.
echo Kalau tunnel atau server ditutup, link public tidak bisa diakses.
echo.
pause
popd
