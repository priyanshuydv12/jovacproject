export const createLogger = (serviceName) => {
  return {
    info: (message, data) => {
      console.log(`[${serviceName}] INFO: ${message}`, data || '');
    },
    error: (message, error) => {
      console.error(`[${serviceName}] ERROR: ${message}`, error || '');
    },
    warn: (message, data) => {
      console.warn(`[${serviceName}] WARN: ${message}`, data || '');
    },
    debug: (message, data) => {
      if (process.env.DEBUG) {
        console.debug(`[${serviceName}] DEBUG: ${message}`, data || '');
      }
    }
  };
};
