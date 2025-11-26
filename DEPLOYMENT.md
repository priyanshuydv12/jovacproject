# Deployment guide

This file documents the CI/CD workflows and required repository secrets for deploying the frontend and microservices to Azure.

Required GitHub repository secrets
- `AZURE_CREDENTIALS` — JSON credentials for a service principal with contributor rights (used by `azure/login`). Create with:

  ```powershell
  az ad sp create-for-rbac --name "github-deploy-sp-$(Get-Random)" --role contributor --scopes /subscriptions/<SUBSCRIPTION_ID>/resourceGroups/<RESOURCE_GROUP> --sdk-auth
  ```

- `SWA_API_TOKEN` — Static Web Apps deployment token. When you create a Static Web App in the portal it creates a deployment token and populates a GitHub secret automatically. If you created the SWA manually, add the token here.
- `FUNC_USERS_APP_NAME`, `FUNC_ORDERS_APP_NAME`, `FUNC_NOTIFICATIONS_APP_NAME` — The names of the Function Apps in Azure (one per microservice). Store them as pipeline secrets.

How the workflows work
- `azure-static-web-apps.yml` builds `frontend/` and deploys using the Static Web Apps GitHub Action. It expects `SWA_API_TOKEN` to be configured.
- `deploy-functions.yml` builds each service, packages it to a zip, then deploys using `azure/functions-action`. It expects `AZURE_CREDENTIALS` and per-service `FUNC_*_APP_NAME` secrets.

Notes
- Adjust `output_location` in the static web app workflow if your frontend build outputs to a different folder (for example `build` or `public`).
- If you prefer one workflow per function app, split `deploy-functions.yml` into separate files.
- Consider restricting the service principal scope to only the resource group used for this app.

Next steps
- Create the Azure resources (resource group, storage account, Static Web App, Function Apps) or tell me preferred resource names and I can generate `az` CLI commands to create them.
