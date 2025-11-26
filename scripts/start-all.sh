#!/bin/bash

echo "Starting Serverless Microservices..."
echo "======================================"

export FUNCTIONS_WORKER_RUNTIME=node
export AzureWebJobsStorage=UseDevelopmentStorage=true

trap 'kill $(jobs -p)' EXIT

echo "Starting Frontend..."
cd frontend
npm install > /dev/null 2>&1
npm start &
FRONTEND_PID=$!
sleep 3

echo "Starting Users Service..."
cd ../users-service
npm install > /dev/null 2>&1
func start --port 7071 &
USERS_PID=$!
sleep 3

echo "Starting Orders Service..."
cd ../orders-service
npm install > /dev/null 2>&1
func start --port 7072 &
ORDERS_PID=$!
sleep 3

echo "Starting Notifications Service..."
cd ../notifications-service
npm install > /dev/null 2>&1
func start --port 7073 &
NOTIFICATIONS_PID=$!
sleep 3

echo ""
echo "======================================"
echo "All services started successfully!"
echo "======================================"
echo ""
echo "Frontend:         http://localhost:3000"
echo "Users API:        http://localhost:7071/api/users"
echo "Orders API:       http://localhost:7072/api/orders"
echo "Notifications:    http://localhost:7073/api/notify"
echo ""
echo "Press Ctrl+C to stop all services"
echo "======================================"

wait
