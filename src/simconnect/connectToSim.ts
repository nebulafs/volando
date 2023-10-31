import { MSFS_API } from 'msfs-simconnect-api-wrapper';
import { stateService } from './state';
import { radiansToDegrees } from '../helpers/radians';

const api = new MSFS_API();
let simValues: any = {};

export function tryConnect() {
  api.connect({
    retries: Infinity,
    retryInterval: 5,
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
      const { CAMERA_STATE, PLANE_LONGITUDE, PLANE_LATITUDE } = values;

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

      console.log(values);

      simValues = values;
      // console.log(simValues);

      // mainWindow.webContents.send('sendValues', values);
      // console.log('lat > ', radiansToDegrees(PLANE_LATITUDE));
      // console.log('long > ', radiansToDegrees(PLANE_LONGITUDE));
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
    // 'E:ZULU TIME'
    // 'ELAPSED_SECONDS',
    // 'ZULU_HOUR',
    // 'E:ZULU_TIME'
    // 'ZULU_MINUTE'
  );
}
