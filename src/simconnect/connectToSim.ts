import { MSFS_API, MSFS_NOT_CONNECTED } from 'msfs-simconnect-api-wrapper';
import { stateService } from './state';
import { SimValues } from '@/front/types/simconnect';

export const api = new MSFS_API();

let simValues: SimValues = {};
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
    retryInterval: 10,
    autoReconnect: true,
    onConnect: connectToSim,
    onRetry: (retries: number, interval: number) => {
      stateService.send('LOST');
      console.log(
        `Connection attempt ${retries} failed: retrying in ${interval} seconds.`
      );
    },
    onError: (error: Error) => {
      console.error('SimConnect error:', error);
      stateService.send('LOST');
    },
  });
}

export const getSimValues = (): SimValues => simValues;
export const getSimStatus = () => stateService.getSnapshot().value;

async function connectToSim() {
  console.log('Attempting to schedule SimConnect value updates...');
  stateService.send('CONNECT');

  try {
    const valuesOff = api.schedule(
      (values: SimValues) => {
        // console.log('Callback executed - received sim values'); // Debug log
        const currentValue = stateService.getSnapshot().value;
        // console.log('Current state in callback:', currentValue); // Debug log
        const {
          CAMERA_STATE,
          BRAKE_PARKING_POSITION,
          PLANE_TOUCHDOWN_LATITUDE,
          CRASH_FLAG,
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
          ZULU_TIME,
          ZULU_DAY_OF_MONTH,
          ZULU_MONTH_OF_YEAR,
          ZULU_YEAR,
          ATC_MODEL,
          FUEL_TOTAL_QUANTITY_WEIGHT,
        } = values;

        // console.log('Camera state:', CAMERA_STATE, 'ATC Model:', ATC_MODEL); // Debug log

        if (currentValue !== 'ready') {
          // Consider cockpit views as valid for transition to 'ready'
          // 0: External, 1: Normal cockpit, 2: Forward-looking cockpit, 3: Chase, 4: Virtual cockpit
          // We accept more cockpit-like views: 2 (forward-looking), 4 (virtual cockpit)
          if (CAMERA_STATE === 2 || CAMERA_STATE === 4) {
            stateService.send('READY');
            console.log('atc >', ATC_MODEL, 'camera state:', CAMERA_STATE);
            // setFuelOnStart();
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
          // Only send STOP if we're in recording state and camera is not in cockpit view
          // Don't automatically stop just because camera view changed when we're just ready but not recording yet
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
      1500,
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
      // 'ABSOLUTE TIME',
      // 'ZULU DAY OF WEEK'
      // 'ZULU DAY OF YEAR',
      // 'ZULU SUNRISE TIME',
      // 'ZULU SUNSET TIME',
      'CRASH_FLAG',
      'ZULU TIME',
      'ZULU DAY OF MONTH',
      'ZULU MONTH OF YEAR',
      'ZULU YEAR',
      'LOCAL TIME', // Keep for other potential uses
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
    console.log('SimConnect scheduling successful');
  } catch {
    console.log('can not schedule');
  }
}
