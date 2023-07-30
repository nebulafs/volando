// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts

import { contextBridge, ipcRenderer } from "electron";

const API = {
  message: () => "hola",
  // planeData: (callback: any) =>
  //   ipcRenderer.on("aircraftData", (event, args = "none") => callback(args)),
  planeData: () => ipcRenderer.invoke("aircraftData"),
  simStatus: () => ipcRenderer.invoke("simStatus"),
};

contextBridge.exposeInMainWorld("api", API);
