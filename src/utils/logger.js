import { createLogger, format, transports } from 'winston';
const { combine, timestamp, printf, colorize } = format;

export const logger = createLogger ({
  level: 'info',
  format: combine(
    timestamp(),
    printf(({ timestamp, level, message, correlationId }) => {
      const corrId = correlationId ? `[${correlationId}] ` : '';
      return `${timestamp} ${level.toUpperCase()} ${corrId} ${message}`;
    })
  ),
  transports: [
    new transports.Console({
      format: combine(
        colorize(),
        printf(({ timestamp, level, message }) => `${timestamp} [${level}]: ${message}`)
      )
    })
  ]
});