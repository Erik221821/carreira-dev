@echo off
rem Abre o aplicativo; se ele nao estiver instalado, abre no navegador
if exist "%LOCALAPPDATA%\Programs\Carreira Dev\Carreira Dev.exe" (start "" "%LOCALAPPDATA%\Programs\Carreira Dev\Carreira Dev.exe") else (start "" "%~dp0index.html")
