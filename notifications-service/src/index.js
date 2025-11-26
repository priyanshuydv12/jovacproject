import { createLogger } from './logger.js';

const logger = createLogger('NotificationsService');

let notifications = [
  { id: 1001, type: "order", message: "Your order #101 has been delivered", userId: 1, timestamp: "2025-11-21T05:00:00Z", read: true },
  { id: 1002, type: "user", message: "Welcome to our platform!", userId: 3, timestamp: "2025-11-20T10:30:00Z", read: true },
  { id: 1003, type: "order", message: "Order #102 is out for delivery", userId: 2, timestamp: "2025-11-21T04:15:00Z", read: false },
  { id: 1004, type: "system", message: "Maintenance scheduled for tonight", userId: 0, timestamp: "2025-11-21T03:45:00Z", read: true },
  { id: 1005, type: "order", message: "New order confirmation #106", userId: 5, timestamp: "2025-11-21T02:20:00Z", read: false }
];

export default async function (context, req) {
  logger.info('Notifications Service Called', { method: req.method });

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
    logger.info('Returning notifications list', { count: notifications.length });
    return {
      status: 200,
      headers: corsHeaders,
      body: JSON.stringify({ notifications, total: notifications.length })
    };
  }

  if (req.method === "POST") {
    const body = req.body || {};
    
    if (!body.message || !body.userId) {
      logger.warn('Invalid notification data', { body });
      return {
        status: 400,
        headers: corsHeaders,
        body: JSON.stringify({ error: "Message and userId are required" })
      };
    }

    const newNotification = {
      id: Math.max(...notifications.map(n => n.id), 1000) + 1,
      type: body.type || "general",
      message: body.message,
      userId: body.userId,
      timestamp: new Date().toISOString(),
      read: body.read || false
    };

    notifications.push(newNotification);
    logger.info('Notification created', { notification: newNotification });
    return {
      status: 201,
      headers: corsHeaders,
      body: JSON.stringify({
        message: "Notification sent successfully",
        notification: newNotification,
        total: notifications.length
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
