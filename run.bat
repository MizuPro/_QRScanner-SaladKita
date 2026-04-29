@echo off
echo =========================================
echo  Starting Salad Kita Development Servers
echo =========================================

echo.
echo Starting Backend Server...
start "Backend Server" cmd /k "cd backend && npm run dev"

echo Starting Frontend Server...
start "Frontend Server" cmd /k "cd frontend && npm run dev"

echo.
echo Server sedang berjalan di dua window terminal yang baru terbuka.
echo Biarkan window tersebut tetap terbuka selama proses development.
echo.
pause
