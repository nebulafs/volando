import axios, { AxiosError } from 'axios';
import { readToken } from '../features/auth/helpers/storage';
import { store } from '../store';
import { getThemOutOfHere, setServerOffline } from '../features/app/appSlice';
import { requestNewToken } from './auth';

const isDev = () => {
  return process.env['WEBPACK_SERVE'] === 'true';
};

export const BASE_URL = isDev
  ? 'http://localhost:5000'
  : 'https://api.nebulafs.com';

export const base = axios.create({
  baseURL: `${BASE_URL}/api`,
});

base.interceptors.request.use(
  async (config) => {
    const token = readToken();
    config.headers.Authorization = `Bearer ${token}`;

    return config;
  },
  (error) => Promise.reject(error)
);

base.interceptors.response.use(
  (res) => res,
  async (error: AxiosError) => {
    if (error.response?.status === 401) {
      if (error.config === undefined) {
        return Promise.reject(error.response);
      }
      try {
        // prepare data
        const rT = localStorage.getItem('refreshToken');
        console.log('refresh token > ', rT);
        const { app } = store.getState();

        // check it exists
        if (!rT || !app.userId) {
          store.dispatch(getThemOutOfHere());
          return Promise.reject(error.response);
        }

        // get new token
        const data = {
          id: app.userId,
          // id: '60af0047-f4a1-46c4-9623-d0a8087331ee',
          refreshToken: rT,
        };

        const response = await requestNewToken(data);
        const { accessToken, refreshToken } = response.data;
        localStorage.setItem('token', accessToken);
        localStorage.setItem('refreshToken', refreshToken);
        error.config.headers.Authorization = `Bearer ${accessToken}`;
        return base(error.config);
      } catch (err) {
        const error = err as any;
        store.dispatch(getThemOutOfHere());
        return Promise.reject(error.response);
      }
    }
    if (error.response?.status === 403) {
      store.dispatch(getThemOutOfHere());
      return Promise.reject(error.response);
    }
    if (error.response?.status === 404) {
      store.dispatch(setServerOffline());
      return Promise.reject(error.response);
    }

    return Promise.reject(error.response);
  }
);
