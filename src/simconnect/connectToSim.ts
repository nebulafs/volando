import { MSFS_API, MSFS_NOT_CONNECTED } from 'msfs-simconnect-api-wrapper';
import { stateService } from './state';

export const api = new MSFS_API();

let simValues: any = {};
// Returns a Promise that resolves after "ms" Milliseconds
// const timer = (ms: number) => new Promise((res) => setTimeout(res, ms));

export async function tryConnect() {
  // check we are ready to connect
  // console.log(`Testing call prevention prior to connection`);

  // eslint-disable-next-line no-constant-condition
  // while (true) {
  //   const ready = await checkConnection();
  //   console.log('ready > ', ready);
  //   if (ready) break;
  //   await timer(5000);
  // }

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
  // eslint-disable-next-line no-constant-condition
  // while (true) {
  //   try {
  //     const { CAMERA_STATE: camera } = await api.get(`CAMERA_STATE`);
  //     console.log(camera);
  //     break;
  //   } catch (error) {
  //     console.log(error);
  //     console.log('waiting...');
  //     await timer(2000);
  //   }
  // }

  // await timer(10000);
  stateService.send('CONNECT');

  const valuesOff = api.schedule(
    (values: any) => {
      const currentValue = stateService.getSnapshot().value;
      // console.log('current state > ', currentValue);
      const {
        CAMERA_STATE,
        BRAKE_PARKING_POSITION,
        PLANE_TOUCHDOWN_LATITUDE,
        // LOCAL_TIME,
        // TIME_ZONE_OFFSET,
        ATC_MODEL,
        FUEL_TOTAL_QUANTITY_WEIGHT,
      } = values;

      // console.log('local, ', LOCAL_TIME);
      // console.log('offset, ', TIME_ZONE_OFFSET);

      if (currentValue !== 'ready') {
        if (CAMERA_STATE === 2 || CAMERA_STATE === 4) {
          stateService.send('READY');
          console.log('atc >', ATC_MODEL);
          console.log('atc >', FUEL_TOTAL_QUANTITY_WEIGHT);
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

      // set as landed and ready to report pirep
      if (
        currentValue === 'recording' &&
        PLANE_TOUCHDOWN_LATITUDE !== 0 &&
        BRAKE_PARKING_POSITION === 1
      ) {
        console.log(PLANE_TOUCHDOWN_LATITUDE);

        stateService.send('LAND');
      }
      // console.log(values);

      simValues = values;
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
    // 'ZULU TIME',
    // 'ABSOLUTE TIME',
    // 'ZULU DAY OF WEEK'
    // 'ZULU DAY OF MONTH',
    // 'ZULU MONTH OF YEAR',
    // 'ZULU DAY OF YEAR',
    // 'ZULU YEAR',
    // 'ZULU SUNRISE TIME',
    // 'ZULU SUNSET TIME',
    'LOCAL TIME',
    // 'LOCAL DAY OF WEEK',
    // 'LOCAL DAY OF MONTH',
    // 'LOCAL MONTH OF YEAR',
    // 'LOCAL DAY OF YEAR',
    // 'LOCAL YEAR',
    'TIME ZONE OFFSET'
    // 'TIME OF DAY',
    // 'TOOLTIP UNITS',
    // 'UNITS OF MEASURE',
    // 'SIMULATION RATE',
    // 'SIMULATION TIME',
    // 'SIMULATION DELTA TIME',
    // 'IS IN VR'
  );
}
