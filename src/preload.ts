// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts

import { contextBridge, ipcRenderer } from 'electron';

const API = {
  simStatus: () => ipcRenderer.invoke('simStatus'),
  values: () => ipcRenderer.invoke('sendValues'),
};

contextBridge.exposeInMainWorld('api', API);
