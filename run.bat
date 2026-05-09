@echo off
setlocal EnableExtensions
pushd "%~dp0"

echo =========================================
echo  Starting Salad Kita Public Demo
echo =========================================

where cloudflared >nul 2>nul
if errorlevel 1 (
  echo.
  echo ERROR: cloudflared belum terinstall atau belum ada di PATH.
  echo Download: https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/downloads/
  echo.
  pause
  exit /b 1
)

if not exist ".tunnel-logs" mkdir ".tunnel-logs"
del ".tunnel-logs\backend-tunnel.log" >nul 2>nul
del ".tunnel-logs\frontend-tunnel.log" >nul 2>nul

echo.
echo Starting Backend Tunnel...
start "Salad Kita - Backend Tunnel" powershell -NoExit -ExecutionPolicy Bypass -Command "& { cloudflared tunnel --url http://localhost:3000 2>&1 | Tee-Object -FilePath '%CD%\.tunnel-logs\backend-tunnel.log' }"

echo.
echo Menunggu URL public untuk backend...
for /f "usebackq delims=" %%A in (`powershell -NoProfile -ExecutionPolicy Bypass -Command "$deadline=(Get-Date).AddSeconds(90); $url=$null; while((Get-Date) -lt $deadline -and -not $url){ if(Test-Path '.tunnel-logs\backend-tunnel.log'){ $match=Select-String -Path '.tunnel-logs\backend-tunnel.log' -Pattern 'https://[-a-zA-Z0-9]+\.trycloudflare\.com' | Select-Object -First 1; if($match){ $url=$match.Matches[0].Value } }; Start-Sleep -Milliseconds 500 }; if($url){ $url } else { exit 1 }"`) do set "BACKEND_TUNNEL_URL=%%A"

if not defined BACKEND_TUNNEL_URL (
  echo.
  echo ERROR: Gagal mendapatkan URL tunnel backend.
  echo Cek window "Salad Kita - Backend Tunnel".
  echo.
  pause
  exit /b 1
)

set "VITE_API_URL=%BACKEND_TUNNEL_URL%/api"
echo Backend public API:
echo %VITE_API_URL%

echo Starting Frontend Server...
start "Salad Kita - Frontend" cmd /k "cd /d ""%CD%\frontend"" && set VITE_API_URL=%VITE_API_URL%&& rtk npm run dev -- --host 0.0.0.0"

echo Starting Frontend Tunnel...
start "Salad Kita - Frontend Tunnel" powershell -NoExit -ExecutionPolicy Bypass -Command "& { cloudflared tunnel --url http://localhost:5173 2>&1 | Tee-Object -FilePath '%CD%\.tunnel-logs\frontend-tunnel.log' }"

echo.
echo Menunggu URL public untuk frontend...
for /f "usebackq delims=" %%A in (`powershell -NoProfile -ExecutionPolicy Bypass -Command "$deadline=(Get-Date).AddSeconds(90); $url=$null; while((Get-Date) -lt $deadline -and -not $url){ if(Test-Path '.tunnel-logs\frontend-tunnel.log'){ $match=Select-String -Path '.tunnel-logs\frontend-tunnel.log' -Pattern 'https://[-a-zA-Z0-9]+\.trycloudflare\.com' | Select-Object -First 1; if($match){ $url=$match.Matches[0].Value } }; Start-Sleep -Milliseconds 500 }; if($url){ $url } else { exit 1 }"`) do set "FRONTEND_TUNNEL_URL=%%A"

echo.
if defined FRONTEND_TUNNEL_URL (
  set "FRONTEND_PUBLIC_URL=%FRONTEND_TUNNEL_URL%"
) else (
  set "FRONTEND_PUBLIC_URL=http://localhost:5173"
)

echo Starting Backend Server...
start "Salad Kita - Backend" cmd /k "cd /d ""%CD%\backend"" && set FRONTEND_URL=%FRONTEND_PUBLIC_URL%&& rtk npm run dev"

echo.
if defined FRONTEND_TUNNEL_URL (
  echo =========================================
  echo  LINK DEMO PUBLIC
  echo =========================================
  echo %FRONTEND_TUNNEL_URL%
  echo.
  echo Bagikan link di atas ke dosen dan mahasiswa.
) else (
  echo URL frontend belum terbaca otomatis.
  echo Cek window "Salad Kita - Frontend Tunnel" dan cari URL https://*.trycloudflare.com
)

echo.
echo Biarkan semua window terminal tetap terbuka selama demo.
echo Kalau window ini atau tunnel ditutup, link public tidak bisa diakses.
echo.
pause
popd
