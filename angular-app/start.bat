@echo off
setlocal

cd /d "%~dp0"

echo Zaganjam Node REST API na http://localhost:3001
start "Cmrlji API" cmd /k "npm run api"

ping 127.0.0.1 -n 3 >nul

echo Zaganjam Angular aplikacijo na http://localhost:4200
start "Cmrlji Angular" cmd /k "npm start"

ping 127.0.0.1 -n 8 >nul
start "" "http://localhost:4200"

echo.
echo Oba streznika sta zagnana.
echo To okno lahko zapres; API in Angular ostaneta odprta v novih oknih.
