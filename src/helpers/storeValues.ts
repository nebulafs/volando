import { store } from '../store';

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

export const recordStartValues = (values: any) => {
  store.set({
    flight: {
      lat1: values.GPS_POSITION_LAT,
      lon1: values.GPS_POSITION_LON,
      atcModel: values.ATC_MODEL,
      fstimeon: values.ZULU_TIME,
      fuelstart: values.FUEL_TOTAL_QUANTITY_WEIGHT,
    },
  });
  console.log('recorded values > ', store.get('flight'));
};

export const clearFlightValues = () => {
  store.reset('flight');
};
