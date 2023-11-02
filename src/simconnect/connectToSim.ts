import { MSFS_API } from 'msfs-simconnect-api-wrapper';
import { stateService } from './state';
import { radiansToDegrees } from '../helpers/radians';
import { recordStartValues } from '../helpers/storeValues';

const api = new MSFS_API();
let simValues: any = {};
let recording = false;

export function tryConnect() {
  api.connect({
    retries: Infinity,
    retryInterval: 5,
    autoReconnect: true,
    onConnect: connectToSim,
    onRetry: (_retries: number, interval: number) => {
      stateService.send('LOST');
      console.log(`Connection failed: retrying in ${interval} seconds.`);
    },
  });
}

export const getSimValues = () => simValues;
export const getSimStatus = () => stateService.getSnapshot().value;

async function connectToSim() {
  stateService.send('CONNECT');

  // api.addDataDefinitions('E:ZULU_TIME', 'TIME');

  // const simOff = api.on(SystemEvents.SIM, (event: any) => {
  //   // console.log(`sim status`);
  //   // returns 1 if connected, 0 if not running
  //   // console.log('status > ', event);
  // });

  const valuesOff = api.schedule(
    (values: any) => {
      const currentValue = stateService.getSnapshot().value;
      // console.log('current state > ', currentValue);
      const {
        CAMERA_STATE,
        ZULU_TIME,
        BRAKE_PARKING_POSITION,
        PLANE_TOUCHDOWN_LATITUDE,
        PLANE_LONGITUDE,
        PLANE_LATITUDE,
      } = values;

      if (currentValue !== 'ready') {
        if (CAMERA_STATE === 2 || CAMERA_STATE === 4) {
          stateService.send('READY');
          // simValues = values;
        }
      }

      if (currentValue === 'ready') {
        if (CAMERA_STATE !== 2 && CAMERA_STATE !== 4) {
          stateService.send('STOP');
        }
        // console.log('values > ', values);
        // assign the vlues
        // simValues = values;
      }

      // record the initial values
      if (currentValue === 'recording' && !recording) {
        recording = true;
        recordStartValues(values);
      }

      // set as landed and ready to report pirep
      if (
        currentValue === 'recording' &&
        PLANE_TOUCHDOWN_LATITUDE !== 0 &&
        BRAKE_PARKING_POSITION === 1
      ) {
        stateService.send('LAND');
      }
      // console.log(values);
      // console.log(ZULU_TIME / 60 / 60);

      simValues = values;
      // console.log(simValues);

      // mainWindow.webContents.send('sendValues', values);
      // console.log('lat > ', radiansToDegrees(PLANE_LATITUDE));
      // console.log('long > ', radiansToDegrees(PLANE_LONGITUDE));
    },
    1000,
    'CAMERA_STATE',
    'ATC MODEL',
    'PLANE_LATITUDE',
    'PLANE_LONGITUDE',
    'GPS GROUND SPEED',
    'GPS POSITION LAT',
    'GPS POSITION LON',
    'PLANE TOUCHDOWN LATITUDE',
    'PLANE TOUCHDOWN LONGITUDE',
    'SIM ON GROUND',
    // 'GENERAL ENG ELAPSED TIME:1',
    'BRAKE PARKING POSITION',
    'FUEL TOTAL QUANTITY WEIGHT',
    'TITLE',
    // 'IS USER SIM',
    // 'PLANE IN PARKING STATE',
    'ZULU TIME'
    // 'ABSOLUTE TIME',
    // 'ZULU DAY OF WEEK'
    // 'ZULU DAY OF MONTH',
    // 'ZULU MONTH OF YEAR',
    // 'ZULU DAY OF YEAR',
    // 'ZULU YEAR',
    // 'ZULU SUNRISE TIME',
    // 'ZULU SUNSET TIME',
    // 'LOCAL TIME',
    // 'LOCAL DAY OF WEEK',
    // 'LOCAL DAY OF MONTH',
    // 'LOCAL MONTH OF YEAR',
    // 'LOCAL DAY OF YEAR',
    // 'LOCAL YEAR',
    // 'TIME ZONE OFFSET',
    // 'TIME OF DAY',
    // 'TOOLTIP UNITS',
    // 'UNITS OF MEASURE',
    // 'SIMULATION RATE',
    // 'SIMULATION TIME',
    // 'SIMULATION DELTA TIME',
    // 'IS IN VR'
  );
}
