import { ipcMain } from 'electron';
import { store } from '../../store';
import { Auth } from '../../types/auth';

const setIsAuth = (isAuth: boolean) => store.set('isAuth', isAuth);
const setToken = (token: string) => store.set('token', token);
const setRefreshToken = (token: string) => store.set('refreshToken', token);
const getAuth = (): Auth => {
  const isAuth = store.get('isAuth') as boolean;
  const token = store.get('token') as string;
  const refreshToken = store.get('refreshToken') as string;
  return {
    isAuth,
    token: token || null,
    refreshToken: refreshToken || null,
  };
};

export const authHandlers = () => {
  ipcMain.on('setIsAuth', (_, isAuth) => setIsAuth(isAuth));
  ipcMain.on('setToken', (_, token) => setToken(token));
  ipcMain.on('setRefreshToken', (_, token) => setRefreshToken(token));
  ipcMain.handle('getAuth', getAuth);
};
