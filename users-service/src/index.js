import { createLogger } from './logger.js';

const logger = createLogger('UsersService');

let users = [
  { id: 1, name: "John Doe", email: "john@example.com", role: "Admin", status: "Active", joinDate: "2024-01-15" },
  { id: 2, name: "Jane Smith", email: "jane@example.com", role: "User", status: "Active", joinDate: "2024-02-20" },
  { id: 3, name: "Alice Johnson", email: "alice@example.com", role: "Manager", status: "Active", joinDate: "2024-03-10" },
  { id: 4, name: "Bob Wilson", email: "bob@example.com", role: "User", status: "Inactive", joinDate: "2024-04-05" },
  { id: 5, name: "Carol White", email: "carol@example.com", role: "User", status: "Active", joinDate: "2024-05-12" }
];

export default async function (context, req) {
  logger.info('Users Service Called', { method: req.method });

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
    logger.info('Returning users list', { count: users.length });
    return {
      status: 200,
      headers: corsHeaders,
      body: JSON.stringify({ users, total: users.length })
    };
  }

  if (req.method === "POST") {
    const body = req.body || {};
    
    if (!body.name || !body.email) {
      logger.warn('Invalid user data', { body });
      return {
        status: 400,
        headers: corsHeaders,
        body: JSON.stringify({ error: "Name and email are required" })
      };
    }

    const newUser = {
      id: Math.max(...users.map(u => u.id), 0) + 1,
      name: body.name,
      email: body.email,
      role: body.role || "User",
      status: body.status || "Active",
      joinDate: new Date().toISOString().split('T')[0]
    };

    users.push(newUser);
    logger.info('User created', { user: newUser });
    return {
      status: 201,
      headers: corsHeaders,
      body: JSON.stringify({
        message: "User created successfully",
        user: newUser,
        total: users.length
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
