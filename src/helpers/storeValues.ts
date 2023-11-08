import { api } from '../simconnect/connectToSim';
import { store } from '../store';
import { radiansToDegrees } from './radians';

// type AcarsPirep = {
//   lat1: number
//   lon1: number
//   latland: number
//   lonland: number
//   fuelstart: number
//   fuelstop: number
//   atcModel: string
//   fstimeoff: number
//   fstimeon: number
//   // actualNM: number
// }

export const recordStartValues = async () => {
  store.reset('flight');
  const values = await api.get(
    'GPS_POSITION_LAT',
    'GPS_POSITION_LON',
    'ATC_MODEL',
    // 'ZULU_TIME',
    'FUEL_TOTAL_QUANTITY_WEIGHT',
    'LOCAL TIME',
    'TIME ZONE OFFSET'
  );
  store.set({
    flight: {
      lat1: values.GPS_POSITION_LAT,
      lon1: values.GPS_POSITION_LON,
      atcModel: values.ATC_MODEL,
      fstimeon: (values.LOCAL_TIME + values.TIME_ZONE_OFFSET) / 60 / 60,
      fuelstart: values.FUEL_TOTAL_QUANTITY_WEIGHT,
    },
  });
  console.log('recorded values > ', store.get('flight'));
};

export const recordEndValues = async () => {
  const values = await api.get(
    'PLANE_TOUCHDOWN_LATITUDE',
    'PLANE_TOUCHDOWN_LONGITUDE',
    'FUEL_TOTAL_QUANTITY_WEIGHT',
    // 'ZULU_TIME'
    'LOCAL TIME',
    'TIME ZONE OFFSET'
  );
  // console.log(values);
  const previousData = store.get('flight') as any;
  console.log('prev > ', previousData);

  store.set({
    flight: {
      lat1: previousData.lat1,
      lon1: previousData.lon1,
      atcModel: previousData.atcModel,
      fstimeon: previousData.fstimeon,
      fuelstart: previousData.fuelstart,
      latland: radiansToDegrees(values.PLANE_TOUCHDOWN_LATITUDE),
      lonland: radiansToDegrees(values.PLANE_TOUCHDOWN_LONGITUDE),
      fuelstop: values.FUEL_TOTAL_QUANTITY_WEIGHT,
      fstimeoff: (values.LOCAL_TIME + values.TIME_ZONE_OFFSET) / 60 / 60,
    },
  });
  const data = store.get('flight');
  console.log('final values > ', data);
  return data;
};

export const clearFlightValues = () => {
  console.log('cleaning data');
  store.reset('flight');
};

export const clearStore = () => {
  store.clear();
};
