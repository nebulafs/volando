import { ipcMain } from 'electron';
import { store } from '../../store';
import { Auth } from '../../types/auth';
import { clearStore } from '../../helpers/storeValues';

const setIsAuth = (isAuth: boolean) => store.set('isAuth', isAuth);
const setAccessToken = (token: string) => store.set('accessToken', token);
const setRefreshToken = (token: string) => store.set('refreshToken', token);
const setUserId = (id: string) => store.set('userId', id);

const getAuth = (): Auth => {
  const isAuth = store.get('isAuth') as boolean;
  const accessToken = store.get('accessToken') as string;
  const userId = store.get('userId') as string;
  const refreshToken = store.get('refreshToken') as string;
  return {
    isAuth,
    accessToken: accessToken || null,
    refreshToken: refreshToken || null,
    userId,
  };
};

export const authHandlers = () => {
  ipcMain.on('setIsAuth', (_, isAuth) => setIsAuth(isAuth));
  ipcMain.on('setAccessToken', (_, token) => setAccessToken(token));
  ipcMain.on('setRefreshToken', (_, token) => setRefreshToken(token));
  ipcMain.on('setUserId', (_, id) => setUserId(id));
  ipcMain.handle('getAuth', getAuth);
  ipcMain.handle('clearStore', clearStore);
};
