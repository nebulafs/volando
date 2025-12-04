import { api } from '../simconnect/connectToSim';
import { store } from '../store';

import { radiansToDegrees } from './radians';

// Helper function to calculate total seconds from ZULU time variables
// This creates a UTC timestamp by combining date and time components
const createTimestampFromZulu = (
  zuluTime: number,
  day: number,
  month: number,
  year: number
): number => {
  // Validate the values to ensure they are reasonable
  if (
    zuluTime === undefined ||
    day === undefined ||
    month === undefined ||
    year === undefined
  ) {
    console.warn('WARNING: One or more ZULU time values is undefined:', {
      zuluTime,
      day,
      month,
      year,
    });
    return 0; // Return a default value or handle as needed
  }

  // Basic validation to catch obviously wrong values
  if (zuluTime < 0 || zuluTime >= 86400) {
    // ZULU_TIME should be 0-86399 (seconds in a day)
    console.warn(
      'WARNING: ZULU_TIME is out of expected range (0-86399):',
      zuluTime
    );
  }
  if (day < 1 || day > 31) {
    console.warn(
      'WARNING: ZULU_DAY_OF_MONTH is out of expected range (1-31):',
      day
    );
  }
  if (month < 1 || month > 12) {
    console.warn(
      'WARNING: ZULU_MONTH_OF_YEAR is out of expected range (1-12):',
      month
    );
  }
  if (year < 2020 || year > 2030) {
    // Reasonable range for flight simulator
    console.warn(
      'WARNING: ZULU_YEAR is out of expected range (2020-2030):',
      year
    );
  }

  // Create a Date object using the ZULU time components (in UTC)
  const date = Date.UTC(year, month - 1, day); // month is 0-indexed in Date.UTC
  const timestampInSeconds = Math.floor(date / 1000); // Convert ms to seconds
  return timestampInSeconds + zuluTime; // Add the time of day in seconds
};

export const recordStartValues = async () => {
  store.reset('flight');
  // Add a small delay to ensure we get the most up-to-date fuel values
  // This allows time for any fuel adjustments made in the sim to be reflected
  await new Promise(resolve => setTimeout(resolve, 500));

  console.log('About to get fuel value from sim');
  const values = await api.get(
    'GPS_POSITION_LAT',
    'GPS_POSITION_LON',
    'ATC_MODEL',
    'ZULU_TIME',
    'ZULU_DAY_OF_MONTH',
    'ZULU_MONTH_OF_YEAR',
    'ZULU_YEAR',
    'FUEL_TOTAL_QUANTITY_WEIGHT'
  );
  console.log('Fuel value from sim:', values.FUEL_TOTAL_QUANTITY_WEIGHT);

  // Log the raw time values to verify they're working correctly
  console.log('DEBUG: ZULU time values at start:', {
    zuluTime: values.ZULU_TIME,
    zuluDay: values.ZULU_DAY_OF_MONTH,
    zuluMonth: values.ZULU_MONTH_OF_YEAR,
    zuluYear: values.ZULU_YEAR,
    timestamp: new Date(
      values.ZULU_YEAR,
      values.ZULU_MONTH_OF_YEAR - 1,
      values.ZULU_DAY_OF_MONTH,
      0,
      0,
      values.ZULU_TIME
    ).toISOString(),
  });

  // Create a UTC timestamp from ZULU time variables
  const fsTimeStart = createTimestampFromZulu(
    values.ZULU_TIME,
    values.ZULU_DAY_OF_MONTH,
    values.ZULU_MONTH_OF_YEAR,
    values.ZULU_YEAR
  );

  // Record system time for actual duration tracking (not affected by sim time changes/acceleration)
  const systemStartTimestamp = Math.floor(Date.now() / 1000);

  store.set({
    flight: {
      lat1: values.GPS_POSITION_LAT,
      lon1: values.GPS_POSITION_LON,
      atcModel: values.ATC_MODEL,
      fsTimeStart: fsTimeStart,
      systemStartTimestamp, // Add system start time for accurate duration calculation
      fuelstart: values.FUEL_TOTAL_QUANTITY_WEIGHT,
    },
  });
  console.log('recorded values > ', store.get('flight'));
  console.log(`Fuel recorded for flight: ${values.FUEL_TOTAL_QUANTITY_WEIGHT}`);
};

