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
      getApiToken: () => Promise<string | undefined>; // Added for secure API token access
      getBaseUrl: () => Promise<string>; // Added for secure base URL access
      flightRecord: () => void;
      flightSubmit: () => RecordedFlight;
      flightComplete: () => void;
      flightReset: () => void;
      clearStore: () => void;
      setFuelWeight: (fuel: number) => void;
      pinToTop: (status: boolean) => void;
      logToFile: (message: string) => void;
      getAppVersion: () => Promise<string>;
    };
  }
}

declare module '*.jpg';
declare module '*.png';
