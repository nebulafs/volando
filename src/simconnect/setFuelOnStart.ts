import { api } from './connectToSim';

const replaceCapacityLevel = (tank: string) =>
  tank.replace('_CAPACITY', '_LEVEL');
const replaceCapacityQuantity = (tank: string) =>
  tank.replace('_CAPACITY', '_QUANTITY');

type FuelTanks = {
  name: string;
  capacity: number;
  current: number;
};

export const setFuelOnStart = async () => {
  // const fuelTanks = new Map();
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
  const fuelValues = await api.get(
    'FUEL_TANK_LEFT_MAIN_CAPACITY',
    'FUEL_TANK_LEFT_MAIN_QUANTITY',
    'FUEL_TANK_RIGHT_MAIN_CAPACITY',
    'FUEL_TANK_RIGHT_MAIN_QUANTITY',
    'FUEL_TANK_LEFT_MAIN_LEVEL',
    'FUEL_TANK_RIGHT_MAIN_LEVEL',
    'FUEL_TANK_CENTER_LEVEL',
    'FUEL_TANK_CENTER2_LEVEL',
    'FUEL_TANK_CENTER3_LEVEL',
    'FUEL_TANK_EXTERNAL1_LEVEL',
    'FUEL_TANK_EXTERNAL2_LEVEL',
    'FUEL_TANK_LEFT_AUX_LEVEL',
    'FUEL_TANK_LEFT_TIP_LEVEL',
    'FUEL_TANK_RIGHT_AUX_LEVEL',
    'FUEL_TANK_RIGHT_TIP_LEVEL',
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
  // console.log(fuelValues);
  /**
   * Iterate all tanks and add to the map those that
   * have some capaticy
   */
  for (const tank in fuelCapacity) {
    if (fuelCapacity[tank] !== 0) {
      // fuelTanks.set(tank, {
      //   capacity: fuelCapacity[tank],
      //   current: 0,
      // });
      fuelTanks.push({
        name: tank,
        capacity: fuelCapacity[tank],
        current: 0,
      });
    }
  }

  // set the values
  fuelTanks.map((tank) => {
    api.set(replaceCapacityLevel(tank.name), tank.current);
  });

  // console.log(fuelTanks);
};
