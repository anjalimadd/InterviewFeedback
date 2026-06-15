const LOG_LEVELS = {
  error: 0,
  warn: 1,
  info: 2,
  debug: 3,
};

const currentLogLevel = LOG_LEVELS[process.env.LOG_LEVEL || 'info'];

const formatLog = (level, message, data = null) => {
  const timestamp = new Date().toISOString();
  const logEntry = {
    timestamp,
    level,
    message,
    ...(data && { data }),
  };
  return JSON.stringify(logEntry);
};

const logger = {
  error: (message, data) => {
    if (currentLogLevel >= LOG_LEVELS.error) {
      console.error(formatLog('error', message, data));
    }
  },
  warn: (message, data) => {
    if (currentLogLevel >= LOG_LEVELS.warn) {
      console.warn(formatLog('warn', message, data));
    }
  },
  info: (message, data) => {
    if (currentLogLevel >= LOG_LEVELS.info) {
      console.info(formatLog('info', message, data));
    }
  },
  debug: (message, data) => {
    if (currentLogLevel >= LOG_LEVELS.debug) {
      console.debug(formatLog('debug', message, data));
    }
  },
};

export default logger;
