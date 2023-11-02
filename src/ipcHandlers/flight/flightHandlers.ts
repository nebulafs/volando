import { ipcMain } from 'electron';
import { stateService } from '../../simconnect/state';
import {
  clearFlightValues,
  recordEndValues,
  recordStartValues,
} from '../../helpers/storeValues';

const handleStartRecording = () => {
  console.log('🔴 recording in progress...');
  stateService.send('RECORD');
  recordStartValues();
};

const handleSubmitRecording = async () => {
  console.log('record completed');
  stateService.send('SUBMIT');
  const data = await recordEndValues();
  return data;
};

const handleFlightReset = () => {
  console.log('reset flight');
  stateService.send('STOP');
  clearFlightValues();
};

export const flightHandlers = () => {
  ipcMain.handle('flightRecord', handleStartRecording);
  ipcMain.handle('flightSubmit', handleSubmitRecording);
  ipcMain.handle('flightReset', handleFlightReset);
};
