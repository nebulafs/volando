/* eslint-disable @typescript-eslint/no-explicit-any */
// import { SystemEvents, MSFS_API } from "msfs-simconnect-api-wrapper";

// const api = new MSFS_API();

// export const simStatus = {
//   status: false,
//   setStatus(newStatus: boolean) {
//     simStatus.status = newStatus;
//   },
// };

// export const simStatus = () => {
//   return "status";
//   // return api.get("SIM ON GROUND");
// };

interface AircraftData {
  data: null | Record<string, any>;
  setData: (arg: any) => void;
}

export const aircraftData: AircraftData = {
  data: null,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setData(newData: any) {
    aircraftData.data = newData;
  },
};
