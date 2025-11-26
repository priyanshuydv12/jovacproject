Write-Host "Setting up serverless microservices project..."

Write-Host "Installing frontend dependencies..."
Push-Location frontend
npm ci
Pop-Location

Write-Host "Installing users-service dependencies..."
Push-Location users-service
npm ci
Pop-Location

Write-Host "Installing orders-service dependencies..."
Push-Location orders-service
npm ci
Pop-Location

Write-Host "Installing notifications-service dependencies..."
Push-Location notifications-service
npm ci
Pop-Location

Write-Host "Creating .env files for local development..."
if (-not (Test-Path "frontend/.env.local")) {
  Copy-Item "frontend/.env.development" "frontend/.env.local"
}

Write-Host "Setup completed successfully!"
Write-Host ""
Write-Host "To start developing locally:"
Write-Host "  Terminal 1: npm start (in frontend/)"
Write-Host "  Terminal 2: func start (in users-service/)"
Write-Host "  Terminal 3: func start (in orders-service/)"
Write-Host "  Terminal 4: func start (in notifications-service/)"
Write-Host ""
Write-Host "Or use: npm start to run all services in parallel"
