// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts

import { contextBridge, ipcRenderer } from 'electron';

const API = {
  simStatus: () => ipcRenderer.invoke('simStatus'),
  values: () => ipcRenderer.invoke('sendValues'),
  setIsAuth: (isAuth: boolean) => ipcRenderer.send('setIsAuth', isAuth),
  setAccessToken: (token: string) => ipcRenderer.send('setAccessToken', token),
  setRefreshToken: (token: string) =>
    ipcRenderer.send('setRefreshToken', token),
  setUserId: (id: string) => ipcRenderer.send('setUserId', id),
  getAuth: () => ipcRenderer.invoke('getAuth'),
  getApiToken: () => ipcRenderer.invoke('getApiToken'), // Added for secure API token access
  getBaseUrl: () => ipcRenderer.invoke('getBaseUrl'), // Added for secure base URL access
  flightRecord: () => ipcRenderer.invoke('flightRecord'),
  flightSubmit: () => ipcRenderer.invoke('flightSubmit'),
  flightComplete: () => ipcRenderer.invoke('flightComplete'),
  flightReset: () => ipcRenderer.invoke('flightReset'),
  clearStore: () => ipcRenderer.invoke('clearStore'),
  setFuelWeight: (fuel: number, typeEngines: string) => ipcRenderer.send('setFuelWeight', fuel, typeEngines),
  logToFile: (message: string) => ipcRenderer.send('logToFile', message),
  pinToTop: (status: boolean) => ipcRenderer.send('pinToTop', status),
  getAppVersion: () => ipcRenderer.invoke('getAppVersion'),
  // Window controls
  windowMinimize: () => ipcRenderer.send('window-minimize'),
  windowMaximize: () => ipcRenderer.send('window-maximize'),
  windowClose: () => ipcRenderer.send('window-close'),
};

contextBridge.exposeInMainWorld('api', API);
