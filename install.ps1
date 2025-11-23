# ObserverUI Setup Script
Write-Host "Installing ObserverUI Dependencies..." -ForegroundColor Cyan
Write-Host ""

# Change to script directory
Set-Location $PSScriptRoot

# Check Node.js and npm
Write-Host "Checking Node.js and npm..." -ForegroundColor Yellow
node --version
npm --version

Write-Host ""
Write-Host "Installing npm packages..." -ForegroundColor Yellow

# Try to install packages
try {
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Installation failed. Trying with --legacy-peer-deps flag..." -ForegroundColor Yellow
        npm install --legacy-peer-deps
    }
} catch {
    Write-Host "Error during installation: $_" -ForegroundColor Red
}

Write-Host ""
Write-Host "Installation complete!" -ForegroundColor Green
Write-Host ""
Write-Host "To run the development server:" -ForegroundColor Cyan
Write-Host "  npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "To build for production:" -ForegroundColor Cyan
Write-Host "  npm run build" -ForegroundColor White
Write-Host ""
