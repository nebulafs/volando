import { ipcMain } from 'electron';
import { stateService } from '../../simconnect/state';
import { clearFlightValues } from '../../helpers/storeValues';

const handleStartRecording = () => {
  console.log('🔴 recording in progress...');
  stateService.send('RECORD');
};

const handleSubmitRecording = () => {
  console.log('record completed');
  stateService.send('SUBMIT');
  return 'all good';
};

const handleFlightReset = () => {
  console.log('reset flight');
  stateService.send('STOP');
  clearFlightValues();
};
export const flightHandlers = () => {
  ipcMain.handle('flightRecord', handleStartRecording);
  ipcMain.handle('flightStop', handleSubmitRecording);
  ipcMain.handle('flightReset', handleFlightReset);
};
