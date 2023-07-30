import { SystemEvents, MSFS_API } from "msfs-simconnect-api-wrapper";

const api = new MSFS_API();

export const simStatus = {
  status: false,
  setStatus(newStatus: boolean) {
    simStatus.status = newStatus;
  },
};
