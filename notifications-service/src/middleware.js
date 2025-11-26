export const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS, PUT, DELETE",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Content-Type": "application/json"
};

export const handleCorsPreFlight = (req) => {
  if (req.method === "OPTIONS") {
    return {
      status: 200,
      headers: corsHeaders,
      body: ""
    };
  }
  return null;
};

export const errorResponse = (status, message, details = {}) => {
  return {
    status,
    headers: corsHeaders,
    jsonBody: {
      error: message,
      ...details
    }
  };
};

export const successResponse = (data, status = 200) => {
  return {
    status,
    headers: corsHeaders,
    jsonBody: data
  };
};

export const validateJsonBody = (req) => {
  try {
    return req.body ? typeof req.body === 'string' ? JSON.parse(req.body) : req.body : {};
  } catch (error) {
    return null;
  }
};
