@echo off
echo ========================================
echo   Application de Gestion de Taches
echo ========================================
echo.

echo Installation des dependances...
echo.

echo Installation des dependances principales...
call npm install

echo.
echo Installation des dependances backend...
cd backend
call npm install
cd ..

echo.
echo Installation des dependances frontend...
cd frontend
call npm install
cd ..

echo.
echo ========================================
echo   Demarrage de l'application...
echo ========================================
echo.
echo Backend: http://localhost:3001
echo Frontend: http://localhost:5173
echo.
echo Appuyez sur Ctrl+C pour arreter
echo.

call npm run dev

pause 