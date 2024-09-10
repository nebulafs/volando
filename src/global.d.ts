/* eslint-disable @typescript-eslint/no-explicit-any */
import { Auth } from './types/auth';
import { RecordedFlight } from './types/flight';

declare global {
  module '*.scss';
  interface Window {
    api: {
      values: () => Record<string, any>;
      simStatus: () => string;
      setIsAuth: (arg0: boolean) => void;
      setAccessToken: (token: string) => void;
      setRefreshToken: (token: string) => void;
      setUserId: (id: string) => void;
      getAuth: () => Auth;
      flightRecord: () => void;
      flightSubmit: () => RecordedFlight;
      flightComplete: () => void;
      flightReset: () => void;
      clearStore: () => void;
      setFuelWeight: (fuel: number) => void;
      pinToTop: (status: boolean) => void;
      logToFile: (message: string) => void;
    };
    env: {
      API_TOKEN: string;
      BASE_URL: string;
      BASE_URL_PROD: string;
    };
  }
}

declare module '*.jpg';
declare module '*.png';
