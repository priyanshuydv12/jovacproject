$ResourceGroup = $args[0] -or "serverless-microservices-rg"
$Location = $args[1] -or "eastus"
$Environment = $args[2] -or "dev"

Write-Host "Creating Azure Resource Group: $ResourceGroup"
az group create --name $ResourceGroup --location $Location

Write-Host "Deploying infrastructure using Bicep template..."
az deployment group create `
  --resource-group $ResourceGroup `
  --template-file infra/main.bicep `
  --parameters infra/parameters.json `
  --parameters environmentName=$Environment

Write-Host "Retrieving deployment outputs..."
$DeploymentOutput = az deployment group show `
  --resource-group $ResourceGroup `
  --name main `
  --query properties.outputs `
  --output json

Write-Host "Deployment completed successfully!"
Write-Host "Outputs: $DeploymentOutput"
