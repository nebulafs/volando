import {
  BrowserWindow,
  ipcMain,
  IpcMainEvent,
  IpcMainInvokeEvent,
  WebContents,
} from 'electron';

let mainWindow: BrowserWindow | null = null;

/**
 * Set the main window reference for validation
 */
export const setMainWindow = (window: BrowserWindow) => {
  mainWindow = window;
};

/**
 * Validate if the IPC sender is from our main window
 */
export const isValidSender = (webContents: WebContents): boolean => {
  if (mainWindow) {
    return webContents.id === mainWindow.webContents.id;
  }
  return false;
};

/**
 * Type for functions that handle IPC events
 */
type IpcHandler = (event: IpcMainInvokeEvent, ...args: any[]) => any | void;
type IpcEventHandler = (event: IpcMainEvent, ...args: any[]) => any | void;

/**
 * Wrap an IPC handler with sender validation
 * Throws error for unauthorized access
 */
export const withValidatedHandler = (handler: IpcHandler) => {
  return (event: IpcMainInvokeEvent, ...args: any[]) => {
    if (!isValidSender(event.sender)) {
      console.warn(`Unauthorized IPC access attempt to handler`);
      throw new Error('Unauthorized access');
    }
    return handler(event, ...args);
  };
};

/**
 * Wrap an IPC event handler with sender validation
 * Ignores unauthorized access attempts
 */
export const withValidatedEventHandler = (handler: IpcEventHandler) => {
  return (event: IpcMainEvent, ...args: any[]) => {
    if (!isValidSender(event.sender)) {
      console.warn(`Unauthorized IPC access attempt to event handler`);
      return; // Just ignore unauthorized attempts
    }
    return handler(event, ...args);
  };
};

/**
 * Register an IPC handler with sender validation (throws on unauthorized)
 */
export const registerValidatedHandler = (
  channel: string,
  handler: IpcHandler
) => {
  ipcMain.handle(channel, withValidatedHandler(handler));
};

/**
 * Register an IPC event handler with sender validation (ignores unauthorized)
 */
export const registerValidatedEvent = (
  channel: string,
  handler: IpcEventHandler
) => {
  ipcMain.on(channel, withValidatedEventHandler(handler));
};
