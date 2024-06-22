import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '../../store';
import { appStateLogOut, appStateSignIn, setServerOffline } from './appSlice';
import { LoginResponse, login } from '../../api/auth';
import { storeTokens } from '../auth/helpers/storage';
import { useAuth } from '../auth/authContext/useAuth';
import { ILogin } from '../../types/auth';
import { screenroutes } from '../../routes/screenroutes';

export const useAuthActions = () => {
  const { setAuth } = useAuth();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  /**
   * Attempts to sign in with the auth endpoint.
   * @param {ILogin} values Email and password
   * @returns 200 or 400
   */
  const trySignIn = async (values: ILogin) => {
    try {
      const { data } = await login(values);
      await signIn(data);
      return 200;
    } catch (error) {
      if (error.code === 'ERR_NETWORK') {
        dispatch(setServerOffline());
      }
      console.error(error);
      return 400;
    }
  };

  /**
   * Uses the login response to store it locally and set the app as signed in
   * @param {LoginResponse} data The token and refreshToken from the response
   */
  const signIn = async (data: LoginResponse) => {
    try {
      storeTokens(data.accessToken, data.refreshToken);
      dispatch(appStateSignIn(data.id));
      // mark BE as user is authed
      window.api.setIsAuth(true);
      window.api.setUserId(data.id);
      setAuth(true);
      navigate(screenroutes.DASHBOARD);
    } catch (error) {
      console.error('welp can not log in', error);
      throw new Error(error);
    }
  };

  const logOut = async () => {
    try {
      localStorage.clear();
      window.api.setIsAuth(false);
      window.api.clearStore();
      dispatch(appStateLogOut());
      setAuth(false);
      navigate(screenroutes.GUEST);
    } catch (error) {
      console.error(error);
    }
  };

  return { trySignIn, signIn, logOut };
};
