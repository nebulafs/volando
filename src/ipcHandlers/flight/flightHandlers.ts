import { stateService } from '../../simconnect/state';
import {
  clearFlightValues,
  recordEndValues,
  recordStartValues,
} from '../../helpers/storeValues';
import { setFuelWeight } from '../../simconnect/setFuelWeight';
import {
  registerValidatedHandler,
  registerValidatedEvent,
} from '../../utils/ipcValidation';

const handleStartRecording = () => {
  console.log('🔴 recording in progress...');
  stateService.send('RECORD');
  recordStartValues();
};

const handleSubmitRecording = async () => {
  console.log('record completed');
  const data = await recordEndValues();
  return data;
};

const handleFlightComplete = async () => {
  stateService.send('SUBMIT');
};

const handleFlightReset = () => {
  console.log('reset flight');
  stateService.send('STOP');
  clearFlightValues();
};

export const flightHandlers = () => {
  registerValidatedHandler('flightRecord', () => handleStartRecording());
  registerValidatedHandler('flightSubmit', () => handleSubmitRecording());
  registerValidatedHandler('flightComplete', () => handleFlightComplete());
  registerValidatedHandler('flightReset', () => handleFlightReset());
  registerValidatedEvent('setFuelWeight', (_, fuel: number, typeEngines: string) =>
    setFuelWeight(fuel, typeEngines)
  );
};
