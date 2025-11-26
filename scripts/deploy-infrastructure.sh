#!/bin/bash

set -e

RESOURCE_GROUP="${1:-serverless-microservices-rg}"
LOCATION="${2:-eastus}"
ENVIRONMENT="${3:-dev}"

echo "Creating Azure Resource Group: $RESOURCE_GROUP"
az group create --name "$RESOURCE_GROUP" --location "$LOCATION"

echo "Deploying infrastructure using Bicep template..."
az deployment group create \
  --resource-group "$RESOURCE_GROUP" \
  --template-file infra/main.bicep \
  --parameters infra/parameters.json \
  --parameters environmentName="$ENVIRONMENT"

echo "Retrieving deployment outputs..."
DEPLOYMENT_OUTPUT=$(az deployment group show \
  --resource-group "$RESOURCE_GROUP" \
  --name main \
  --query properties.outputs \
  --output json)

echo "Deployment completed successfully!"
echo "Outputs: $DEPLOYMENT_OUTPUT"
