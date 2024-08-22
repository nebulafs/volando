import { app } from 'electron';
import fs from 'fs';
import path from 'path';

export function logToFile(message: string) {
  // const logPath = path.join(__dirname, 'log.txt');
  const logPath = path.join(app.getPath('userData'), 'log.txt');

  const timestamp = new Date().toISOString();
  const logMessage = `${timestamp} - ${message}\n`;

  fs.appendFile(logPath, logMessage, (err) => {
    if (err) {
      console.error('Failed to write to log file:', err);
    } else {
      console.log('Log written to file');
    }
  });
}
