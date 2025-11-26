$ErrorActionPreference = "Stop"

Write-Host "Starting Serverless Microservices..."
Write-Host "======================================"

$env:FUNCTIONS_WORKER_RUNTIME = "node"
$env:AzureWebJobsStorage = "UseDevelopmentStorage=true"

Write-Host "Starting Frontend..."
Push-Location frontend
npm install 2>&1 | Out-Null
Start-Process -FilePath "cmd.exe" -ArgumentList "/c npm run dev" -NoNewWindow
Start-Sleep -Seconds 3
Pop-Location

Write-Host "Starting Users Service..."
Push-Location users-service
npm install 2>&1 | Out-Null
Start-Process -FilePath "cmd.exe" -ArgumentList "/c func start --port 7071" -NoNewWindow
Start-Sleep -Seconds 3
Pop-Location

Write-Host "Starting Orders Service..."
Push-Location orders-service
npm install 2>&1 | Out-Null
Start-Process -FilePath "cmd.exe" -ArgumentList "/c func start --port 7072" -NoNewWindow
Start-Sleep -Seconds 3
Pop-Location

Write-Host "Starting Notifications Service..."
Push-Location notifications-service
npm install 2>&1 | Out-Null
Start-Process -FilePath "cmd.exe" -ArgumentList "/c func start --port 7073" -NoNewWindow
Start-Sleep -Seconds 3
Pop-Location

Write-Host ""
Write-Host "======================================"
Write-Host "All services started successfully!"
Write-Host "======================================"
Write-Host ""
Write-Host "Frontend:         http://localhost:3000"
Write-Host "Users API:        http://localhost:7071/api/users"
Write-Host "Orders API:       http://localhost:7072/api/orders"
Write-Host "Notifications:    http://localhost:7073/api/notify"
Write-Host ""
Write-Host "Press Ctrl+C to stop all services"
Write-Host "======================================"

Read-Host "Press Enter to exit"
