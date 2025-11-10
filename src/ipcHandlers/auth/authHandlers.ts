import { store } from '@/store';
import {
  registerValidatedHandler,
  registerValidatedEvent,
} from '../../utils/ipcValidation';
import { Auth } from '@/types/auth';
import { clearStore } from '@/helpers/storeValues';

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
  registerValidatedEvent('setIsAuth', (_, isAuth: boolean) =>
    setIsAuth(isAuth)
  );
  registerValidatedEvent('setAccessToken', (_, token: string) =>
    setAccessToken(token)
  );
  registerValidatedEvent('setRefreshToken', (_, token: string) =>
    setRefreshToken(token)
  );
  registerValidatedEvent('setUserId', (_, id: string) => setUserId(id));
  registerValidatedHandler('getAuth', () => getAuth());
  registerValidatedHandler('clearStore', () => clearStore());
};
