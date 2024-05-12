// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts

import { contextBridge, ipcRenderer } from 'electron';

const API = {
  simStatus: () => ipcRenderer.invoke('simStatus'),
  values: () => ipcRenderer.invoke('sendValues'),
  setIsAuth: (isAuth: boolean) => ipcRenderer.send('setIsAuth', isAuth),
  setToken: (token: string) => ipcRenderer.send('setToken', token),
  setRefreshToken: (token: string) =>
    ipcRenderer.send('setRefreshToken', token),
  getAuth: () => ipcRenderer.invoke('getAuth'),
  flightRecord: () => ipcRenderer.invoke('flightRecord'),
  flightSubmit: () => ipcRenderer.invoke('flightSubmit'),
  flightComplete: () => ipcRenderer.invoke('flightComplete'),
  flightReset: () => ipcRenderer.invoke('flightReset'),
  clearStore: () => ipcRenderer.invoke('clearStore'),
  // setFuelWeight: (fuel: number) => ipcRenderer.send('setFuelWeight', fuel),
};

contextBridge.exposeInMainWorld('api', API);
