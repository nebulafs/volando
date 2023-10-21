import { ReactNode, useState } from 'react';
// eslint-disable-next-line import/no-named-as-default
import AuthContext from './AuthContext';

export interface ProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: ProviderProps) => {
  const [auth, setAuth] = useState(false);

  const logout = () => {
    localStorage.clear();
    setAuth(false);
  };

  const values = {
    auth,
    setAuth,
    logout,
  };
  return <AuthContext.Provider value={values}>{children}</AuthContext.Provider>;
};
