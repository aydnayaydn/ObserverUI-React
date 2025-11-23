@echo off
echo Installing ObserverUI Dependencies...
echo.

cd /d "%~dp0"

echo Checking Node.js and npm...
node --version
npm --version

echo.
echo Installing npm packages...
call npm install

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo Installation failed. Trying with --legacy-peer-deps flag...
    call npm install --legacy-peer-deps
)

echo.
echo Installation complete!
echo.
echo To run the development server:
echo   npm run dev
echo.
echo To build for production:
echo   npm run build
echo.
pause
