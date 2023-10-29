// import {
//   FacilityListType,
//   ClientEventId,
//   open as openSim,
//   Protocol,
// } from "node-simconnect";
import { SystemEvents, MSFS_API } from 'msfs-simconnect-api-wrapper';
import { FacilityDataType } from 'node-simconnect/dist/enums/FacilityDataType';

// enum EVENTS {
//   AircraftLoaded = 0,
// }
const api = new MSFS_API();
// class MSFS {
//   connected = false;
//   planeModal = "";

//   get isConnected() {
//     return this.connected;
//   }
// }

export function tryConnect() {
  api.connect({
    retries: Infinity,
    retryInterval: 5,
    onConnect: connectToSim,
    onRetry: (_retries, interval) =>
      console.log(`Connection failed: retrying in ${interval} seconds.`),
  });
}

export const simStatus = () => {
  // return "status";
  return api.get('SIM ON GROUND');
};

async function connectToSim() {
  const pauseOff = api.on(SystemEvents.PAUSED, () => {
    pauseOff();
    console.log(`sim paused`);
  });

  const unpauseOff = api.on(SystemEvents.UNPAUSED, () => {
    unpauseOff();
    console.log(`sim unpaused`);
  });

  const { NEARBY_AIRPORTS } = await api.get(`NEARBY_AIRPORTS`);
  console.log(`${NEARBY_AIRPORTS.length} nearby airports`);

  try {
    const long = await api.get(`PLANE_LONGITUDE`);
    console.log(long);
    const { AUTOPILOT_AVAILABLE } = await api.get('AUTOPILOT AVAILABLE');
    console.log(
      'has autopilot? > ',
      AUTOPILOT_AVAILABLE === 1 ? 'true' : 'nope'
    );
    const { ATC_MODEL } = await api.get('ATC MODEL');
    console.log('atc model > ', ATC_MODEL);
  } catch (e) {
    console.log(e.message);
  }

  // try {
  //   const recv = await openSim("Volando", Protocol.KittyHawk);
  //   recv.handle.subscribeToSystemEvent(EVENTS.AircraftLoaded, "AircraftLoaded");
  //   recv.handle.subscribeToFacilitiesEx1(FacilityListType.AIRPORT, 0, 1);
  //   if (recv.recvOpen.applicationName) {
  //     simStatus.setStatus(true);
  //   }
  //   console.log("Connected to", recv.recvOpen.applicationName);
  //   let simIsQuitting = false;
  //   recv.handle.on("quit", () => {
  //     console.log("The simulator quit. Will try to reconnect.");
  //     simStatus.setStatus(false);
  //     recv.handle.close();
  //     connectToSim();
  //     simIsQuitting = true;
  //   });
  //   recv.handle.on("close", () => {
  //     if (!simIsQuitting) {
  //       // if we are not trying to reconnect already
  //       console.log("Connection closed unexpectedly. Will try to reconnect.");
  //       simStatus.setStatus(false);
  //       recv.handle.close();
  //       connectToSim();
  //     }
  //   });
  //   recv.handle.on("facilityData", (recvEvent) => {
  //     switch (recvEvent.type) {
  //       case FacilityDataType.AIRPORT:
  //         console.log(recvEvent.data);
  //     }
  //   });
  //   recv.handle.on("event", (recvEvent) => {
  //     switch (recvEvent.clientEventId) {
  //       case EVENTS.AircraftLoaded:
  //         console.log(recvEvent.data);
  //     }
  //   });
  // } catch (error) {
  //   console.error(error);
  //   simStatus.setStatus(false);
  //   setTimeout(connectToSim, 5000);
  // }
}
