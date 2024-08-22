import { logToFile } from '../utils/logger';
import { api } from './connectToSim';

const replaceCapacityLevel = (tank: string) =>
  tank.replace('_CAPACITY', '_LEVEL');
const replaceCapacityQuantity = (tank: string) =>
  tank.replace('_CAPACITY', '_QUANTITY');

const lbsToGal = (fuel: number) => fuel / 6;
const lbsToJet1Gal = (fuel: number) => fuel / 6.7;
const galToLbs = (fuel: number) => fuel * 6;
const jet1GalToLbs = (fuel: number) => fuel * 6.7;

type FuelTanks = {
  name: string;
  capacity: number;
  current: number;
};

/**
 *
 * @param fuel Weight of fuel in lbs
 */
export const setFuelWeight = async (fuel: number) => {
  const fuelTanks: FuelTanks[] = [];

  const fuelCapacity = await api.get(
    'FUEL_TANK_LEFT_MAIN_CAPACITY',
    'FUEL_TANK_RIGHT_MAIN_CAPACITY',
    'FUEL_TANK_CENTER_CAPACITY',
    'FUEL_TANK_CENTER2_CAPACITY',
    'FUEL_TANK_CENTER3_CAPACITY',
    'FUEL_TANK_EXTERNAL1_CAPACITY',
    'FUEL_TANK_EXTERNAL2_CAPACITY',
    'FUEL_TANK_LEFT_AUX_CAPACITY',
    'FUEL_TANK_LEFT_TIP_CAPACITY',
    'FUEL_TANK_RIGHT_AUX_CAPACITY',
    'FUEL_TANK_RIGHT_TIP_CAPACITY'
  );

  // const fuelValues = await api.get(
  //   'FUEL_TANK_LEFT_MAIN_CAPACITY',
  //   'FUEL_TANK_LEFT_MAIN_QUANTITY',
  //   'FUEL_TANK_RIGHT_MAIN_CAPACITY',
  //   'FUEL_TANK_RIGHT_MAIN_QUANTITY',
  //   'FUEL_TANK_LEFT_MAIN_LEVEL',
  //   'FUEL_TANK_RIGHT_MAIN_LEVEL',
  //   'FUEL_TANK_CENTER_LEVEL',
  //   'FUEL_TANK_CENTER2_LEVEL',
  //   'FUEL_TANK_CENTER3_LEVEL',
  //   'FUEL_TANK_EXTERNAL1_LEVEL',
  //   'FUEL_TANK_EXTERNAL2_LEVEL',
  //   'FUEL_TANK_LEFT_AUX_LEVEL',
  //   'FUEL_TANK_LEFT_TIP_LEVEL',
  //   'FUEL_TANK_RIGHT_AUX_LEVEL',
  //   'FUEL_TANK_RIGHT_TIP_LEVEL',
  //   'FUEL_TANK_CENTER_CAPACITY',
  //   'FUEL_TANK_CENTER2_CAPACITY',
  //   'FUEL_TANK_CENTER3_CAPACITY',
  //   'FUEL_TANK_EXTERNAL1_CAPACITY',
  //   'FUEL_TANK_EXTERNAL2_CAPACITY',
  //   'FUEL_TANK_LEFT_AUX_CAPACITY',
  //   'FUEL_TANK_LEFT_TIP_CAPACITY',
  //   'FUEL_TANK_RIGHT_AUX_CAPACITY',
  //   'FUEL_TANK_RIGHT_TIP_CAPACITY'
  // );
  /**
   * Iterate all tanks and add to the map those that
   * have some capaticy
   */
  console.log('the tanks', fuelCapacity);
  logToFile('fuel capacity');
  logToFile(JSON.stringify(fuelCapacity));

  for (const tank in fuelCapacity) {
    if (fuelCapacity[tank] !== 0) {
      fuelTanks.push({
        name: tank,
        capacity: fuelCapacity[tank],
        current: 0,
      });
    }
  }

  // set the values
  fuelTanks.map((tank) => {
    const galPerTank = lbsToGal(fuel) / 2;
    logToFile(`adding ${galPerTank} gal to each tank`);
    api.set(replaceCapacityQuantity(tank.name), galPerTank);
  });

  console.log('fuel set');
};
