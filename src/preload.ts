// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts

import { contextBridge, ipcRenderer } from 'electron';

const API = {
  // message: () => 'hola',
  // planeData: () => ipcRenderer.invoke('aircraftData'),
  simStatus: () => ipcRenderer.invoke('simStatus'),
  // values: (cb: (v: any) => void) => {
  //   ipcRenderer.on('sendValues', (event, v) => cb(v));
  // },
  values: () => ipcRenderer.invoke('sendValues'),
};

contextBridge.exposeInMainWorld('api', API);
