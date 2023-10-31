import { BrowserWindow } from 'electron';
import { tryConnect } from './connectToSim';

export function simConnect(mainWindow: BrowserWindow) {
  tryConnect(mainWindow);
}
