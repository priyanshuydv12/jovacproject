#!/bin/bash

set -e

echo "Setting up serverless microservices project..."
echo "Installing frontend dependencies..."
cd frontend
npm ci
cd ..

echo "Installing users-service dependencies..."
cd users-service
npm ci
cd ..

echo "Installing orders-service dependencies..."
cd orders-service
npm ci
cd ..

echo "Installing notifications-service dependencies..."
cd notifications-service
npm ci
cd ..

echo "Creating .env files for local development..."
if [ ! -f "frontend/.env.local" ]; then
  cp frontend/.env.development frontend/.env.local
fi

echo "Setup completed successfully!"
echo ""
echo "To start developing locally:"
echo "  Terminal 1: npm start (in frontend/)"
echo "  Terminal 2: func start (in users-service/)"
echo "  Terminal 3: func start (in orders-service/)"
echo "  Terminal 4: func start (in notifications-service/)"
echo ""
echo "Or use: npm start to run all services in parallel"