export const recordEndValues = async () => {
  const values = await api.get(
    'PLANE_TOUCHDOWN_LATITUDE',
    'PLANE_TOUCHDOWN_LONGITUDE',
    'FUEL_TOTAL_QUANTITY_WEIGHT',
    'ZULU_TIME',
    'ZULU_DAY_OF_MONTH',
    'ZULU_MONTH_OF_YEAR',
    'ZULU_YEAR'
  );

  // Log the raw time values to verify they're working correctly
  console.log('DEBUG: ZULU time values at end:', {
    zuluTime: values.ZULU_TIME,
    zuluDay: values.ZULU_DAY_OF_MONTH,
    zuluMonth: values.ZULU_MONTH_OF_YEAR,
    zuluYear: values.ZULU_YEAR,
    timestamp: new Date(
      values.ZULU_YEAR,
      values.ZULU_MONTH_OF_YEAR - 1,
      values.ZULU_DAY_OF_MONTH,
      0,
      0,
      values.ZULU_TIME
    ).toISOString(),
  });

  interface FlightData {
    lat1?: number;
    lon1?: number;
    atcModel?: string;
    fsTimeStart?: number;
    fuelstart?: number;
    latland?: number;
    lonland?: number;
    fuelstop?: number;
    fsTimeStop?: number;
    systemStartTimestamp?: number;
    actualFlightDuration?: number;
  }

  const previousData = store.get('flight') as FlightData;
  console.log('prev > ', previousData);

  // Create a UTC timestamp from ZULU time variables
  const fsTimeStop = createTimestampFromZulu(
    values.ZULU_TIME,
    values.ZULU_DAY_OF_MONTH,
    values.ZULU_MONTH_OF_YEAR,
    values.ZULU_YEAR
  );

  // Calculate actual flight duration using system time (not affected by sim time changes/acceleration)
  const systemEndTimestamp = Math.floor(Date.now() / 1000);
  const actualFlightDuration =
    systemEndTimestamp - (previousData.systemStartTimestamp || 0);

  store.set({
    flight: {
      lat1: previousData.lat1,
      lon1: previousData.lon1,
      atcModel: previousData.atcModel,
      fsTimeStart: previousData.fsTimeStart,
      fuelstart: previousData.fuelstart,
      systemStartTimestamp: previousData.systemStartTimestamp,
      latland: radiansToDegrees(values.PLANE_TOUCHDOWN_LATITUDE),
      lonland: radiansToDegrees(values.PLANE_TOUCHDOWN_LONGITUDE),
      fuelstop: values.FUEL_TOTAL_QUANTITY_WEIGHT,
      fsTimeStop: fsTimeStop,
      actualFlightDuration, // Add actual duration as backup measure
    },
  });
  const data = store.get('flight') as FlightData;

  // Calculate and log both flight durations for debugging
  const simFlightDurationHours = (data.fsTimeStop! - data.fsTimeStart!) / 3600; // Convert seconds to hours
  const actualFlightDurationHours = (data.actualFlightDuration || 0) / 3600;

  console.log('DEBUG: Flight duration comparison:', {
    simStartTimestamp: data.fsTimeStart,
    simEndTimestamp: data.fsTimeStop,
    simDurationHours: simFlightDurationHours,
    simDurationMinutes: simFlightDurationHours * 60,
    simDurationSeconds: data.fsTimeStop! - data.fsTimeStart!,
    systemStartTimestamp: data.systemStartTimestamp,
    systemEndTimestamp: systemEndTimestamp,
    actualDurationHours: actualFlightDurationHours,
    actualDurationMinutes: actualFlightDurationHours * 60,
    actualDurationSeconds: data.actualFlightDuration,
    durationDifference: Math.abs(
      data.fsTimeStop! - data.fsTimeStart! - (data.actualFlightDuration || 0)
    ),
  });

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
