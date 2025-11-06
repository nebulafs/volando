import axios, { AxiosError } from 'axios';
import { readToken } from '../features/auth/helpers/storage';
import { store } from '../store';
import { getThemOutOfHere, setServerOffline } from '../features/app/appSlice';
import { requestNewToken } from './auth';

// Create axios instance without a fixed baseURL
export const base = axios.create();

// Set up a request interceptor to dynamically set the base URL
base.interceptors.request.use(
  async (config) => {
    // Get the base URL from main process
    const baseUrl = await window.api.getBaseUrl();
    // If the URL is already absolute, don't modify it
    if (!config.url?.startsWith('http')) {
      config.baseURL = `${baseUrl}/api`;
    }

    const accessToken = readToken();
    config.headers.Authorization = `Bearer ${accessToken}`;
    const apiToken = await window.api.getApiToken(); // Get API token via IPC
    if (apiToken) {
      config.headers.apiToken = apiToken;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

base.interceptors.request.use(
  async (config) => {
    const accessToken = readToken();
    config.headers.Authorization = `Bearer ${accessToken}`;
    const apiToken = await window.api.getApiToken(); // Get API token via IPC
    if (apiToken) {
      config.headers.apiToken = apiToken;
    }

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
        localStorage.setItem('accessToken', accessToken);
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
