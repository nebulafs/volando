import { MSFS_API, MSFS_NOT_CONNECTED } from 'msfs-simconnect-api-wrapper';
import { stateService } from './state';
import { setFuelOnStart } from './setFuelOnStart';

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
// export const setFuelWeight = (fuel: number) =>
//   api.set('FUEL TOTAL QUANTITY WEIGHT', fuel);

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
        PLANE_TOUCHDOWN_NORMAL_VELOCITY,
        FUEL_TANK_LEFT_MAIN_CAPACITY,
        FUEL_TANK_LEFT_MAIN_QUANTITY,
        FUEL_TANK_RIGHT_MAIN_CAPACITY,
        FUEL_TANK_RIGHT_MAIN_QUANTITY,
        FUEL_TANK_LEFT_MAIN_LEVEL,
        FUEL_TANK_RIGHT_MAIN_LEVEL,
        FUEL_TANK_CENTER_LEVEL,
        FUEL_TANK_CENTER2_LEVEL,
        FUEL_TANK_CENTER3_LEVEL,
        FUEL_TANK_EXTERNAL1_LEVEL,
        FUEL_TANK_EXTERNAL2_LEVEL,
        FUEL_TANK_LEFT_AUX_LEVEL,
        FUEL_TANK_LEFT_TIP_LEVEL,
        FUEL_TANK_RIGHT_AUX_LEVEL,
        FUEL_TANK_RIGHT_TIP_LEVEL,
        // FUELSYSTEM_TANK_TOTAL_WEIGHT_1,
        FUELSYSTEM_TANK_WEIGHT_1,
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
          setFuelOnStart();
          // console.log('fuel  total tank 1 >', FUELSYSTEM_TANK_TOTAL_WEIGHT_1);
          // console.log('fuel left cap>', FUEL_TANK_LEFT_MAIN_CAPACITY); // data in gallons
          // console.log('fuel left quant >', FUEL_TANK_LEFT_MAIN_QUANTITY);
          // console.log('fuel left level >', FUEL_TANK_LEFT_MAIN_LEVEL);
          // console.log('fuel right cap>', FUEL_TANK_RIGHT_MAIN_CAPACITY);
          // console.log('fuel right quant >', FUEL_TANK_RIGHT_MAIN_QUANTITY);
          // console.log('fuel right level >', FUEL_TANK_RIGHT_MAIN_LEVEL);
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
    'PLANE TOUCHDOWN NORMAL VELOCITY',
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
    'FUEL TANK LEFT MAIN CAPACITY',
    'FUEL TANK LEFT MAIN QUANTITY',
    'FUEL TANK RIGHT MAIN CAPACITY',
    'FUEL TANK RIGHT MAIN QUANTITY',
    'FUEL TANK LEFT MAIN LEVEL',
    'FUEL TANK RIGHT MAIN LEVEL',
    'FUEL TANK CENTER LEVEL',
    'FUEL TANK CENTER2 LEVEL',
    'FUEL TANK CENTER3 LEVEL',
    'FUEL TANK EXTERNAL1 LEVEL',
    'FUEL TANK EXTERNAL2 LEVEL',
    'FUEL TANK LEFT AUX LEVEL',
    'FUEL TANK LEFT TIP LEVEL',
    'FUEL TANK RIGHT AUX LEVEL',
    'FUEL TANK RIGHT TIP LEVEL',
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
