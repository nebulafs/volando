import { useContext } from 'react';
// eslint-disable-next-line import/no-named-as-default
import AuthContext from './AuthContext';

export const useAuth = () => {
  const auth = useContext(AuthContext);
  if (!auth) {
    throw new Error('useAuth must be used inside AuthProvider context');
  }
  return auth;
};
