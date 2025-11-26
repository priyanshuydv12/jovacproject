import { createLogger } from './logger.js';

const logger = createLogger('OrdersService');

let orders = [
  { id: 101, userId: 1, product: "Laptop", quantity: 1, amount: 999.99, status: "Delivered", date: "2025-11-15", shippingAddress: "123 Main St" },
  { id: 102, userId: 2, product: "Monitor", quantity: 1, amount: 299.99, status: "Processing", date: "2025-11-20", shippingAddress: "456 Oak Ave" },
  { id: 103, userId: 3, product: "Keyboard", quantity: 2, amount: 79.99, status: "Shipped", date: "2025-11-19", shippingAddress: "789 Pine Rd" },
  { id: 104, userId: 1, product: "Mouse", quantity: 3, amount: 29.99, status: "Delivered", date: "2025-11-18", shippingAddress: "123 Main St" },
  { id: 105, userId: 4, product: "Headphones", quantity: 1, amount: 149.99, status: "Pending", date: "2025-11-21", shippingAddress: "321 Elm St" },
  { id: 106, userId: 5, product: "USB Hub", quantity: 2, amount: 45.99, status: "Delivered", date: "2025-11-14", shippingAddress: "654 Birch Ln" }
];

export default async function (context, req) {
  logger.info('Orders Service Called', { method: req.method });

  const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Content-Type": "application/json"
  };

  if (req.method === "OPTIONS") {
    return {
      status: 200,
      headers: corsHeaders,
      body: ""
    };
  }

  if (req.method === "GET") {
    logger.info('Returning orders list', { count: orders.length });
    return {
      status: 200,
      headers: corsHeaders,
      body: JSON.stringify({ orders, total: orders.length })
    };
  }

  if (req.method === "POST") {
    const body = req.body || {};
    
    if (!body.userId || !body.product || !body.amount) {
      logger.warn('Invalid order data', { body });
      return {
        status: 400,
        headers: corsHeaders,
        body: JSON.stringify({ error: "UserId, product, and amount are required" })
      };
    }

    const newOrder = {
      id: Math.max(...orders.map(o => o.id), 100) + 1,
      userId: body.userId,
      product: body.product,
      quantity: body.quantity || 1,
      amount: body.amount,
      status: body.status || "Pending",
      date: new Date().toISOString().split('T')[0],
      shippingAddress: body.shippingAddress || "Not provided"
    };

    orders.push(newOrder);
    logger.info('Order created', { order: newOrder });
    return {
      status: 201,
      headers: corsHeaders,
      body: JSON.stringify({
        message: "Order created successfully",
        order: newOrder,
        total: orders.length
      })
    };
  }

  logger.warn('Method not allowed', { method: req.method });
  return {
    status: 405,
    headers: corsHeaders,
    body: JSON.stringify({ error: "Method Not Allowed" })
  };
}
