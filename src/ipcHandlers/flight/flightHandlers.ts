import { ipcMain } from 'electron';
import { stateService } from '../../simconnect/state';
import {
  clearFlightValues,
  recordEndValues,
  recordStartValues,
} from '../../helpers/storeValues';
import { setFuelWeight } from '../../simconnect/setFuelWeight';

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
  ipcMain.handle('flightRecord', handleStartRecording);
  ipcMain.handle('flightSubmit', handleSubmitRecording);
  ipcMain.handle('flightComplete', handleFlightComplete);
  ipcMain.handle('flightReset', handleFlightReset);
  ipcMain.on('setFuelWeight', (_, fuel) => setFuelWeight(fuel));
};
