import { ipcMain } from 'electron';
import { stateService } from '../../simconnect/state';

const handleStartRecording = () => {
  console.log('🔴 recording in progress...');
  stateService.send('RECORD');
};

const handleSubmitRecording = () => {
  console.log('record completed');
  stateService.send('SUBMIT');
  return 'all good';
};
export const flightHandlers = () => {
  ipcMain.on('flightRecord', handleStartRecording);
  ipcMain.handle('flightStop', handleSubmitRecording);
};
