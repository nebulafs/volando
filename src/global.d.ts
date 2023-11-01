/* eslint-disable @typescript-eslint/no-explicit-any */
import { Auth } from './types/auth';
export {};

declare global {
  module '*.scss';
  interface Window {
    api: {
      values: () => Record<string, any>;
      simStatus: () => string;
      setIsAuth: (arg0: boolean) => void;
      setToken: (token: string) => void;
      setRefreshToken: (token: string) => void;
      getAuth: () => Auth;
    };
  }
}
