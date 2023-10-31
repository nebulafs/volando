// import {
//   FacilityListType,
//   ClientEventId,
//   open as openSim,
//   Protocol,
// } from "node-simconnect";
import { SystemEvents, MSFS_API } from 'msfs-simconnect-api-wrapper';
import { FacilityDataType } from 'node-simconnect/dist/enums/FacilityDataType';
import { stateService } from './state';
import { radiansToDegrees } from '../helpers/radians';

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
    onRetry: (_retries, interval) => {
      stateService.send('LOST');
      console.log(`Connection failed: retrying in ${interval} seconds.`);
    },
  });
}

export const simStatus = () => {
  // return "status";
  return api.get('SIM ON GROUND');
};

async function connectToSim() {
  stateService.send('CONNECT');

  // const getPlaneModel = api.get('ATC MODEL');

  // const pauseOff = api.on(SystemEvents.PAUSED, () => {
  //   pauseOff();
  //   console.log(`sim paused`);
  // });

  // const unpauseOff = api.on(SystemEvents.UNPAUSED, () => {
  //   unpauseOff();
  //   console.log(`sim unpaused`);
  // });

  const simOff = api.on(SystemEvents.SIM, (event) => {
    console.log(`sim status`);
    // returns 1 if connected, 0 if not running
    console.log('status > ', event);
    // console.log(simOff.dwData);
    // console.log(simOff());
  });
  // const simStartOff = api.on(SystemEvents.SIM_START, () => {
  //   simStartOff();
  //   console.log(`sim starting`);
  // });
  // const pauseOff = api.on(SystemEvents.PAUSE_EX1, (evt) => {
  //   // simStartOff();
  //   /**
  //    * #define PAUSE_STATE_FLAG_OFF 0 // No Pause
  //    * #define PAUSE_STATE_FLAG_PAUSE 1 // "full" Pause (sim + traffic + etc...)
  //    * #define PAUSE_STATE_FLAG_PAUSE_WITH_SOUND 2 // FSX Legacy Pause (not used anymore)
  //    * #define PAUSE_STATE_FLAG_ACTIVE_PAUSE 4 // Pause was activated using the "Active Pause" Button
  //    * #define PAUSE_STATE_FLAG_SIM_PAUSE 8 // Pause the player sim but traffic, multi, etc... will still run
  //    */
  //   console.log('Pause state > ', evt);
  //   switch (evt) {
  //     case 8:
  //       break;
  //     case 0:
  //       stateService.send('READY');
  //       break;
  //     default:
  //       break;
  //   }
  // });

  // const loadedOff = api.on(SystemEvents.AIRCRAFT_LOADED, () => {
  //   stateService.send('READY');
  //   loadedOff();
  //   console.log('aircraft loaded');
  //   const ATC_MODEL = api.get('ATC MODEL');
  //   console.log('MODEL > ', ATC_MODEL);
  // });

  // doesn't work
  // const flightLoadedOff = api.on('FlightLoaded', (evt) => {
  //   stateService.send('READY');
  //   flightLoadedOff();
  //   console.log('aircraft loaded');
  //   console.log(evt);
  //   const ATC_MODEL = api.get('ATC MODEL');
  //   console.log('MODEL > ', ATC_MODEL);
  // });

  const valuesOff = api.schedule(
    (values) => {
      const currentValue = stateService.getSnapshot().value;
      console.log('current state > ', currentValue);
      const { CAMERA_STATE, PLANE_LONGITUDE, PLANE_LATITUDE } = values;
      if (currentValue !== 'ready') {
        if (CAMERA_STATE === 2 || CAMERA_STATE === 4) {
          stateService.send('READY');
        }
      }

      if (currentValue === 'ready') {
        if (CAMERA_STATE !== 2 && CAMERA_STATE !== 4) {
          stateService.send('STOP');
        }
      }

      console.log('camera status > ', values);
      console.log('lat > ', radiansToDegrees(PLANE_LATITUDE));
      console.log('long > ', radiansToDegrees(PLANE_LONGITUDE));
    },
    4000,
    'CAMERA_STATE',
    'ATC MODEL',
    'PLANE_LONGITUDE',
    'PLANE_LATITUDE',
    'GPS GROUND SPEED',
    'PLANE TOUCHDOWN LATITUDE',
    'PLANE TOUCHDOWN LONGITUDE',
    'SIM ON GROUND',
    'GENERAL ENG ELAPSED TIME:1',
    'BRAKE PARKING POSITION',
    'FUEL TOTAL QUANTITY WEIGHT',
    'TITLE',
    'IS USER SIM',
    'PLANE IN PARKING STATE'
    // 'ELAPSED_SECONDS',
    // 'ZULU_HOUR',
    // 'ZULU TIME'
    // 'ZULU_MINUTE'
  );

  // const { NEARBY_AIRPORTS } = await api.get(`NEARBY_AIRPORTS`);
  // console.log(`${NEARBY_AIRPORTS.length} nearby airports`);

  // try {
  //   const long = await api.get(`PLANE_LONGITUDE`, `ATC MODEL`);
  //   console.log(long);
  //   // const { AUTOPILOT_AVAILABLE } = await api.get('AUTOPILOT AVAILABLE');
  //   // console.log(
  //   //   'has autopilot? > ',
  //   //   AUTOPILOT_AVAILABLE === 1 ? 'true' : 'nope'
  //   // );
  //   // const { ATC_MODEL } = await api.get('ATC MODEL');
  //   // console.log('atc model > ', ATC_MODEL);
  // } catch (e) {
  //   console.log(e.message);
  // }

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
