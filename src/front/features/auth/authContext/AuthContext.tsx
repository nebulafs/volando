import { Dispatch, SetStateAction, createContext } from 'react';

export type AuthContextType = {
  auth: boolean;
  setAuth: Dispatch<SetStateAction<boolean>>;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextType | null>(null);

export default AuthContext;
