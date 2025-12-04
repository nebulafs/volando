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
 * @param typeEngines Type of engines ('piston', 'turboprop', 'jet', 'electric')
 */
export const setFuelWeight = async (fuel: number, typeEngines: string = 'piston') => {
  logToFile(`Setting fuel weight: ${fuel} lbs, engine type: ${typeEngines}`);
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
    'FUEL_TANK_RIGHT_TIP_CAPACITY',
    'ATC_MODEL'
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

  const atcModel = fuelCapacity['ATC_MODEL'];
  delete fuelCapacity['ATC_MODEL']; // Remove ATC_MODEL from fuelCapacity object

  // Determine fuel type based on engine type: piston engines use 100LL, others use Jet-A1
  const useJetFuel = typeEngines !== 'piston';

  /**
   * Iterate all tanks and add to the map those that
   * have some capaticy
   */
  console.log('the tanks', fuelCapacity);
  logToFile(`Aircraft model: ${atcModel}, engine type: ${typeEngines}, uses jet fuel: ${useJetFuel}`);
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

  // Calculate the total amount of fuel in gallons based on fuel type
  const totalGallons = useJetFuel ? lbsToJet1Gal(fuel) : lbsToGal(fuel);

  // Original logic intended to split fuel between 2 tanks (likely left and right main)
  // but the original code applied galPerTank to ALL tanks due to the .map() usage
  // Fixed to only apply to first 2 tanks to match the original intent of dividing by 2
  const tanksToUse = Math.min(fuelTanks.length, 2); // Use only first 2 tanks
  const galPerTank = totalGallons / 2; // Original division by 2 preserved

  fuelTanks.slice(0, tanksToUse).forEach((tank) => {
    logToFile(`adding ${galPerTank} gal to ${tank.name}`);
    api.set(replaceCapacityQuantity(tank.name), galPerTank);
  });

  // Set remaining tanks to 0 to ensure they don't contribute extra fuel
  if (fuelTanks.length > 2) {
    fuelTanks.slice(2).forEach((tank) => {
      logToFile(`adding 0 gal to ${tank.name} (extra tank)`);
      api.set(replaceCapacityQuantity(tank.name), 0);
    });
  }

  logToFile(`Fuel setting complete. Set ${totalGallons} gal total (${fuel} lbs) across ${tanksToUse} tank(s)`);
  console.log('fuel set');
};
